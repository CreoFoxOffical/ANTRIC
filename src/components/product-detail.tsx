"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Heart,
  Ruler,
  ShoppingBag,
  X,
  Truck,
  Star,
  Bell,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { type Product, products, rupees } from "@/lib/catalog";
import { ProductCard } from "./product-card";
import { useStore } from "./store";
import { collections } from "@/lib/collections";

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const [size, setSize] = useState("");
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [chart, setChart] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [pin, setPin] = useState("");
  const [delivery, setDelivery] = useState("");
  const [notify, setNotify] = useState(false);
  const { wishlist, toggleWishlist, addToCart, recordViewed, ready } =
    useStore();
  const saved = wishlist.includes(product.id);
  const collectionIds = new Set(
    collections
      .filter((collection) => collection.productIds.includes(product.id))
      .flatMap((collection) => collection.productIds),
  );
  const related = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const score = (item: Product) =>
        Number(collectionIds.has(item.id)) * 4 +
        Number(
          item.audience === product.audience || item.audience === "Unisex",
        ) *
          2 +
        Number(item.category !== product.category);
      return score(b) - score(a);
    })
    .slice(0, 4);
  useEffect(() => {
    if (ready) recordViewed(product.id);
  }, [product.id, ready, recordViewed]);

  function add() {
    if (!size) {
      setError("Please choose your size.");
      return;
    }
    addToCart(product, size);
    setAdded(true);
    setError("");
  }

  function buyNow() {
    if (!size) {
      setError("Please choose your size.");
      return;
    }
    addToCart(product, size);
    router.push("/checkout");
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
          <a href="#product-reviews" className="product-rating">
            <Star size={15} fill="currentColor" /> <strong>4.6</strong>
            <span>Sample customer reviews</span>
          </a>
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
              <strong>Size guide — sample measurements</strong>
              <p>
                Measurements in inches. Choose your usual size for the intended{" "}
                {product.fit.toLowerCase()} fit.
              </p>
              <div className="table-scroll">
                <table className="size-table">
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>
                        {/^\d/.test(product.sizes[0]) ? "Waist" : "Chest"}
                      </th>
                      <th>Fit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.sizes.map((item, index) => (
                      <tr key={item}>
                        <td>{item}</td>
                        <td>{/^\d/.test(item) ? item : 34 + index * 2}</td>
                        <td>{product.fit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
          {product.unavailable?.length ? (
            <button
              className="text-action"
              onClick={() => setNotify(!notify)}
              aria-pressed={notify}
            >
              <Bell size={16} />
              {notify
                ? "Sample restock alert saved"
                : "Notify me about sold-out sizes"}
            </button>
          ) : null}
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
          <button
            className="button button-outline buy-now-button"
            onClick={buyNow}
          >
            Buy now <ArrowRight size={18} />
          </button>
          {added && (
            <Link className="underlined-link" href="/cart">
              View your bag <ArrowRight size={16} />
            </Link>
          )}
          <div className="product-delivery">
            <div className="panel-heading">
              <h3>Delivery options</h3>
              <Truck size={21} />
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setDelivery(
                  /^\d{6}$/.test(pin)
                    ? "Demo estimate: delivery in 3–5 business days. Cash on delivery available."
                    : "Enter a valid 6-digit PIN code.",
                );
              }}
            >
              <input
                aria-label="Delivery PIN code"
                placeholder="Enter PIN code"
                value={pin}
                onChange={(event) =>
                  setPin(event.target.value.replace(/\D/g, "").slice(0, 6))
                }
                inputMode="numeric"
                maxLength={6}
              />
              <button type="submit" className="text-action">
                Check
              </button>
            </form>
            {delivery && <p role="status">{delivery}</p>}
            <p>
              <ShieldCheck size={16} /> Free standard delivery above ₹999 ·
              14-day demo returns
            </p>
          </div>
          <div className="product-offer">
            <strong>Extra 10% off with ANTRIC10</strong>
            <p>Sample offer on orders of ₹999 or more.</p>
          </div>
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
                Standard and express delivery options, with sample 14-day
                returns and size exchanges. Explore the demo checkout for
                details.
              </p>
            </details>
          </div>
        </div>
      </div>
      <section className="product-reviews" id="product-reviews">
        <div className="section-heading">
          <div>
            <p className="small-label accent-label">
              CUSTOMER FEEDBACK · SAMPLE
            </p>
            <h2>What shoppers say.</h2>
          </div>
          <div className="review-score">
            <strong>4.6</strong>
            <span>★★★★★</span>
          </div>
        </div>
        <div className="review-grid">
          {[
            {
              name: "Aarav S.",
              text: "Really comfortable fabric and a great everyday fit.",
              title: "Great quality",
            },
            {
              name: "Meera K.",
              text: "Loved the shape and feel. Easy to style with other pieces.",
              title: "A wardrobe staple",
            },
          ].map((review) => (
            <article className="demo-panel" key={review.name}>
              <div className="review-stars">★★★★★</div>
              <h3>{review.title}</h3>
              <p>{review.text}</p>
              <span className="muted">{review.name} · Sample review</span>
            </article>
          ))}
        </div>
      </section>
      <section className="related-section">
        <div className="section-heading">
          <h2>Wear it with.</h2>
          <Link href="/shop" className="underlined-link">
            Explore all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="products-grid">
          {related.map((item) => (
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
