import Link from "next/link";
import { AccountForm } from "@/components/account-form";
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
  const session = auth ? (await auth.getSession()).data : null;
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Account</span>
      </p>
      {session?.user ? (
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
        </div>
      ) : (
        <AccountForm
          configured={!!auth}
          returnTo={params.next === "/checkout" ? "/checkout" : "/account"}
        />
      )}
    </main>
  );
}
