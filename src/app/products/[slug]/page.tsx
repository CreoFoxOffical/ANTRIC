import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { products } from "@/lib/catalog";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  return {
    title: product?.name ?? "Product",
    description: product?.description,
    ...(product && {
      alternates: { canonical: `/products/${product.id}` },
      openGraph: {
        title: product.name,
        description: product.description,
        images: [product.image],
      },
    }),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  if (!product) notFound();
  return <ProductDetail key={product.id} product={product} />;
}
