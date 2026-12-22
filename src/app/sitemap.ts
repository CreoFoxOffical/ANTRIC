import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
import { collections } from "@/lib/collections";
import { policies } from "@/lib/policies";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/shop",
    "/collections",
    "/about",
    "/help",
    ...products.map((product) => `/products/${product.id}`),
    ...collections.map((collection) => `/collections/${collection.slug}`),
    ...policies.map((policy) => `/policies/${policy.slug}`),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
