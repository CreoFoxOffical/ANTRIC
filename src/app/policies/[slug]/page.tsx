import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { policies } from "@/lib/policies";

export function generateStaticParams() {
  return policies.map((policy) => ({ slug: policy.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = policies.find((item) => item.slug === slug);
  return {
    title: policy?.title ?? "Store policies",
    description: policy?.description,
    alternates: { canonical: `/policies/${slug}` },
  };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = policies.find((item) => item.slug === slug);
  if (!policy) notFound();

  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/help">Customer care</Link>
        <span>/</span>
        <span>{policy.title}</span>
      </p>
      <div className="policy-layout">
        <aside className="policy-navigation">
          <h2>Store policies</h2>
          <nav aria-label="Store policies">
            {policies.map((item) => (
              <Link
                key={item.slug}
                href={`/policies/${item.slug}`}
                aria-current={item.slug === slug ? "page" : undefined}
              >
                {item.title}
                <ArrowUpRight size={14} />
              </Link>
            ))}
          </nav>
        </aside>
        <article className="policy-copy">
          <p className="small-label accent-label">ANTRIC CUSTOMER CARE</p>
          <h1>
            {policy.title}
            <span className="brand-mark">.</span>
          </h1>
          <p className="muted">{policy.description}</p>
          <p className="policy-notice">
            Portfolio preview · Sample policies for the ANTRIC concept.
          </p>
          {policy.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          <Link href="/help" className="button button-outline">
            Contact customer care <ArrowUpRight size={16} />
          </Link>
        </article>
      </div>
    </main>
  );
}
