import Link from "next/link";
import { AccountForm } from "@/components/account-form";
import { PhoneOtpForm } from "@/components/phone-otp-form";
import { DemoAccount } from "@/components/demo-account";
import { getAuth } from "@/lib/auth";
import { signOut } from "./actions";

export const metadata = { title: "My account" };

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const auth = getAuth();
  const phoneEnabled = !!auth && process.env.NEON_AUTH_PHONE_ENABLED === "true";
  const session = auth ? (await auth.getSession()).data : null;
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Account</span>
      </p>
      {!auth ? (
        <DemoAccount
          returnTo={params.next === "/checkout" ? "/checkout" : "/account"}
        />
      ) : session?.user ? (
        <div className="account-shell">
          <h1>
            Welcome, {session.user.name}
            <span className="brand-mark">.</span>
          </h1>
          <p>{session.user.email}</p>
          <div className="auth-box">
            <Link
              className="button button-dark"
              href={params.next === "/checkout" ? "/checkout" : "/wishlist"}
            >
              {params.next === "/checkout"
                ? "Continue to checkout"
                : "My wishlist"}
            </Link>
            <form action={signOut}>
              <button type="submit" className="text-action">
                Sign out
              </button>
            </form>
          </div>
          {phoneEnabled && (
            <section className="account-phone-section">
              <h2>Mobile sign-in</h2>
              {"phoneNumberVerified" in session.user &&
              session.user.phoneNumberVerified ? (
                <p className="phone-success">
                  Your mobile number is verified and ready for OTP sign-in.
                </p>
              ) : (
                <PhoneOtpForm enabled linkPhone />
              )}
            </section>
          )}
        </div>
      ) : (
        <AccountForm
          configured={!!auth}
          phoneEnabled={phoneEnabled}
          returnTo={params.next === "/checkout" ? "/checkout" : "/account"}
        />
      )}
    </main>
  );
}
