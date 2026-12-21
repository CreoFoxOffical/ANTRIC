import Link from "next/link";
import { OrdersView } from "@/components/demo-orders";

export const metadata = { title: "My orders" };
export default function OrdersPage() {
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/account">Account</Link>
        <span>/</span>
        <span>My orders</span>
      </p>
      <OrdersView />
    </main>
  );
}
