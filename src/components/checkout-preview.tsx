"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "./store";
import { rupees } from "@/lib/catalog";

export function CheckoutPreview({ configured }: { configured: boolean }) {
  const { count, total, ready } = useStore();
  return (
    <div className="account-shell">
      <h1>
        Checkout<span className="brand-mark">.</span>
      </h1>
      {!ready ? (
        <p>Loading your bag…</p>
      ) : count ? (
        <>
          <p>
            {count} {count === 1 ? "piece" : "pieces"} · {rupees(total)}{" "}
            estimated total
          </p>
          <div className="notice">
            {configured
              ? "Your account is connected. Delivery and payments are being prepared, so orders cannot be placed yet."
              : "Checkout is a preview while account access, delivery and payment services are being configured."}
          </div>
          <Link
            href={configured ? "/cart" : "/account?next=/checkout"}
            className="button button-dark"
          >
            {configured ? "Back to bag" : "View account access"}{" "}
            <ArrowRight size={17} />
          </Link>
        </>
      ) : (
        <>
          <p>Your shopping bag is empty.</p>
          <Link href="/shop" className="button button-dark">
            Continue shopping <ArrowRight size={17} />
          </Link>
        </>
      )}
    </div>
  );
}
