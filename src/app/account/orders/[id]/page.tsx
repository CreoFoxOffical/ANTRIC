import Link from "next/link";
import { OrderDetailView } from "@/components/demo-orders";

export const metadata = { title: "Order details" };
export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ placed?: string }>;
}) {
  const { id } = await params;
  const { placed } = await searchParams;
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/account/orders">My orders</Link>
        <span>/</span>
        <span>{id}</span>
      </p>
      <OrderDetailView id={id} placed={placed === "1"} />
    </main>
  );
}
