"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BadgePercent,
  Box,
  ChartNoAxesCombined,
  CircleDollarSign,
  ClipboardList,
  Headphones,
  House,
  LayoutDashboard,
  Megaphone,
  Package,
  RotateCcw,
  Search,
  ShoppingBag,
  Users,
} from "lucide-react";
import { products, rupees } from "@/lib/catalog";
import {
  formatDate,
  sampleProfile,
  shipmentSteps,
  type OrderStatus,
} from "@/lib/demo";
import { useDemo } from "./demo-provider";
import { StatusBadge } from "./demo-orders";
import { campaignStatus } from "@/lib/campaigns";
import { EditCampaign, EditProduct } from "./admin-editors";

const sections = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Orders", icon: ShoppingBag },
  { name: "Products", icon: Package },
  { name: "Inventory", icon: Box },
  { name: "Customers", icon: Users },
  { name: "Promotions", icon: BadgePercent },
  { name: "Campaigns", icon: Megaphone },
  { name: "Returns", icon: RotateCcw },
  { name: "Support", icon: Headphones },
  { name: "Reports", icon: ChartNoAxesCombined },
] as const;
type Section = (typeof sections)[number]["name"];

export function AdminDashboard() {
  const demo = useDemo();
  const [section, setSection] = useState<Section>("Overview");
  const [query, setQuery] = useState("");
  const [orderFilter, setOrderFilter] = useState("");
  if (!demo.ready)
    return <main className="admin-loading">Loading showroom dashboard…</main>;
  const validOrders = demo.orders.filter(
    (order) => order.status !== "Cancelled",
  );
  const revenue = validOrders.reduce((sum, order) => sum + order.total, 0);
  const activeOrders = validOrders.filter(
    (order) => order.status !== "Delivered",
  ).length;
  const lowStock = demo.inventory.filter((item) => item.stock < 15).length;
  const pendingReturns = demo.orders.filter(
    (order) => order.request?.status === "Requested",
  ).length;
  const filteredOrders = demo.orders.filter(
    (order) =>
      (!orderFilter || order.status === orderFilter) &&
      `${order.id} ${order.items.map((item) => item.name).join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const shownInventory = demo.inventory.filter((record) => {
    const product = products.find((item) => item.id === record.productId);
    return (
      !!product &&
      `${record.preview?.name ?? product.name} ${product.category}`
        .toLowerCase()
        .includes(query.toLowerCase())
    );
  });

  function navigate(next: Section) {
    setSection(next);
    setQuery("");
    setOrderFilter("");
  }
  function exportOrders() {
    const rows = [
      ["Order", "Date", "Status", "Total INR"],
      ...demo.orders.map((order) => [
        order.id,
        formatDate(order.date),
        order.status,
        String(order.total),
      ]),
    ];
    const file = new Blob(
      [
        rows
          .map((row) =>
            row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(","),
          )
          .join("\n"),
      ],
      { type: "text/csv;charset=utf-8" },
    );
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "antric-demo-orders.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const metrics = [
    {
      name: "Order value",
      value: rupees(revenue),
      detail: "Across sample orders",
      icon: CircleDollarSign,
    },
    {
      name: "Orders",
      value: String(demo.orders.length),
      detail: `${activeOrders} in fulfillment`,
      icon: ClipboardList,
    },
    {
      name: "Products",
      value: String(demo.inventory.filter((item) => item.active).length),
      detail: `${lowStock} low-stock alerts`,
      icon: Package,
    },
    {
      name: "Returns",
      value: String(pendingReturns),
      detail: "Awaiting review",
      icon: RotateCcw,
    },
  ];

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="wordmark" href="/">
          ANTRIC<span className="brand-mark">.</span>
        </Link>
        <p className="small-label">STORE MANAGER</p>
        <nav aria-label="Admin navigation">
          {sections.map((item) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.name}
                onClick={() => navigate(item.name)}
                aria-pressed={section === item.name}
                className={section === item.name ? "active" : ""}
              >
                <Icon size={18} strokeWidth={1.75} /> {item.name}
                {item.name === "Returns" && pendingReturns > 0 && (
                  <span className="admin-nav-count">{pendingReturns}</span>
                )}
              </button>
            );
          })}
        </nav>
        <Link href="/" className="admin-back">
          <House size={18} /> View storefront <ArrowUpRight size={15} />
        </Link>
      </aside>
      <div className="admin-content">
        <div className="admin-topbar">
          <div>
            <p className="small-label">ANTRIC / {section.toUpperCase()}</p>
          </div>
          <div>
            <span className="demo-pill">
              <span /> Portfolio demo
            </span>
            <Link href="/" className="admin-store-link">
              Storefront <ArrowUpRight size={15} />
            </Link>
            <span className="admin-avatar" aria-label="Demo administrator">
              A
            </span>
          </div>
        </div>
        <div className="admin-body">
          <header className="admin-page-heading">
            <div>
              <p className="small-label accent-label">STORE OPERATIONS</p>
              <h1>
                {section}
                <span className="brand-mark">.</span>
              </h1>
              <p className="muted">
                {section === "Overview"
                  ? "A look at sales, fulfillment and your catalog."
                  : "Explore this part of the ANTRIC showroom."}
              </p>
            </div>
            <button className="button button-outline" onClick={exportOrders}>
              <ArrowDownToLine size={17} /> Export orders
            </button>
          </header>
          {section === "Overview" && (
            <>
              <div className="admin-metrics">
                {metrics.map(({ name, value, detail, icon: Icon }) => (
                  <section className="admin-panel metric-card" key={name}>
                    <div>
                      <span>{name}</span>
                      <Icon size={19} />
                    </div>
                    <strong>{value}</strong>
                    <p className="muted">{detail}</p>
                  </section>
                ))}
              </div>
              <div className="admin-overview-grid">
                <section className="admin-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Order activity</h2>
                      <p className="muted">Order value over the last 7 days</p>
                    </div>
                    <ChartNoAxesCombined size={22} />
                  </div>
                  <RevenueChart orders={validOrders} />
                </section>
                <section className="admin-panel">
                  <div className="panel-heading">
                    <h2>Needs attention</h2>
                    <Box size={21} />
                  </div>
                  <button
                    className="admin-attention"
                    onClick={() => navigate("Orders")}
                  >
                    <span>
                      <strong>
                        {activeOrders} {activeOrders === 1 ? "order" : "orders"}{" "}
                        in progress
                      </strong>
                      <small>Review packing and dispatch</small>
                    </span>
                    <ArrowRight size={18} />
                  </button>
                  <button
                    className="admin-attention"
                    onClick={() => navigate("Inventory")}
                  >
                    <span>
                      <strong>{lowStock} low-stock items</strong>
                      <small>Review stock availability</small>
                    </span>
                    <ArrowRight size={18} />
                  </button>
                  <button
                    className="admin-attention"
                    onClick={() => navigate("Returns")}
                  >
                    <span>
                      <strong>
                        {pendingReturns} pending{" "}
                        {pendingReturns === 1 ? "return" : "returns"}
                      </strong>
                      <small>Review customer requests</small>
                    </span>
                    <ArrowRight size={18} />
                  </button>
                </section>
              </div>
              <section className="admin-panel">
                <div className="panel-heading">
                  <h2>Recent orders</h2>
                  <button
                    className="text-action"
                    onClick={() => navigate("Orders")}
                  >
                    View all <ArrowRight size={16} />
                  </button>
                </div>
                <OrderTable
                  orders={demo.orders.slice(0, 4)}
                  update={demo.updateOrderStatus}
                />
              </section>
            </>
          )}
          {section === "Orders" && (
            <section className="admin-panel">
              <div className="admin-toolbar">
                <SearchField
                  value={query}
                  onChange={setQuery}
                  placeholder="Search order ID or item"
                />
                <label>
                  Filter status{" "}
                  <select
                    value={orderFilter}
                    onChange={(event) => setOrderFilter(event.target.value)}
                  >
                    <option value="">All statuses</option>
                    {[...shipmentSteps, "Cancelled"].map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </label>
              </div>
              <OrderTable
                orders={filteredOrders}
                update={demo.updateOrderStatus}
              />
            </section>
          )}
          {(section === "Products" || section === "Inventory") && (
            <section className="admin-panel">
              <div className="admin-toolbar">
                <SearchField
                  value={query}
                  onChange={setQuery}
                  placeholder="Search products or category"
                />
                <span className="demo-pill">
                  {section === "Inventory" ? "Stock preview" : "Sample catalog"}
                </span>
              </div>
              <div className="table-scroll">
                <table className="demo-table admin-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Listing</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shownInventory.map((record) => {
                      const product = products.find(
                        (item) => item.id === record.productId,
                      )!;
                      return (
                        <tr key={record.productId}>
                          <td>
                            <div className="admin-product">
                              <Image
                                src={product.image}
                                alt={product.name}
                                width={48}
                                height={54}
                              />
                              <div>
                                <strong>
                                  {record.preview?.name ?? product.name}
                                </strong>
                                <small>
                                  {product.color} · {product.sizes.length} sizes
                                </small>
                              </div>
                            </div>
                          </td>
                          <td>{product.category}</td>
                          <td>
                            {rupees(record.preview?.price ?? product.price)}
                          </td>
                          <td>
                            {section === "Inventory" ? (
                              <input
                                aria-label={`Stock for ${product.name}`}
                                type="number"
                                min={0}
                                max={999}
                                value={record.stock}
                                onChange={(event) =>
                                  demo.updateInventory({
                                    ...record,
                                    stock: Math.max(
                                      0,
                                      Math.min(999, Number(event.target.value)),
                                    ),
                                  })
                                }
                              />
                            ) : (
                              <>
                                <strong>{record.stock}</strong>
                                {record.stock < 15 && (
                                  <span className="low-stock"> Low</span>
                                )}
                              </>
                            )}
                          </td>
                          <td>
                            <StatusBadge
                              status={record.active ? "Active" : "Draft"}
                            />
                          </td>
                          <td>
                            <button
                              className="text-action"
                              onClick={() =>
                                demo.updateInventory({
                                  ...record,
                                  active: !record.active,
                                })
                              }
                            >
                              {record.active ? "Unpublish" : "Publish"}
                            </button>
                            {section === "Products" && (
                              <>
                                <EditProduct
                                  product={product}
                                  record={record}
                                />
                                <Link
                                  className="admin-preview-link"
                                  href={`/products/${product.id}`}
                                >
                                  Storefront sample <ArrowUpRight size={13} />
                                </Link>
                              </>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {!shownInventory.length && (
                  <p className="muted admin-empty">
                    No products match your search.
                  </p>
                )}
              </div>
              <p className="phone-auth-footnote admin-note">
                Catalog and inventory controls demonstrate the admin workflow
                with browser-local sample data.
              </p>
            </section>
          )}
          {section === "Customers" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <h2>Customer directory</h2>
                <Users size={22} />
              </div>
              <div className="table-scroll">
                <table className="demo-table admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Orders</th>
                      <th>Order value</th>
                      <th>Account</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>{sampleProfile.name}</strong>
                      </td>
                      <td>{sampleProfile.email}</td>
                      <td>{demo.orders.length}</td>
                      <td>{rupees(revenue)}</td>
                      <td>
                        <StatusBadge status="Active" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {section === "Promotions" && (
            <div className="admin-card-grid">
              {demo.offers.map((offer) => (
                <section
                  className="admin-panel promotion-admin-card"
                  key={offer.code}
                >
                  <div className="panel-heading">
                    <BadgePercent size={28} />
                    <StatusBadge status={offer.active ? "Active" : "Paused"} />
                  </div>
                  <h2>{offer.code}</h2>
                  <p>{offer.description}</p>
                  <p className="muted">Minimum order {rupees(offer.minimum)}</p>
                  <button
                    className="button button-outline"
                    onClick={() => demo.updateOffer(offer.code, !offer.active)}
                  >
                    {offer.active ? "Pause offer" : "Activate offer"}
                    <ArrowRight size={16} />
                  </button>
                </section>
              ))}
            </div>
          )}
          {section === "Campaigns" && (
            <>
              <p className="muted admin-note">
                Schedule and edit homepage campaigns. When all campaigns are
                inactive, the original everyday campaign is shown.
              </p>
              <div className="admin-card-grid">
                {demo.campaigns.map((campaign) => (
                  <section
                    key={campaign.id}
                    className="admin-panel campaign-admin-card"
                  >
                    <div className="campaign-preview">
                      <Image
                        src={campaign.image}
                        alt={campaign.name}
                        fill
                        sizes="(max-width: 700px) 100vw, 30vw"
                      />
                    </div>
                    <div className="panel-heading">
                      <h2>{campaign.name}</h2>
                      <StatusBadge status={campaignStatus(campaign)} />
                    </div>
                    <p>{campaign.headline.replace(/\n/g, " ")}</p>
                    {(campaign.startsOn || campaign.endsOn) && (
                      <p className="muted">
                        {campaign.startsOn || "Now"} –{" "}
                        {campaign.endsOn || "Ongoing"}
                      </p>
                    )}
                    <div className="inline-actions">
                      <button
                        className="button button-outline"
                        onClick={() =>
                          demo.updateCampaign({
                            ...campaign,
                            active: !campaign.active,
                          })
                        }
                      >
                        {campaign.active
                          ? "Pause campaign"
                          : "Activate campaign"}
                      </button>
                      <EditCampaign campaign={campaign} />
                      <Link href={campaign.href} className="text-action">
                        Landing page <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </section>
                ))}
              </div>
            </>
          )}
          {section === "Returns" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <h2>Return and exchange requests</h2>
                <RotateCcw size={21} />
              </div>
              {demo.orders.filter((order) => order.request).length ? (
                <div className="table-scroll">
                  <table className="demo-table admin-table">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Request</th>
                        <th>Item / reason</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {demo.orders
                        .filter((order) => order.request)
                        .map((order) => (
                          <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.request?.kind}</td>
                            <td>
                              <strong>{order.request?.itemName}</strong>
                              <br />
                              <span className="muted">
                                {order.request?.reason}
                              </span>
                            </td>
                            <td>
                              <StatusBadge status={order.request!.status} />
                            </td>
                            <td>
                              {order.request?.status === "Requested" ? (
                                <button
                                  className="text-action"
                                  onClick={() =>
                                    demo.updateReturn(order.id, "Approved")
                                  }
                                >
                                  Approve
                                </button>
                              ) : order.request?.status === "Approved" ? (
                                <button
                                  className="text-action"
                                  onClick={() =>
                                    demo.updateReturn(order.id, "Completed")
                                  }
                                >
                                  Complete
                                </button>
                              ) : (
                                <span className="muted">Closed</span>
                              )}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <RotateCcw size={34} />
                  <h2>No return requests yet.</h2>
                  <p>
                    Request a return from a delivered sample order to see it
                    here.
                  </p>
                  <Link href="/account/orders" className="button button-dark">
                    Customer orders <ArrowRight size={17} />
                  </Link>
                </div>
              )}
            </section>
          )}
          {section === "Support" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <h2>Customer tickets</h2>
                <Headphones size={22} />
              </div>
              <div className="table-scroll">
                <table className="demo-table admin-table">
                  <thead>
                    <tr>
                      <th>Ticket</th>
                      <th>Subject</th>
                      <th>Details</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {demo.tickets.map((ticket) => (
                      <tr key={ticket.id}>
                        <td>{ticket.id}</td>
                        <td>
                          <strong>{ticket.subject}</strong>
                        </td>
                        <td>{ticket.detail}</td>
                        <td>
                          <StatusBadge status={ticket.status} />
                        </td>
                        <td>
                          {ticket.status === "Open" && (
                            <button
                              className="text-action"
                              onClick={() => demo.resolveTicket(ticket.id)}
                            >
                              Resolve
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          {section === "Reports" && (
            <>
              <div className="admin-metrics">
                {metrics.map(({ name, value, detail, icon: Icon }) => (
                  <section className="admin-panel metric-card" key={name}>
                    <div>
                      <span>{name}</span>
                      <Icon size={19} />
                    </div>
                    <strong>{value}</strong>
                    <p className="muted">{detail}</p>
                  </section>
                ))}
              </div>
              <section className="admin-panel">
                <div className="panel-heading">
                  <h2>Sales activity</h2>
                  <button className="text-action" onClick={exportOrders}>
                    Export CSV <ArrowDownToLine size={17} />
                  </button>
                </div>
                <RevenueChart orders={validOrders} />
              </section>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

function SearchField({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="admin-search">
      <Search size={18} />
      <input
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function OrderTable({
  orders,
  update,
}: {
  orders: ReturnType<typeof useDemo>["orders"];
  update: (id: string, status: OrderStatus) => void;
}) {
  return (
    <div className="table-scroll">
      <table className="demo-table admin-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Placed</th>
            <th>Total</th>
            <th>Status</th>
            <th>Fulfillment action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>
                <Link
                  className="admin-order-link"
                  href={`/account/orders/${order.id}`}
                >
                  {order.id}
                </Link>
                <small>
                  {order.items.length}{" "}
                  {order.items.length === 1 ? "item type" : "item types"}
                </small>
              </td>
              <td>{order.address.name}</td>
              <td>{formatDate(order.date)}</td>
              <td>
                <strong>{rupees(order.total)}</strong>
              </td>
              <td>
                <StatusBadge status={order.status} />
              </td>
              <td>
                <select
                  aria-label={`Fulfillment status for ${order.id}`}
                  value={order.status}
                  onChange={(event) =>
                    update(order.id, event.target.value as OrderStatus)
                  }
                >
                  {[...shipmentSteps, "Cancelled"].map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!orders.length && (
        <p className="muted admin-empty">No matching orders.</p>
      )}
    </div>
  );
}

function RevenueChart({
  orders,
}: {
  orders: ReturnType<typeof useDemo>["orders"];
}) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const day = new Date();
    day.setDate(day.getDate() - (6 - index));
    const key = day.toDateString();
    return {
      name: day.toLocaleDateString("en-IN", { weekday: "short" }),
      value: orders
        .filter((order) => new Date(order.date).toDateString() === key)
        .reduce((sum, order) => sum + order.total, 0),
    };
  });
  const max = Math.max(1, ...days.map((day) => day.value));
  return (
    <div
      className="revenue-chart"
      role="img"
      aria-label={days
        .map((day) => `${day.name}: ${rupees(day.value)}`)
        .join(", ")}
    >
      <div className="chart-grid">
        {days.map((day, index) => (
          <div className="chart-column" key={index}>
            <strong>{day.value ? rupees(day.value) : ""}</strong>
            <div className="bar-track">
              <div
                title={rupees(day.value)}
                style={{ height: `${Math.max(2, (day.value / max) * 100)}%` }}
              />
            </div>
            <span>{day.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
