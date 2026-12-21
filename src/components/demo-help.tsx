"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Headphones,
  Package,
  ArrowRight,
  RotateCcw,
  Ruler,
} from "lucide-react";
import { useDemo } from "./demo-provider";

const faqs = [
  {
    question: "How do I track my order?",
    answer:
      "Open My orders from your showroom account and choose an order. The timeline shows each stage from confirmation to delivery.",
  },
  {
    question: "Can I exchange my size?",
    answer:
      "A delivered sample order has a return and exchange form. Choose Exchange, select a replacement size, and submit your request for admin review.",
  },
  {
    question: "What are the delivery options?",
    answer:
      "The sample checkout includes standard delivery in 3–5 business days and express delivery in 1–2 business days. Standard delivery is free over ₹999.",
  },
  {
    question: "How do I use a coupon?",
    answer:
      "Enter an available sample coupon such as ANTRIC10 at checkout. The discount is applied to eligible items and reflected in the order summary.",
  },
  {
    question: "Are payments processed?",
    answer:
      "This is a portfolio showroom. The checkout demonstrates UPI, card and cash-on-delivery choices using sample data.",
  },
];

export function DemoHelp() {
  const { submitTicket, tickets } = useDemo();
  const [subject, setSubject] = useState("Order question");
  const [detail, setDetail] = useState("");
  const [ticketId, setTicketId] = useState("");
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!detail.trim()) return;
    setTicketId(submitTicket(subject, detail.trim()));
    setDetail("");
  }
  return (
    <div className="account-dashboard">
      <div className="account-welcome">
        <div>
          <p className="demo-pill">
            <span /> Showroom support
          </p>
          <h1>
            How can we help<span className="brand-mark">?</span>
          </h1>
          <p className="muted">
            Everything you need to know about the ANTRIC experience.
          </p>
        </div>
      </div>
      <div className="account-overview-grid support-tiles">
        <Link className="account-tile" href="/account/orders">
          <Package size={28} strokeWidth={1.5} />
          <h3>Track a delivery</h3>
          <p>See your order status.</p>
        </Link>
        <Link className="account-tile" href="/account/orders">
          <RotateCcw size={28} strokeWidth={1.5} />
          <h3>Returns & exchanges</h3>
          <p>Manage a delivered order.</p>
        </Link>
        <Link className="account-tile" href="/shop">
          <Ruler size={28} strokeWidth={1.5} />
          <h3>Find your size</h3>
          <p>Explore product size guides.</p>
        </Link>
        <a className="account-tile" href="#contact">
          <Headphones size={28} strokeWidth={1.5} />
          <h3>Contact support</h3>
          <p>Create a sample request.</p>
        </a>
      </div>
      <div className="demo-support-layout">
        <section className="demo-panel support-faq">
          <h2>Frequently asked questions</h2>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>
        <section className="demo-panel" id="contact">
          <div className="panel-heading">
            <h2>Send us a message</h2>
            <Headphones size={23} />
          </div>
          <p className="muted">
            Create a sample support ticket that can be reviewed in the admin
            dashboard.
          </p>
          <form onSubmit={submit} className="demo-support-form">
            <div className="demo-form-grid">
              <label className="wide">
                Subject
                <select
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                >
                  <option>Order question</option>
                  <option>Returns & exchange</option>
                  <option>Sizing advice</option>
                  <option>Payment question</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="wide">
                Message
                <textarea
                  rows={4}
                  required
                  value={detail}
                  onChange={(event) => setDetail(event.target.value)}
                  placeholder="Tell us how we can help (sample details only)"
                />
              </label>
            </div>
            <button className="button button-dark" type="submit">
              Submit demo ticket <ArrowRight size={17} />
            </button>
          </form>
          {ticketId && (
            <div className="support-ticket-message" role="status">
              <CheckCircle2 size={19} /> Ticket {ticketId} created ·{" "}
              {tickets.find((item) => item.id === ticketId)?.status ?? "Open"}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
