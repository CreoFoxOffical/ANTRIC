import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/lib/collections";
import { CollectionCards } from "@/components/collection-cards";

export const metadata = {
  title: "Collections",
  description:
    "Explore ANTRIC's curated streetwear, denim, everyday essentials and modern tailoring collections.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <main className="section-wrap collection-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Collections</span>
      </p>
      <div className="collection-hero">
        <div className="collection-hero-copy">
          <p className="small-label accent-label">THE ANTRIC EDIT</p>
          <h1>
            Dress for
            <br />
            the way
            <br />
            you live<span className="brand-mark">.</span>
          </h1>
          <p>Five considered collections for whatever your day has in store.</p>
          <Link className="button button-dark" href="/shop">
            Explore all pieces <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="collection-hero-photo">
          <Image
            src="/images/campaign.webp"
            alt="ANTRIC fashion lookbook"
            fill
            priority
            sizes="(max-width: 780px) 100vw, 55vw"
          />
        </div>
      </div>
      <section className="collection-directory">
        <div className="section-heading">
          <div>
            <p className="small-label accent-label">CURATED FOR YOU</p>
            <h2>Find your edit.</h2>
          </div>
          <p className="muted">{collections.length} collections</p>
        </div>
        <CollectionCards items={collections} />
      </section>
    </main>
  );
}
