import { CatalogView } from "@/components/catalog-view";

export const metadata = { title: "Shop", alternates: { canonical: "/shop" } };

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await searchParams;
  return <CatalogView />;
}
