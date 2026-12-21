import Link from "next/link";
import { OffersView } from "@/components/demo-account";

export const metadata = { title: "Offers & coupons" };
export default function OffersPage() {
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/account">Account</Link>
        <span>/</span>
        <span>Offers</span>
      </p>
      <OffersView />
    </main>
  );
}
