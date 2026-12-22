"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ArrowUpRight, Plus, ShoppingBag, Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { rupees, type Product } from "@/lib/catalog";
import { useStore } from "./store";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist } = useStore();
  const [quickOpen, setQuickOpen] = useState(false);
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
        <button
          className="quick-link quick-add-trigger"
          type="button"
          aria-label={`Quick add ${product.name}`}
          onClick={() => setQuickOpen(true)}
        >
          <span>Quick add</span>
          <Plus size={17} />
        </button>
      </div>
      <Link className="product-name" href={`/products/${product.id}`}>
        {product.name}
      </Link>
      <p className="product-meta">
        <span
          className="card-swatch"
          style={{ background: product.swatch }}
          aria-hidden="true"
        />{" "}
        {product.color} · {product.fit}
      </p>
      <div className="product-price">
        <span>{rupees(product.price)}</span>
        {product.originalPrice && <del>{rupees(product.originalPrice)}</del>}
      </div>
      {quickOpen && (
        <QuickShop product={product} onClose={() => setQuickOpen(false)} />
      )}
    </article>
  );
}

function QuickShop({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { addToCart } = useStore();
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  function add() {
    if (!size) return;
    addToCart(product, size);
    setAdded(true);
  }

  return (
    <dialog
      ref={ref}
      aria-label={`Quick add ${product.name}`}
      className="quick-shop-dialog"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}
    >
      <div className="quick-shop-content">
        <button
          type="button"
          className="icon-button quick-shop-close"
          aria-label="Close quick add"
          onClick={() => ref.current?.close()}
        >
          <X size={22} />
        </button>
        <div className="quick-shop-image">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 88vw, 320px"
          />
        </div>
        <div className="quick-shop-info">
          <p className="small-label accent-label">QUICK ADD</p>
          <h2>{product.name}</h2>
          <p className="muted">
            {product.color} · {product.fit}
          </p>
          <div className="detail-price">
            <strong>{rupees(product.price)}</strong>
            {product.originalPrice && (
              <del>{rupees(product.originalPrice)}</del>
            )}
          </div>
          <p className="variant-label">Choose size</p>
          <div className="sizes quick-shop-sizes">
            {product.sizes.map((item) => (
              <button
                type="button"
                key={item}
                disabled={product.unavailable?.includes(item)}
                aria-pressed={size === item}
                onClick={() => {
                  setSize(item);
                  setAdded(false);
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <button
            className="button button-dark quick-shop-submit"
            disabled={!size || added}
            onClick={add}
          >
            {added ? <Check size={18} /> : <ShoppingBag size={18} />}
            {added ? "Added to bag" : "Add to bag"}
          </button>
          {added && (
            <Link
              className="underlined-link"
              href="/cart"
              onClick={() => ref.current?.close()}
            >
              View bag <ArrowUpRight size={16} />
            </Link>
          )}
          <Link
            className="underlined-link"
            href={`/products/${product.id}`}
            onClick={() => ref.current?.close()}
          >
            Full product details <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </dialog>
  );
}
