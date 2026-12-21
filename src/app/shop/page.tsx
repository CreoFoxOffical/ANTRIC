import { CatalogView } from "@/components/catalog-view";

type Params = {
  q?: string;
  category?: string;
  audience?: string;
  sale?: string;
  new?: string;
};
export const metadata = { title: "Shop" };

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const initial = await searchParams;
  const safe = Object.fromEntries(
    Object.entries(initial).filter(([, value]) => typeof value === "string"),
  ) as Params;
  return <CatalogView initial={safe} key={JSON.stringify(safe)} />;
}
