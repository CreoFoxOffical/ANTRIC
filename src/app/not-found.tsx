import Link from "next/link";
export default function NotFound() {
  return (
    <main className="section-wrap simple-page">
      <div className="empty-state">
        <h1>Page not found.</h1>
        <p>Find your next favorite piece in the collection.</p>
        <Link href="/shop" className="button button-dark">
          Shop all
        </Link>
      </div>
    </main>
  );
}
