"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ArrowUpRight } from "lucide-react";
import { rupees, type Product } from "@/lib/catalog";
import { useStore } from "./store";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist } = useStore();
  const saved = wishlist.includes(product.id);
  return (
    <article className="product-card">
      <div className="product-photo">
        <Link
          href={`/products/${product.id}`}
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.image}
            alt={`${product.color} ${product.category.toLowerCase()}`}
            fill
            sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw"
          />
        </Link>
        {product.isNew && <span className="product-tag">New</span>}
        <button
          className={`favorite-button ${saved ? "is-saved" : ""}`}
          type="button"
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart
            size={20}
            strokeWidth={1.6}
            fill={saved ? "currentColor" : "none"}
          />
        </button>
        <Link className="quick-link" href={`/products/${product.id}`}>
          View product <ArrowUpRight size={16} />
        </Link>
      </div>
      <Link className="product-name" href={`/products/${product.id}`}>
        {product.name}
      </Link>
      <p className="product-meta">
        {product.color} · {product.fit}
      </p>
      <div className="product-price">
        <span>{rupees(product.price)}</span>
        {product.originalPrice && <del>{rupees(product.originalPrice)}</del>}
      </div>
    </article>
  );
}
