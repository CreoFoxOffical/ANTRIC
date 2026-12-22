import { notFound } from "next/navigation";
import { collections } from "@/lib/collections";
import { CatalogView } from "@/components/catalog-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  return {
    title: collection?.title ?? "Collection",
    description: collection?.description,
  };
}

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  await searchParams;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) notFound();
  return <CatalogView collection={collection} />;
}
