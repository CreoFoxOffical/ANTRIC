"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Download,
  MapPin,
  Package,
  ReceiptText,
  Repeat2,
  Truck,
} from "lucide-react";
import {
  type DemoOrder,
  type ReturnRequest,
  formatDate,
  shipmentSteps,
} from "@/lib/demo";
import { products, rupees } from "@/lib/catalog";
import { useDemo } from "./demo-provider";

function OrderGate() {
  return (
    <div className="empty-state">
      <Package size={44} strokeWidth={1.3} />
      <h2>Access your orders.</h2>
      <p>Sign in with the showroom account to view purchases and tracking.</p>
      <Link className="button button-dark" href="/account">
        Explore demo account <ArrowRight size={17} />
      </Link>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`status-badge ${["Delivered", "Completed", "Approved", "Resolved", "Active"].includes(status) ? "positive" : status === "Cancelled" ? "negative" : ""}`}
    >
      <span />
      {status}
    </span>
  );
}

export function OrdersView() {
  const { orders, ready, profile } = useDemo();
  const [filter, setFilter] = useState("All orders");
  if (!ready) return <p>Loading orders…</p>;
  if (!profile) return <OrderGate />;
  const filtered = orders.filter(
    (order) =>
      filter === "All orders" ||
      (filter === "In progress"
        ? !["Delivered", "Cancelled"].includes(order.status)
        : order.status === filter),
  );
  return (
    <div className="account-dashboard">
      <div className="account-welcome">
        <div>
          <p className="demo-pill">
            <span /> Showroom orders
          </p>
          <h1>
            My orders<span className="brand-mark">.</span>
          </h1>
          <p className="muted">
            Your purchases, deliveries and returns in one place.
          </p>
        </div>
        <Link href="/account" className="underlined-link">
          Back to account <ArrowRight size={16} />
        </Link>
      </div>
      <div className="order-filters">
        {["All orders", "In progress", "Delivered", "Cancelled"].map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="orders-list">
        {filtered.map((order) => (
          <article className="demo-panel order-card" key={order.id}>
            <div className="order-card-top">
              <div>
                <strong>Order {order.id}</strong>
                <p className="muted">Placed {formatDate(order.date)}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>
            <div className="order-card-body">
              <div className="order-thumbnails">
                {order.items.slice(0, 3).map((item) => (
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={88}
                    height={98}
                    key={`${item.productId}-${item.size}`}
                  />
                ))}
              </div>
              <div>
                <h3>
                  {order.items[0]?.name}
                  {order.items.length > 1
                    ? ` + ${order.items.length - 1} more`
                    : ""}
                </h3>
                <p className="muted">
                  {order.items.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                  pieces · {rupees(order.total)}
                </p>
                {order.request && (
                  <span className="small-label accent-label">
                    {order.request.kind} {order.request.status.toLowerCase()}
                  </span>
                )}
              </div>
              <Link
                className="button button-outline"
                href={`/account/orders/${order.id}`}
              >
                View order <ArrowRight size={17} />
              </Link>
            </div>
          </article>
        ))}
        {!filtered.length && (
          <div className="empty-state">
            <Package size={36} />
            <h2>No orders in this view.</h2>
            <p>Try a different filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function OrderDetailView({
  id,
  placed,
}: {
  id: string;
  placed: boolean;
}) {
  const { ready, profile, orders, updateOrderStatus, requestReturn } =
    useDemo();
  const [requestOpen, setRequestOpen] = useState(false);
  const [invoice, setInvoice] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  if (!ready) return <p>Loading order…</p>;
  if (!profile) return <OrderGate />;
  const order = orders.find((item) => item.id === id);
  if (!order)
    return (
      <div className="empty-state">
        <h2>Order unavailable.</h2>
        <Link className="button button-dark" href="/account/orders">
          View your orders <ArrowRight size={18} />
        </Link>
      </div>
    );
  const currentStep = shipmentSteps.indexOf(
    order.status as (typeof shipmentSteps)[number],
  );
  return (
    <div className="account-dashboard order-detail-view">
      {placed && (
        <div className="order-confirmation">
          <CheckCircle2 size={43} strokeWidth={1.5} />
          <div>
            <h2>You're all set!</h2>
            <p>Your demo order has been placed. Follow its journey below.</p>
          </div>
        </div>
      )}
      <div className="account-welcome">
        <div>
          <p className="demo-pill">
            <span /> Showroom order
          </p>
          <h1>
            Order {order.id}
            <span className="brand-mark">.</span>
          </h1>
          <p className="muted">Placed {formatDate(order.date)}</p>
        </div>
        <Link href="/account/orders" className="underlined-link">
          <ArrowLeft size={16} /> All orders
        </Link>
      </div>
      <div className="order-detail-grid">
        <div className="order-main">
          <section className="demo-panel">
            <div className="panel-heading">
              <div>
                <p className="small-label accent-label">DELIVERY UPDATE</p>
                <h2>
                  {order.status === "Delivered"
                    ? "Your order has arrived"
                    : order.status === "Cancelled"
                      ? "Order cancelled"
                      : "On its way to you"}
                </h2>
              </div>
              <StatusBadge status={order.status} />
            </div>
            {order.status !== "Cancelled" && (
              <>
                <div className="tracking-timeline">
                  {shipmentSteps.map((step, index) => (
                    <div
                      key={step}
                      className={`tracking-step ${index <= currentStep ? "reached" : ""}`}
                    >
                      <span>
                        {index <= currentStep ? (
                          <Check size={16} />
                        ) : (
                          <Circle size={12} />
                        )}
                      </span>
                      <div>
                        <strong>{step}</strong>
                        <p>
                          {index < currentStep
                            ? "Completed"
                            : index === currentStep
                              ? "Current status"
                              : "Upcoming"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="delivery-note">
                  <Truck size={20} />
                  <span>
                    Tracking reference{" "}
                    <strong>{order.id.replace("AN-", "TRK-")}</strong> · Sample
                    shipment
                  </span>
                </div>
              </>
            )}
          </section>
          <section className="demo-panel">
            <div className="panel-heading">
              <h2>Items in your order</h2>
              <Package size={22} />
            </div>
            <div className="mini-items">
              {order.items.map((item) => (
                <div
                  className="mini-item"
                  key={`${item.productId}-${item.size}`}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={75}
                    height={85}
                  />
                  <div>
                    <Link
                      className="product-name"
                      href={`/products/${item.productId}`}
                    >
                      {item.name}
                    </Link>
                    <p className="muted">
                      {item.color} · Size {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <strong>{rupees(item.price * item.quantity)}</strong>
                </div>
              ))}
            </div>
          </section>
          {order.request ? (
            <section className="demo-panel">
              <div className="panel-heading">
                <h2>{order.request.kind} request</h2>
                <StatusBadge status={order.request.status} />
              </div>
              <p>{order.request.itemName}</p>
              <p className="muted">
                {order.request.reason}
                {order.request.replacementSize
                  ? ` · Replacement size ${order.request.replacementSize}`
                  : ""}
              </p>
              <p className="phone-auth-footnote">
                {order.request.kind === "Return"
                  ? order.request.status === "Completed"
                    ? "Demo refund completed."
                    : order.request.status === "Approved"
                      ? "Demo refund awaiting completion."
                      : "Refund preview available after approval."
                  : order.request.status === "Completed"
                    ? "Demo replacement completed."
                    : "The demo admin can review and update your exchange."}
              </p>
            </section>
          ) : order.status === "Delivered" ? (
            <section className="demo-panel">
              <div className="panel-heading">
                <h2>Need a return or exchange?</h2>
                <Repeat2 size={22} />
              </div>
              <p className="muted">
                Explore the sample 14-day return and exchange process.
              </p>
              {requestOpen ? (
                <ReturnForm
                  order={order}
                  onCancel={() => setRequestOpen(false)}
                  onSubmit={(request) => {
                    requestReturn(order.id, request);
                    setRequestOpen(false);
                  }}
                />
              ) : (
                <button
                  className="button button-outline"
                  onClick={() => setRequestOpen(true)}
                >
                  Request return or exchange <ArrowRight size={17} />
                </button>
              )}
            </section>
          ) : ["Confirmed", "Packed"].includes(order.status) ? (
            <section className="demo-panel">
              <h2>Change of plans?</h2>
              {confirmCancel ? (
                <div className="inline-actions">
                  <button
                    className="button button-dark"
                    onClick={() => {
                      updateOrderStatus(order.id, "Cancelled");
                      setConfirmCancel(false);
                    }}
                  >
                    Confirm cancellation
                  </button>
                  <button
                    className="button button-outline"
                    onClick={() => setConfirmCancel(false)}
                  >
                    Keep order
                  </button>
                </div>
              ) : (
                <button
                  className="text-action"
                  onClick={() => setConfirmCancel(true)}
                >
                  Cancel demo order
                </button>
              )}
            </section>
          ) : null}
        </div>
        <aside className="order-detail-aside">
          <section className="demo-panel">
            <div className="panel-heading">
              <h2>Delivery address</h2>
              <MapPin size={22} />
            </div>
            <strong>{order.address.name}</strong>
            <p>{order.address.street}</p>
            <p>
              {order.address.city}, {order.address.state} {order.address.pin}
            </p>
            <p className="muted">{order.shipping} shipping</p>
          </section>
          <section className="demo-panel">
            <div className="panel-heading">
              <h2>Payment summary</h2>
              <ReceiptText size={20} />
            </div>
            <div className="checkout-totals">
              <div>
                <span>Subtotal</span>
                <strong>{rupees(order.subtotal)}</strong>
              </div>
              <div>
                <span>Discount</span>
                <strong>− {rupees(order.discount)}</strong>
              </div>
              <div>
                <span>Delivery</span>
                <strong>{rupees(order.delivery)}</strong>
              </div>
              <div className="checkout-grand">
                <strong>Total</strong>
                <strong>{rupees(order.total)}</strong>
              </div>
            </div>
            <p className="muted">{order.method} · Demo payment</p>
            <button
              className="button button-outline"
              onClick={() => setInvoice(!invoice)}
            >
              <ReceiptText size={17} />{" "}
              {invoice ? "Hide invoice" : "View sample invoice"}
            </button>
          </section>
          <Link href="/help" className="underlined-link">
            Get order help <ArrowRight size={16} />
          </Link>
        </aside>
      </div>
      {invoice && (
        <section
          className="demo-panel invoice-preview"
          aria-label="Sample invoice"
        >
          <div className="panel-heading">
            <div>
              <p className="small-label accent-label">SAMPLE INVOICE</p>
              <h2>ANTRIC. — {order.id}</h2>
            </div>
            <button
              className="button button-outline"
              onClick={() => window.print()}
            >
              <Download size={17} /> Print invoice
            </button>
          </div>
          <p>
            {formatDate(order.date)} · {order.address.name}
          </p>
          <div className="table-scroll">
            <table className="demo-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Quantity</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={`${item.productId}-${item.size}`}>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>{rupees(item.quantity * item.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <strong>Total: {rupees(order.total)}</strong>
          <p className="phone-auth-footnote">
            Portfolio invoice, for demonstration purposes.
          </p>
        </section>
      )}
    </div>
  );
}

function ReturnForm({
  order,
  onSubmit,
  onCancel,
}: {
  order: DemoOrder;
  onSubmit: (request: ReturnRequest) => void;
  onCancel: () => void;
}) {
  const [kind, setKind] = useState<ReturnRequest["kind"]>("Return");
  const [itemIndex, setItemIndex] = useState(0);
  const [reason, setReason] = useState("Fit or size issue");
  const [replacement, setReplacement] = useState("");
  const item = order.items[itemIndex];
  const product = products.find((product) => product.id === item?.productId);
  function submit(event: FormEvent) {
    event.preventDefault();
    onSubmit({
      kind,
      itemName: item.name,
      reason,
      status: "Requested",
      ...(kind === "Exchange" ? { replacementSize: replacement } : {}),
    });
  }
  return (
    <form className="demo-return-form" onSubmit={submit}>
      <div className="demo-form-grid">
        <label>
          Request type
          <select
            value={kind}
            onChange={(event) =>
              setKind(event.target.value as ReturnRequest["kind"])
            }
          >
            <option>Return</option>
            <option>Exchange</option>
          </select>
        </label>
        <label>
          Item
          <select
            value={itemIndex}
            onChange={(event) => {
              setItemIndex(Number(event.target.value));
              setReplacement("");
            }}
          >
            {order.items.map((line, index) => (
              <option key={`${line.productId}-${line.size}`} value={index}>
                {line.name} · {line.size}
              </option>
            ))}
          </select>
        </label>
        <label className="wide">
          Reason
          <select
            value={reason}
            onChange={(event) => setReason(event.target.value)}
          >
            <option>Fit or size issue</option>
            <option>Changed my mind</option>
            <option>Item different from expectations</option>
            <option>Other</option>
          </select>
        </label>
        {kind === "Exchange" && (
          <label>
            Replacement size
            <select
              required
              value={replacement}
              onChange={(event) => setReplacement(event.target.value)}
            >
              <option value="">Choose size</option>
              {product?.sizes
                .filter(
                  (size) =>
                    size !== item.size && !product.unavailable?.includes(size),
                )
                .map((size) => (
                  <option key={size}>{size}</option>
                ))}
            </select>
          </label>
        )}
      </div>
      <div className="inline-actions">
        <button className="button button-dark" type="submit">
          Submit demo request <ArrowRight size={16} />
        </button>
        <button
          className="button button-outline"
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
