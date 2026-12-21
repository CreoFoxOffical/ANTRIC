"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Heart, Ruler, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { type Product, products, rupees } from "@/lib/catalog";
import { ProductCard } from "./product-card";
import { useStore } from "./store";

export function ProductDetail({ product }: { product: Product }) {
  const [size, setSize] = useState("");
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [chart, setChart] = useState(false);
  const [zoom, setZoom] = useState(false);
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const saved = wishlist.includes(product.id);

  function add() {
    if (!size) {
      setError("Please choose your size.");
      return;
    }
    addToCart(product, size);
    setAdded(true);
    setError("");
  }

  return (
    <main className="section-wrap detail-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/shop">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </p>
      <div className="detail-grid">
        <button
          className="detail-image"
          aria-label="Enlarge product photograph"
          onClick={() => setZoom(true)}
        >
          <Image
            src={product.image}
            alt={`${product.name} in ${product.color}`}
            fill
            priority
            sizes="(max-width: 780px) 100vw, 55vw"
          />
        </button>
        <div className="detail-info">
          <p className="small-label accent-label">
            {product.category} / {product.audience}
          </p>
          <h1>{product.name}</h1>
          <p className="muted">
            {product.color} · {product.fit}
          </p>
          <div className="detail-price">
            <strong>{rupees(product.price)}</strong>
            {product.originalPrice && (
              <>
                <del>{rupees(product.originalPrice)}</del>
                <span>
                  {Math.round(
                    (1 - product.price / product.originalPrice) * 100,
                  )}
                  % off
                </span>
              </>
            )}
          </div>
          <p className="detail-description">{product.description}</p>
          <div className="variant-label">
            Color <span>{product.color}</span>
          </div>
          <span
            className="color-swatch"
            title={product.color}
            style={{ background: product.swatch }}
          />
          <div className="size-heading">
            <span>Choose size {size && <strong>{size}</strong>}</span>
            <button
              type="button"
              className="text-action"
              onClick={() => setChart(!chart)}
            >
              <Ruler size={16} /> Size guide
            </button>
          </div>
          {chart && (
            <div className="size-chart">
              <strong>Size guide</strong>
              <p>
                Choose your usual size for the intended{" "}
                {product.fit.toLowerCase()} fit. Numeric sizes refer to waist
                size in inches. Garment-specific measurements will be added with
                the final product catalog.
              </p>
            </div>
          )}
          <div className="sizes">
            {product.sizes.map((item) => (
              <button
                type="button"
                key={item}
                disabled={product.unavailable?.includes(item)}
                aria-pressed={size === item}
                className={size === item ? "selected" : ""}
                onClick={() => {
                  setSize(item);
                  setAdded(false);
                  setError("");
                }}
              >
                {item}
              </button>
            ))}
          </div>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <div className="detail-actions">
            <button className="button button-dark" onClick={add}>
              {added ? <Check size={20} /> : <ShoppingBag size={19} />}
              {added ? "Added to bag" : "Add to bag"}
            </button>
            <button
              className={`button button-outline ${saved ? "is-saved" : ""}`}
              aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={saved}
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart size={22} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
          {added && (
            <Link className="underlined-link" href="/cart">
              View your bag <ArrowRight size={16} />
            </Link>
          )}
          <div className="detail-accordion">
            <details open>
              <summary>Fabric & fit</summary>
              <p>
                {product.fabric}. {product.fit} fit. Follow the care label for
                cleaning and drying.
              </p>
            </details>
            <details>
              <summary>Delivery & returns</summary>
              <p>
                Delivery options and return policies will be confirmed before
                the store accepts orders.
              </p>
            </details>
          </div>
        </div>
      </div>
      <section className="related-section">
        <div className="section-heading">
          <h2>Wear it with.</h2>
          <Link href="/shop" className="underlined-link">
            Explore all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="products-grid">
          {products
            .filter((item) => item.id !== product.id)
            .slice(0, 4)
            .map((item) => (
              <ProductCard product={item} key={item.id} />
            ))}
        </div>
      </section>
      {zoom && (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Product photograph"
          onClick={() => setZoom(false)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setZoom(false);
          }}
        >
          <button
            autoFocus
            type="button"
            aria-label="Close photograph"
            className="icon-button"
            onClick={() => setZoom(false)}
          >
            <X />
          </button>
          <Image
            src={product.image}
            alt={product.name}
            width={900}
            height={1100}
          />
        </div>
      )}
    </main>
  );
}
