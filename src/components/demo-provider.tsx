"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { products } from "@/lib/catalog";
import {
  type DemoAddress,
  type DemoInventory,
  type DemoOffer,
  type DemoOrder,
  type DemoProfile,
  type DemoTicket,
  type OrderStatus,
  type ReturnRequest,
  initialInventory,
  initialOffers,
  initialOrders,
  sampleAddress,
  sampleProfile,
  shippingFee,
  couponDiscount,
} from "@/lib/demo";
import { useStore } from "./store";
import { initialCampaigns, type Campaign } from "@/lib/campaigns";

type DemoState = {
  profile: DemoProfile | null;
  addresses: DemoAddress[];
  orders: DemoOrder[];
  inventory: DemoInventory[];
  offers: DemoOffer[];
  tickets: DemoTicket[];
  campaigns: Campaign[];
};

type DemoContext = DemoState & {
  ready: boolean;
  signInDemo: () => void;
  signOutDemo: () => void;
  saveAddress: (address: DemoAddress) => void;
  removeAddress: (id: string) => void;
  placeOrder: (
    address: DemoAddress,
    method: DemoOrder["method"],
    shipping: DemoOrder["shipping"],
    coupon: string,
  ) => string | null;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  requestReturn: (id: string, request: ReturnRequest) => void;
  updateReturn: (id: string, status: ReturnRequest["status"]) => void;
  updateInventory: (record: DemoInventory) => void;
  updateCampaign: (campaign: Campaign) => void;
  updateOffer: (code: string, active: boolean) => void;
  submitTicket: (subject: string, detail: string) => string;
  resolveTicket: (id: string) => void;
};

function createState(): DemoState {
  return {
    profile: null,
    addresses: [sampleAddress],
    orders: initialOrders(),
    inventory: initialInventory,
    offers: initialOffers,
    campaigns: initialCampaigns,
    tickets: [
      {
        id: "SUP-1042",
        subject: "Sizing advice",
        detail: "Could you confirm the measurements for the oversized tee?",
        status: "Open",
      },
    ],
  };
}

const DemoStore = createContext<DemoContext | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(createState);
  const [ready, setReady] = useState(false);
  const { cart, total, clearCart } = useStore();

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("antric-showroom-v1") ?? "null",
      );
      if (
        saved &&
        Array.isArray(saved.orders) &&
        Array.isArray(saved.addresses) &&
        Array.isArray(saved.inventory) &&
        Array.isArray(saved.offers) &&
        Array.isArray(saved.tickets)
      ) {
        const newSamples = initialOrders().filter(
          (sample) =>
            !saved.orders.some((order: DemoOrder) => order.id === sample.id),
        );
        const newInventory = initialInventory.filter(
          (sample) =>
            !saved.inventory.some(
              (record: DemoInventory) => record.productId === sample.productId,
            ),
        );
        setState({
          ...saved,
          campaigns: initialCampaigns.map((campaign) => {
            const previous = Array.isArray(saved.campaigns)
              ? saved.campaigns.find(
                  (item: Campaign) => item.id === campaign.id,
                )
              : undefined;
            return previous
              ? {
                  ...campaign,
                  ...previous,
                  image: campaign.image,
                  style: campaign.style,
                }
              : campaign;
          }),
          inventory: [...saved.inventory, ...newInventory],
          orders: [...saved.orders, ...newSamples].sort((a, b) =>
            b.date.localeCompare(a.date),
          ),
        });
      }
    } catch {
      /* Sample state remains available when browser storage is unavailable. */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("antric-showroom-v1", JSON.stringify(state));
    } catch {
      /* Continue in memory. */
    }
  }, [state, ready]);

  function saveAddress(address: DemoAddress) {
    setState((previous) => ({
      ...previous,
      addresses: previous.addresses.some((item) => item.id === address.id)
        ? previous.addresses.map((item) =>
            item.id === address.id ? address : item,
          )
        : [...previous.addresses, address],
    }));
  }

  function placeOrder(
    address: DemoAddress,
    method: DemoOrder["method"],
    shipping: DemoOrder["shipping"],
    coupon: string,
  ) {
    if (!state.profile || !cart.length) return null;
    const items = cart.flatMap((line) => {
      const product = products.find((item) => item.id === line.productId);
      return product
        ? [
            {
              productId: product.id,
              name: product.name,
              image: product.image,
              color: product.color,
              size: line.size,
              quantity: line.quantity,
              price: product.price,
            },
          ]
        : [];
    });
    if (!items.length) return null;
    const discount = couponDiscount(
      total,
      state.offers.find((item) => item.code === coupon),
    );
    const delivery = shippingFee(total, shipping);
    const id = `AN-${Date.now().toString(36).slice(-7).toUpperCase()}`;
    const order: DemoOrder = {
      id,
      items,
      date: new Date().toISOString(),
      address,
      subtotal: total,
      discount,
      delivery,
      total: total - discount + delivery,
      method,
      shipping,
      status: "Confirmed",
    };
    setState((previous) => ({
      ...previous,
      orders: [order, ...previous.orders],
    }));
    clearCart();
    return id;
  }

  function changeOrder(id: string, update: (order: DemoOrder) => DemoOrder) {
    setState((previous) => ({
      ...previous,
      orders: previous.orders.map((order) =>
        order.id === id ? update(order) : order,
      ),
    }));
  }

  function submitTicket(subject: string, detail: string) {
    const id = `SUP-${Date.now().toString(36).slice(-6).toUpperCase()}`;
    setState((previous) => ({
      ...previous,
      tickets: [{ id, subject, detail, status: "Open" }, ...previous.tickets],
    }));
    return id;
  }

  return (
    <DemoStore.Provider
      value={{
        ...state,
        ready,
        signInDemo: () =>
          setState((previous) => ({ ...previous, profile: sampleProfile })),
        signOutDemo: () =>
          setState((previous) => ({ ...previous, profile: null })),
        saveAddress,
        removeAddress: (id) =>
          setState((previous) => ({
            ...previous,
            addresses: previous.addresses.filter((item) => item.id !== id),
          })),
        placeOrder,
        updateOrderStatus: (id, status) =>
          changeOrder(id, (order) => ({ ...order, status })),
        requestReturn: (id, request) =>
          changeOrder(id, (order) =>
            order.status === "Delivered" && !order.request
              ? { ...order, request }
              : order,
          ),
        updateReturn: (id, status) =>
          changeOrder(id, (order) =>
            order.request
              ? { ...order, request: { ...order.request, status } }
              : order,
          ),
        updateInventory: (record) =>
          setState((previous) => ({
            ...previous,
            inventory: previous.inventory.map((item) =>
              item.productId === record.productId ? record : item,
            ),
          })),
        updateCampaign: (campaign) =>
          setState((previous) => ({
            ...previous,
            campaigns: previous.campaigns.map((item) =>
              item.id === campaign.id ? campaign : item,
            ),
          })),
        updateOffer: (code, active) =>
          setState((previous) => ({
            ...previous,
            offers: previous.offers.map((offer) =>
              offer.code === code ? { ...offer, active } : offer,
            ),
          })),
        submitTicket,
        resolveTicket: (id) =>
          setState((previous) => ({
            ...previous,
            tickets: previous.tickets.map((ticket) =>
              ticket.id === id ? { ...ticket, status: "Resolved" } : ticket,
            ),
          })),
      }}
    >
      {children}
    </DemoStore.Provider>
  );
}

export function useDemo() {
  const demo = useContext(DemoStore);
  if (!demo) throw new Error("DemoProvider is missing");
  return demo;
}
