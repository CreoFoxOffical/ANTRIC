"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Mail,
  MapPin,
  Package,
  Smartphone,
  Ticket,
  UserRound,
  Gift,
  LogOut,
} from "lucide-react";
import { sampleProfile, type DemoAddress, sampleAddress } from "@/lib/demo";
import { rupees } from "@/lib/catalog";
import { useDemo } from "./demo-provider";
import { useStore } from "./store";

export function DemoAccount({
  returnTo = "/account",
}: {
  returnTo?: "/account" | "/checkout";
}) {
  const demo = useDemo();
  if (!demo.ready)
    return (
      <div className="account-shell">
        <p>Loading your account…</p>
      </div>
    );
  if (demo.profile) return <AccountDashboard returnTo={returnTo} />;
  return <DemoSignIn returnTo={returnTo} />;
}

function DemoSignIn({ returnTo }: { returnTo: "/account" | "/checkout" }) {
  const { signInDemo } = useDemo();
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [method, setMethod] = useState<"email" | "mobile">("email");
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (method === "mobile" && mode === "signin") {
      if (!sent) {
        setSent(true);
        return;
      }
      if (code !== "123456") {
        setError("Use the demo code 123456.");
        return;
      }
    }
    signInDemo();
    router.push(returnTo);
  }

  return (
    <div className="demo-login-layout">
      <div className="demo-login-image">
        <div>
          <p className="small-label">YOUR ANTRIC SPACE</p>
          <h2>
            Make it
            <br />
            yours.
          </h2>
          <p>
            Save your favorites, discover your style and keep track of every
            order.
          </p>
        </div>
      </div>
      <div className="account-shell demo-account-shell">
        <p className="demo-pill">
          <span /> Showroom demo
        </p>
        <h1>
          {mode === "signup" ? "Join ANTRIC" : "Welcome back"}
          <span className="brand-mark">.</span>
        </h1>
        <p className="muted">
          {returnTo === "/checkout"
            ? "Sign in to continue with your shopping bag."
            : "A space for your favorites and future orders."}
        </p>
        {mode === "signin" && (
          <div
            className="auth-methods"
            role="group"
            aria-label="Sign-in method"
          >
            <button
              type="button"
              aria-pressed={method === "email"}
              onClick={() => {
                setMethod("email");
                setSent(false);
                setError("");
              }}
            >
              <Mail size={17} /> Email
            </button>
            <button
              type="button"
              aria-pressed={method === "mobile"}
              onClick={() => setMethod("mobile")}
            >
              <Smartphone size={17} /> Mobile number
            </button>
          </div>
        )}
        <form className="auth-box demo-auth-box" onSubmit={submit}>
          {method === "mobile" && mode === "signin" ? (
            <>
              <label>
                Mobile number
                <input type="tel" value={sampleProfile.mobile} readOnly />
              </label>
              {sent && (
                <>
                  <p className="inline-demo-note">
                    Demo verification code: <strong>123456</strong>
                  </p>
                  <label>
                    Verification code
                    <input
                      aria-label="Verification code"
                      value={code}
                      onChange={(event) =>
                        setCode(
                          event.target.value.replace(/\D/g, "").slice(0, 6),
                        )
                      }
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="123456"
                      required
                    />
                  </label>
                </>
              )}
            </>
          ) : (
            <>
              {mode === "signup" && (
                <label>
                  Full name
                  <input value={sampleProfile.name} readOnly />
                </label>
              )}
              <label>
                Email address
                <input value={sampleProfile.email} readOnly type="email" />
              </label>
              <label>
                Password
                <input value="demopass" readOnly type="password" />
              </label>
            </>
          )}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <button className="button button-dark" type="submit">
            {method === "mobile" && mode === "signin"
              ? sent
                ? "Verify and sign in"
                : "Send OTP"
              : mode === "signup"
                ? "Create demo account"
                : "Sign in to demo"}
            <ArrowRight size={18} />
          </button>
          <p className="phone-auth-footnote">
            Use the prefilled sample details to explore. No real login or SMS is
            required.
          </p>
        </form>
        <button
          type="button"
          className="text-action auth-switch"
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setMethod("email");
            setSent(false);
            setError("");
          }}
        >
          {mode === "signin"
            ? "New to ANTRIC? Create an account"
            : "Already have an account? Sign in"}
        </button>
        <Link href="/shop" className="underlined-link">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}

