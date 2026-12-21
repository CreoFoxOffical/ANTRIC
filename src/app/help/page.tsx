import Link from "next/link";
import { DemoHelp } from "@/components/demo-help";

export const metadata = { title: "Customer care" };
export default function HelpPage() {
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Customer care</span>
      </p>
      <DemoHelp />
    </main>
  );
}
