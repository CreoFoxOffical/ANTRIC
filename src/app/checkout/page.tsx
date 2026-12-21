import Link from "next/link";
import { getAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { CheckoutPreview } from "@/components/checkout-preview";

export const metadata = { title: "Checkout" };
export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const auth = getAuth();
  if (auth && !(await auth.getSession()).data?.user)
    redirect("/account?next=/checkout");
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/cart">Bag</Link>
        <span>/</span>
        <span>Checkout</span>
      </p>
      <CheckoutPreview configured={!!auth} />
    </main>
  );
}