export function AccountDashboard({
  returnTo = "/account",
}: {
  returnTo?: "/account" | "/checkout";
}) {
  const { profile, orders, addresses, offers, signOutDemo } = useDemo();
  const { wishlist } = useStore();
  if (!profile) return null;
  return (
    <div className="account-dashboard">
      <div className="account-welcome">
        <div>
          <p className="demo-pill">
            <span /> Showroom account
          </p>
          <h1>
            Hello, {profile.name.split(" ")[0]}
            <span className="brand-mark">.</span>
          </h1>
          <p className="muted">Good to have you back. Make yourself at home.</p>
        </div>
        <button
          type="button"
          className="button button-outline"
          onClick={signOutDemo}
        >
          <LogOut size={17} /> Sign out
        </button>
      </div>
      {returnTo === "/checkout" && (
        <div className="demo-banner">
          <Check size={20} />
          <span>You're ready to finish your order.</span>
          <Link href="/checkout" className="button button-dark">
            Continue to checkout <ArrowRight size={17} />
          </Link>
        </div>
      )}
      <div className="account-overview-grid">
        <AccountTile
          icon={<Package />}
          title="My orders"
          value={`${orders.length} orders`}
          href="/account/orders"
        />
        <AccountTile
          icon={<Heart />}
          title="Wishlist"
          value={`${wishlist.length} saved pieces`}
          href="/wishlist"
        />
        <AccountTile
          icon={<MapPin />}
          title="Saved addresses"
          value={`${addresses.length} saved`}
          href="/account/addresses"
        />
        <AccountTile
          icon={<Ticket />}
          title="Offers & coupons"
          value={`${offers.filter((offer) => offer.active).length} available`}
          href="/account/offers"
        />
      </div>
      <div className="account-lower-grid">
        <section className="demo-panel">
          <div className="panel-heading">
            <h2>Recent orders</h2>
            <Link className="underlined-link" href="/account/orders">
              All orders <ArrowRight size={15} />
            </Link>
          </div>
          {orders.slice(0, 2).map((order) => (
            <Link
              className="account-order-row"
              key={order.id}
              href={`/account/orders/${order.id}`}
            >
              <div>
                <strong>{order.items[0]?.name}</strong>
                <p className="muted">
                  {order.id} · {rupees(order.total)}
                </p>
              </div>
              <span
                className={`status-badge ${order.status === "Delivered" ? "positive" : ""}`}
              >
                {order.status}
              </span>
              <ArrowRight size={17} />
            </Link>
          ))}
        </section>
        <section className="demo-panel profile-panel">
          <div className="panel-heading">
            <h2>Profile</h2>
            <UserRound size={21} />
          </div>
          <strong>{profile.name}</strong>
          <p className="muted">{profile.email}</p>
          <p className="muted">{profile.mobile}</p>
          <div className="profile-loyalty">
            <Gift size={25} />
            <div>
              <strong>ANTRIC Club</strong>
              <p>120 demo reward points</p>
            </div>
          </div>
        </section>
      </div>
      <div className="account-support">
        <Link href="/help" className="underlined-link">
          Need help? Customer care <ArrowUpRight size={16} />
        </Link>
        <Link href="/admin" className="underlined-link">
          Explore admin demo <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}

function AccountTile({
  icon,
  title,
  value,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href: string;
}) {
  return (
    <Link href={href} className="account-tile">
      <div className="tile-icon">
        {icon}
        <ArrowUpRight size={17} />
      </div>
      <h3>{title}</h3>
      <p>{value}</p>
    </Link>
  );
}

export function AddressForm({
  address,
  onSave,
  onCancel,
}: {
  address?: DemoAddress;
  onSave: (address: DemoAddress) => void;
  onCancel: () => void;
}) {
  const initial = address ?? {
    ...sampleAddress,
    id: "",
    label: "Work",
    street: "18 Showroom Avenue",
    pin: "400001",
  };
  const [draft, setDraft] = useState(initial);
  function field(key: keyof DemoAddress, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }));
  }
  return (
    <form
      className="demo-address-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ ...draft, id: draft.id || `address-${Date.now()}` });
      }}
    >
      <p className="phone-auth-footnote">
        Use sample delivery details for the demonstration.
      </p>
      <div className="demo-form-grid">
        <label>
          Address label
          <input
            required
            value={draft.label}
            onChange={(event) => field("label", event.target.value)}
          />
        </label>
        <label>
          Full name
          <input
            required
            value={draft.name}
            onChange={(event) => field("name", event.target.value)}
          />
        </label>
        <label className="wide">
          Street address
          <input
            required
            value={draft.street}
            onChange={(event) => field("street", event.target.value)}
          />
        </label>
        <label>
          City
          <input
            required
            value={draft.city}
            onChange={(event) => field("city", event.target.value)}
          />
        </label>
        <label>
          State
          <input
            required
            value={draft.state}
            onChange={(event) => field("state", event.target.value)}
          />
        </label>
        <label>
          PIN code
          <input
            required
            pattern="[0-9]{6}"
            inputMode="numeric"
            maxLength={6}
            value={draft.pin}
            onChange={(event) =>
              field("pin", event.target.value.replace(/\D/g, ""))
            }
          />
        </label>
      </div>
      <div className="inline-actions">
        <button className="button button-dark" type="submit">
          Save address <Check size={17} />
        </button>
        <button
          type="button"
          className="button button-outline"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export function AddressesView() {
  const { addresses, saveAddress, removeAddress, profile, ready } = useDemo();
  const [editing, setEditing] = useState<DemoAddress | "new" | null>(null);
  if (!ready) return <p>Loading addresses…</p>;
  if (!profile) return <DemoAccount />;
  return (
    <div className="account-dashboard">
      <div className="account-welcome">
        <div>
          <p className="small-label accent-label">MY ACCOUNT</p>
          <h1>
            Saved addresses<span className="brand-mark">.</span>
          </h1>
        </div>
        <button
          className="button button-dark"
          onClick={() => setEditing("new")}
        >
          Add address <ArrowRight size={17} />
        </button>
      </div>
      <div className="address-list">
        {addresses.map((address) => (
          <section className="demo-panel" key={address.id}>
            <div className="panel-heading">
              <h2>{address.label}</h2>
              <MapPin size={20} />
            </div>
            <strong>{address.name}</strong>
            <p>{address.street}</p>
            <p>
              {address.city}, {address.state} {address.pin}
            </p>
            <div className="inline-actions">
              <button
                className="text-action"
                onClick={() => setEditing(address)}
              >
                Edit
              </button>
              <button
                className="text-action"
                onClick={() => removeAddress(address.id)}
              >
                Remove
              </button>
            </div>
          </section>
        ))}
      </div>
      {editing && (
        <section className="demo-panel address-editor">
          <h2>
            {editing === "new"
              ? "New delivery address"
              : "Edit delivery address"}
          </h2>
          <AddressForm
            address={editing === "new" ? undefined : editing}
            onSave={(address) => {
              saveAddress(address);
              setEditing(null);
            }}
            onCancel={() => setEditing(null)}
          />
        </section>
      )}
      <Link href="/account" className="underlined-link">
        Back to account
      </Link>
    </div>
  );
}

