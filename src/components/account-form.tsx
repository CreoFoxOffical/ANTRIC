"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Mail, Smartphone } from "lucide-react";
import { authenticate, type AuthState } from "@/app/account/actions";
import { PhoneOtpForm } from "./phone-otp-form";

const initial: AuthState = {};

export function AccountForm({
  configured,
  phoneEnabled,
  returnTo,
}: {
  configured: boolean;
  phoneEnabled: boolean;
  returnTo: "/account" | "/checkout";
}) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [method, setMethod] = useState<"email" | "mobile">("email");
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
      {mode === "signin" && (
        <div className="auth-methods" aria-label="Sign-in method" role="group">
          <button
            type="button"
            aria-pressed={method === "email"}
            onClick={() => setMethod("email")}
          >
            <Mail size={17} aria-hidden="true" /> Email
          </button>
          <button
            type="button"
            aria-pressed={method === "mobile"}
            onClick={() => setMethod("mobile")}
          >
            <Smartphone size={17} aria-hidden="true" /> Mobile number
          </button>
        </div>
      )}
      {mode === "signin" && method === "mobile" ? (
        <PhoneOtpForm enabled={phoneEnabled} returnTo={returnTo} />
      ) : (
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
        </form>
      )}
      <button
        type="button"
        className="text-action auth-switch"
        onClick={() => {
          setMode(mode === "signin" ? "signup" : "signin");
          setMethod("email");
        }}
      >
        {mode === "signin"
          ? "New to ANTRIC? Create an account"
          : "Already have an account? Sign in"}
      </button>
      <Link className="underlined-link" href="/shop">
        Continue shopping
      </Link>
    </div>
  );
}
