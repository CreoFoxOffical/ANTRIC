import { products } from "./catalog";

export type DemoAddress = {
  id: string;
  label: string;
  name: string;
  street: string;
  city: string;
  state: string;
  pin: string;
};

export type DemoOrderItem = {
  productId: string;
  name: string;
  image: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
};

export const shipmentSteps = [
  "Confirmed",
  "Packed",
  "Shipped",
  "Out for delivery",
  "Delivered",
] as const;
export type OrderStatus = (typeof shipmentSteps)[number] | "Cancelled";
export type ReturnRequest = {
  kind: "Return" | "Exchange";
  reason: string;
  itemName: string;
  status: "Requested" | "Approved" | "Completed";
  replacementSize?: string;
};
export type DemoOrder = {
  id: string;
  date: string;
  items: DemoOrderItem[];
  address: DemoAddress;
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  method: "UPI" | "Card" | "Cash on delivery";
  shipping: "Standard" | "Express";
  status: OrderStatus;
  request?: ReturnRequest;
};

export type DemoProfile = { name: string; email: string; mobile: string };
export type DemoOffer = {
  code: string;
  description: string;
  percent: number;
  minimum: number;
  active: boolean;
};
export type DemoInventory = {
  productId: string;
  stock: number;
  active: boolean;
  preview?: {
    name: string;
    price: number;
    originalPrice?: number;
    description: string;
  };
};
export type DemoTicket = {
  id: string;
  subject: string;
  detail: string;
  status: "Open" | "Resolved";
};

export const sampleProfile: DemoProfile = {
  name: "Aarav Sharma",
  email: "customer@example.test",
  mobile: "+91 90000 00000",
};
export const sampleAddress: DemoAddress = {
  id: "home",
  label: "Home",
  name: sampleProfile.name,
  street: "42 Studio Lane, Apartment 4",
  city: "Mumbai",
  state: "Maharashtra",
  pin: "400001",
};
export const initialOffers: DemoOffer[] = [
  {
    code: "ANTRIC10",
    description: "10% off your first look",
    percent: 10,
    minimum: 999,
    active: true,
  },
  {
    code: "STYLE15",
    description: "15% off orders over ₹2,499",
    percent: 15,
    minimum: 2499,
    active: true,
  },
];
export const initialInventory: DemoInventory[] = products.map(
  (product, index) => ({
    productId: product.id,
    stock:
      [84, 32, 56, 12, 8, 47, 62, 21, 35, 14, 18, 26, 45, 9, 37, 53, 6, 22][
        index
      ] ?? 20,
    active: true,
  }),
);

function sampleItem(productId: string, size: string): DemoOrderItem {
  const product = products.find((item) => item.id === productId)!;
  return {
    productId,
    name: product.name,
    image: product.image,
    size,
    color: product.color,
    quantity: 1,
    price: product.price,
  };
}

function sampleOrder(
  id: string,
  daysAgo: number,
  item: DemoOrderItem,
  status: OrderStatus,
): DemoOrder {
  return {
    id,
    date: new Date(Date.now() - daysAgo * 86400000).toISOString(),
    items: [item],
    address: sampleAddress,
    subtotal: item.price,
    discount: 0,
    delivery: 0,
    total: item.price,
    method: "UPI",
    shipping: "Standard",
    status,
  };
}

export function initialOrders(): DemoOrder[] {
  return [
    sampleOrder(
      "AN-24091",
      1,
      sampleItem("everyday-linen-shirt", "M"),
      "Confirmed",
    ),
    sampleOrder("AN-24083", 2, sampleItem("utility-cargo", "32"), "Shipped"),
    sampleOrder("AN-24079", 3, sampleItem("off-duty-hoodie", "L"), "Packed"),
    {
      ...sampleOrder(
        "AN-24076",
        5,
        sampleItem("ribbed-studio-top", "S"),
        "Delivered",
      ),
      request: {
        kind: "Exchange",
        itemName: "Ribbed Studio Top",
        reason: "Fit or size issue",
        replacementSize: "M",
        status: "Requested",
      },
    },
    sampleOrder(
      "AN-24071",
      7,
      sampleItem("essential-oversized-tee", "M"),
      "Delivered",
    ),
    sampleOrder(
      "AN-24055",
      10,
      sampleItem("wide-leg-black-jeans", "28"),
      "Delivered",
    ),
  ];
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function shippingFee(subtotal: number, shipping: DemoOrder["shipping"]) {
  return shipping === "Express" ? 99 : subtotal >= 999 ? 0 : 49;
}

export function couponDiscount(subtotal: number, offer?: DemoOffer) {
  return offer?.active && subtotal >= offer.minimum
    ? Math.round((subtotal * offer.percent) / 100)
    : 0;
}
