"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { authenticate, type AuthState } from "@/app/account/actions";

const initial: AuthState = {};

export function AccountForm({
  configured,
  returnTo,
}: {
  configured: boolean;
  returnTo: string;
}) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [state, action, pending] = useActionState(authenticate, initial);
  return (
    <div className="account-shell">
      <h1>
        {mode === "signin" ? "Welcome back" : "Join ANTRIC"}
        <span className="brand-mark">.</span>
      </h1>
      <p className="muted">
        {returnTo === "/checkout"
          ? "Sign in to continue with your shopping bag."
          : "A space for your favorites and future orders."}
      </p>
      {!configured && (
        <div className="notice">
          Account access is not connected in this storefront preview yet. You
          can browse, save pieces and manage your bag.
        </div>
      )}
      <form action={action} className="auth-box">
        <input type="hidden" name="mode" value={mode} />
        <input type="hidden" name="returnTo" value={returnTo} />
        {mode === "signup" && (
          <label>
            Full name
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              disabled={!configured}
            />
          </label>
        )}
        <label>
          Email address
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            disabled={!configured}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            autoComplete={
              mode === "signin" ? "current-password" : "new-password"
            }
            required
            minLength={mode === "signup" ? 8 : undefined}
            disabled={!configured}
          />
        </label>
        {state.error && (
          <p className="error" role="alert">
            {state.error}
          </p>
        )}
        {state.message && (
          <p className="notice" role="status">
            {state.message}
          </p>
        )}
        <button
          className="button button-dark"
          type="submit"
          disabled={!configured || pending}
        >
          {pending
            ? "Please wait…"
            : mode === "signin"
              ? "Sign in"
              : "Create account"}
        </button>
        <button
          type="button"
          className="text-action"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
        >
          {mode === "signin"
            ? "New to ANTRIC? Create an account"
            : "Already have an account? Sign in"}
        </button>
      </form>
      <Link className="underlined-link" href="/shop">
        Continue shopping
      </Link>
    </div>
  );
}