export function OffersView() {
  const { offers, profile, ready } = useDemo();
  const [copied, setCopied] = useState("");
  if (!ready) return <p>Loading offers…</p>;
  if (!profile) return <DemoAccount />;
  return (
    <div className="account-dashboard">
      <div className="account-welcome">
        <div>
          <p className="small-label accent-label">MY ACCOUNT</p>
          <h1>
            Your offers<span className="brand-mark">.</span>
          </h1>
          <p className="muted">Find a little extra for your next order.</p>
        </div>
      </div>
      <div className="address-list">
        {offers
          .filter((offer) => offer.active)
          .map((offer) => (
            <section className="demo-panel coupon-card" key={offer.code}>
              <Ticket size={24} />
              <h2>{offer.percent}% off</h2>
              <p>{offer.description}</p>
              <p className="muted">Minimum order {rupees(offer.minimum)}</p>
              <button
                className="button button-outline"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(offer.code);
                    setCopied(offer.code);
                  } catch {
                    setCopied("");
                  }
                }}
              >
                {copied === offer.code ? "Copied" : offer.code}{" "}
                <ArrowRight size={16} />
              </button>
            </section>
          ))}
      </div>
      <Link href="/shop" className="button button-dark">
        Shop the collection <ArrowRight size={17} />
      </Link>
    </div>
  );
}
