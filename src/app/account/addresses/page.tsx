import Link from "next/link";
import { AddressesView } from "@/components/demo-account";

export const metadata = { title: "Saved addresses" };
export default function AddressesPage() {
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/account">Account</Link>
        <span>/</span>
        <span>Addresses</span>
      </p>
      <AddressesView />
    </main>
  );
}
