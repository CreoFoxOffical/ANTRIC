import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = { title: "Our story" };
export default function AboutPage() {
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Our story</span>
      </p>
      <div className="copy-page">
        <h1>
          Everyday, elevated<span className="brand-mark">.</span>
        </h1>
        <p>
          ANTRIC is a clothing brand in development. Our storefront explores
          considered essentials, easy silhouettes and a wardrobe made to move
          with you.
        </p>
        <Link href="/shop" className="button button-dark">
          Explore the collection <ArrowUpRight size={18} />
        </Link>
      </div>
    </main>
  );
}
