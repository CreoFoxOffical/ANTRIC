import Link from "next/link";

export const metadata = { title: "Customer care" };
export default function HelpPage() {
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Customer care</span>
      </p>
      <div className="copy-page">
        <h1>
          How can we help<span className="brand-mark">?</span>
        </h1>
        <h2>Shopping</h2>
        <p>
          Browse the catalog, choose an available size and add pieces to your
          bag. Your wishlist and shopping bag are saved on this browser.
        </p>
        <h2>Delivery & returns</h2>
        <p>
          Shipping, exchanges, returns and support details will be published
          when the store opens for orders.
        </p>
        <Link className="button button-dark" href="/shop">
          Continue shopping
        </Link>
      </div>
    </main>
  );
}
