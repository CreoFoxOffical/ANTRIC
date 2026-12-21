"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Banknote,
  Check,
  CreditCard,
  MapPin,
  Minus,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { useStore } from "./store";
import { useDemo } from "./demo-provider";
import { AddressForm } from "./demo-account";
import { products, rupees } from "@/lib/catalog";
import { couponDiscount, shippingFee, type DemoOrder } from "@/lib/demo";

export function CheckoutPreview({ configured }: { configured: boolean }) {
  const router = useRouter();
  const { cart, count, total, ready: cartReady } = useStore();
  const demo = useDemo();
  const [addressId, setAddressId] = useState("home");
  const [addingAddress, setAddingAddress] = useState(false);
  const [shipping, setShipping] = useState<DemoOrder["shipping"]>("Standard");
  const [method, setMethod] = useState<DemoOrder["method"]>("UPI");
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [placing, setPlacing] = useState(false);
  const address =
    demo.addresses.find((item) => item.id === addressId) ?? demo.addresses[0];
  const offer = demo.offers.find((item) => item.code === applied);
  const discount = couponDiscount(total, offer);
  const delivery = shippingFee(total, shipping);

  function applyCoupon(event: FormEvent) {
    event.preventDefault();
    const code = coupon.trim().toUpperCase();
    const selected = demo.offers.find(
      (item) => item.code === code && item.active,
    );
    if (!selected) {
      setCouponMessage("Try one of the available demo coupon codes.");
      return;
    }
    if (total < selected.minimum) {
      setCouponMessage(
        `This offer requires a subtotal of ${rupees(selected.minimum)}.`,
      );
      return;
    }
    setApplied(code);
    setCouponMessage(
      `${code} applied — you saved ${rupees(couponDiscount(total, selected))}.`,
    );
  }

  function place() {
    if (!address || placing) return;
    setPlacing(true);
    const id = demo.placeOrder(address, method, shipping, applied);
    if (id) router.push(`/account/orders/${id}?placed=1`);
    else setPlacing(false);
  }

  if (!cartReady || !demo.ready)
    return (
      <div className="account-shell">
        <h1>
          Checkout<span className="brand-mark">.</span>
        </h1>
        <p>Loading your bag…</p>
      </div>
    );
  if (!count)
    return (
      <div className="account-shell">
        <h1>
          Checkout<span className="brand-mark">.</span>
        </h1>
        <p>Your shopping bag is empty.</p>
        <Link href="/shop" className="button button-dark">
          Continue shopping <ArrowRight size={17} />
        </Link>
      </div>
    );

  return (
    <div className="checkout-page">
      <div className="account-welcome">
        <div>
          <p className="demo-pill">
            <span /> Showroom checkout
          </p>
          <h1>
            Checkout<span className="brand-mark">.</span>
          </h1>
          <p className="muted">
            A few details and your new favorites are on their way.
          </p>
        </div>
        <div className="checkout-steps">
          <Check size={15} /> Bag <span /> <strong>Checkout</strong> <span />{" "}
          Confirmation
        </div>
      </div>
      {!demo.profile ? (
        <div className="checkout-signin demo-panel">
          <div className="tile-icon">
            <ShieldCheck size={30} />
          </div>
          <h2>Sign in to continue</h2>
          <p>
            Explore a complete purchase with a prefilled showroom account. No
            real payment is taken.
          </p>
          <div className="inline-actions">
            <button className="button button-dark" onClick={demo.signInDemo}>
              Use demo account <ArrowRight size={17} />
            </button>
            <Link
              className="button button-outline"
              href="/account?next=/checkout"
            >
              {configured ? "Account access" : "Try email or mobile login"}
            </Link>
          </div>
        </div>
      ) : (
        <div className="checkout-grid">
          <div className="checkout-main">
            <section className="demo-panel checkout-section">
              <div className="panel-heading">
                <div>
                  <span className="step-caption">01 / Delivery address</span>
                  <h2>Where should we deliver?</h2>
                </div>
                <MapPin size={23} />
              </div>
              <p className="muted">Choose a saved sample address.</p>
              <div className="checkout-addresses">
                {demo.addresses.map((item) => (
                  <label
                    key={item.id}
                    className={`choice-card ${address?.id === item.id ? "choice-selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="address"
                      checked={address?.id === item.id}
                      onChange={() => setAddressId(item.id)}
                    />
                    <div>
                      <strong>
                        {item.label} · {item.name}
                      </strong>
                      <p>{item.street}</p>
                      <p className="muted">
                        {item.city}, {item.state} {item.pin}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
              {addingAddress ? (
                <AddressForm
                  onSave={(item) => {
                    demo.saveAddress(item);
                    setAddressId(item.id);
                    setAddingAddress(false);
                  }}
                  onCancel={() => setAddingAddress(false)}
                />
              ) : (
                <button
                  type="button"
                  className="text-action"
                  onClick={() => setAddingAddress(true)}
                >
                  + Add a new address
                </button>
              )}
            </section>
            <section className="demo-panel checkout-section">
              <div className="panel-heading">
                <div>
                  <span className="step-caption">02 / Shipping</span>
                  <h2>Delivery method</h2>
                </div>
                <Truck size={23} />
              </div>
              {(["Standard", "Express"] as const).map((item) => (
                <label
                  key={item}
                  className={`choice-card ${shipping === item ? "choice-selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    checked={shipping === item}
                    onChange={() => setShipping(item)}
                  />
                  <div>
                    <strong>{item} delivery</strong>
                    <p className="muted">
                      {item === "Standard"
                        ? "Estimated 3–5 business days"
                        : "Estimated 1–2 business days"}
                    </p>
                  </div>
                  <strong className="choice-price">
                    {shippingFee(total, item)
                      ? rupees(shippingFee(total, item))
                      : "Free"}
                  </strong>
                </label>
              ))}
            </section>
            <section className="demo-panel checkout-section">
              <div className="panel-heading">
                <div>
                  <span className="step-caption">03 / Payment</span>
                  <h2>Pay your way</h2>
                </div>
                <ShieldCheck size={22} />
              </div>
              {(
                [
                  {
                    value: "UPI",
                    label: "UPI",
                    detail: "Google Pay, PhonePe, BHIM",
                    icon: <Smartphone size={20} />,
                  },
                  {
                    value: "Card",
                    label: "Credit or debit card",
                    detail: "Visa, Mastercard and RuPay",
                    icon: <CreditCard size={20} />,
                  },
                  {
                    value: "Cash on delivery",
                    label: "Cash on delivery",
                    detail: "Pay when the order arrives",
                    icon: <Banknote size={20} />,
                  },
                ] as const
              ).map((item) => (
                <label
                  key={item.value}
                  className={`choice-card ${method === item.value ? "choice-selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={method === item.value}
                    onChange={() => setMethod(item.value)}
                  />
                  {item.icon}
                  <div>
                    <strong>{item.label}</strong>
                    <p className="muted">{item.detail}</p>
                  </div>
                </label>
              ))}
              <p className="inline-demo-note">
                <ShieldCheck size={16} /> Demo payment. No card or UPI details
                are collected.
              </p>
            </section>
          </div>
          <aside className="checkout-summary demo-panel">
            <div className="panel-heading">
              <h2>Your order</h2>
              <Link href="/cart" className="text-action">
                Edit bag
              </Link>
            </div>
            <div className="mini-items">
              {cart.map((line) => {
                const product = products.find(
                  (item) => item.id === line.productId,
                );
                if (!product) return null;
                return (
                  <div
                    className="mini-item"
                    key={`${line.productId}-${line.size}`}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={68}
                      height={78}
                    />
                    <div>
                      <strong>{product.name}</strong>
                      <p className="muted">
                        Size {line.size} · Qty {line.quantity}
                      </p>
                    </div>
                    <strong>{rupees(product.price * line.quantity)}</strong>
                  </div>
                );
              })}
            </div>
            <form className="coupon-form" onSubmit={applyCoupon}>
              <label htmlFor="coupon">Promo code</label>
              <div>
                <input
                  id="coupon"
                  placeholder="ANTRIC10"
                  value={coupon}
                  onChange={(event) => setCoupon(event.target.value)}
                />
                <button type="submit" className="button button-outline">
                  Apply
                </button>
              </div>
            </form>
            {couponMessage && (
              <p className="coupon-message" role="status">
                {couponMessage}
              </p>
            )}
            {applied && (
              <button
                className="text-action"
                type="button"
                onClick={() => {
                  setApplied("");
                  setCouponMessage("");
                }}
              >
                <Minus size={14} /> Remove coupon
              </button>
            )}
            <div className="coupon-options">
              {demo.offers
                .filter((item) => item.active)
                .map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setCoupon(item.code)}
                  >
                    {item.code} · {item.percent}% off
                  </button>
                ))}
            </div>
            <div className="checkout-totals">
              <div>
                <span>
                  Subtotal ({count} {count === 1 ? "item" : "items"})
                </span>
                <strong>{rupees(total)}</strong>
              </div>
              <div>
                <span>Discount</span>
                <strong className="positive-text">− {rupees(discount)}</strong>
              </div>
              <div>
                <span>Delivery</span>
                <strong>{delivery ? rupees(delivery) : "Free"}</strong>
              </div>
              <div className="checkout-grand">
                <strong>Total</strong>
                <strong>{rupees(total - discount + delivery)}</strong>
              </div>
            </div>
            <button
              className="button button-dark"
              onClick={place}
              disabled={!address || placing}
            >
              {placing
                ? "Placing demo order…"
                : `Place demo order · ${rupees(total - discount + delivery)}`}{" "}
              <ArrowRight size={18} />
            </button>
            <p className="phone-auth-footnote">
              Your sample order will appear in My orders and the admin
              dashboard.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
