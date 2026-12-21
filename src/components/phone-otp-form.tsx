"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Smartphone } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const resendDelay = 30;

function normalizePhoneNumber(value: string) {
  const cleaned = value.trim().replace(/[\s()-]/g, "");
  const international = /^\d{10}$/.test(cleaned) ? `+91${cleaned}` : cleaned;
  return /^\+[1-9]\d{7,14}$/.test(international) ? international : null;
}

export function PhoneOtpForm({
  enabled,
  returnTo = "/account",
  linkPhone = false,
}: {
  enabled: boolean;
  returnTo?: "/account" | "/checkout";
  linkPhone?: boolean;
}) {
  const [phone, setPhone] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (cooldown === 0) return;
    const timer = window.setTimeout(
      () => setCooldown((value) => value - 1),
      1000,
    );
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function requestCode(number: string) {
    if (!enabled || pending || cooldown > 0) return;
    const normalized = normalizePhoneNumber(number);
    if (!normalized) {
      setError("Enter a valid mobile number with its country code.");
      return;
    }

    setPending(true);
    setError("");
    setMessage("");
    try {
      const result = await authClient.phoneNumber.sendOtp({
        phoneNumber: normalized,
      });
      if (result.error) {
        setError(
          "We couldn't send a code. Please check the number and try again.",
        );
        return;
      }
      setSentTo(normalized);
      setCode("");
      setCooldown(resendDelay);
      setMessage("Enter the six-digit code sent to your mobile number.");
    } catch {
      setError(
        "We couldn't connect to the authentication service. Please try again.",
      );
    } finally {
      setPending(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || pending) return;
    if (!sentTo) {
      await requestCode(phone);
      return;
    }
    if (!/^\d{6}$/.test(code)) {
      setError("Enter the six-digit code.");
      return;
    }

    setPending(true);
    setError("");
    setMessage("");
    try {
      const result = await authClient.phoneNumber.verify({
        phoneNumber: sentTo,
        code,
        ...(linkPhone ? { updatePhoneNumber: true } : {}),
      });
      if (result.error) {
        setError(
          "The code could not be verified. Try again or request a new code.",
        );
        return;
      }
      // Load the protected page with the session cookie returned by Neon Auth.
      window.location.assign(linkPhone ? "/account" : returnTo);
    } catch {
      setError("We couldn't verify the code. Please try again.");
    } finally {
      setPending(false);
    }
  }

  function changeNumber() {
    setSentTo("");
    setCode("");
    setError("");
    setMessage("");
  }

  return (
    <form className="auth-box phone-auth-form" onSubmit={submit}>
      <p className="phone-auth-intro">
        <Smartphone size={19} aria-hidden="true" />
        {linkPhone
          ? "Verify your number for future sign-ins."
          : "Sign in using a code sent by SMS."}
      </p>
      {!enabled && (
        <p className="notice phone-auth-notice" role="status">
          Mobile OTP will be available when our SMS service is connected.
        </p>
      )}
      {sentTo ? (
        <>
          <div className="phone-recipient">
            <span>
              Code sent to <strong>{sentTo}</strong>
            </span>
            <button
              type="button"
              className="text-action"
              disabled={pending}
              onClick={changeNumber}
            >
              Change
            </button>
          </div>
          <label>
            Verification code
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              placeholder="000000"
              required
              disabled={!enabled || pending}
              value={code}
              onChange={(event) =>
                setCode(event.target.value.replace(/\D/g, ""))
              }
            />
          </label>
        </>
      ) : (
        <label>
          Mobile number
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            required
            disabled={!enabled || pending}
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
          <span className="phone-input-hint">
            Use +91 for India, or your international country code.
          </span>
        </label>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="phone-success" role="status">
          {message}
        </p>
      )}
      <button
        className="button button-dark"
        type="submit"
        disabled={!enabled || pending || (!sentTo && cooldown > 0)}
      >
        {pending
          ? "Please wait…"
          : sentTo
            ? linkPhone
              ? "Verify and link"
              : "Verify and sign in"
            : cooldown > 0
              ? `Send OTP in ${cooldown}s`
              : "Send OTP"}
        <ArrowRight size={17} aria-hidden="true" />
      </button>
      {sentTo && (
        <button
          className="text-action"
          type="button"
          disabled={pending || cooldown > 0}
          onClick={() => requestCode(sentTo)}
        >
          {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
        </button>
      )}
      {!sentTo && !linkPhone && (
        <p className="phone-auth-footnote">
          First-time customer? Create your account with email, then link your
          number in your profile.
        </p>
      )}
    </form>
  );
}
