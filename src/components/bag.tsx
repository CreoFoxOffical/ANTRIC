"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { products, rupees } from "@/lib/catalog";
import { ProductCard } from "./product-card";
import { useStore } from "./store";

export function Wishlist() {
  const { wishlist, ready } = useStore();
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Wishlist</span>
      </p>
      <div className="catalog-head">
        <h1>
          Your wishlist<span className="brand-mark">.</span>
        </h1>
        <p>
          {wishlist.length} saved {wishlist.length === 1 ? "piece" : "pieces"}
        </p>
      </div>
      {!ready ? (
        <p>Loading your wishlist…</p>
      ) : wishlist.length ? (
        <div className="products-grid">
          {products
            .filter((product) => wishlist.includes(product.id))
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>
      ) : (
        <Empty
          icon="heart"
          title="Save your favorites."
          description="Pieces you love will be here when you're ready."
        />
      )}
    </main>
  );
}

export function Bag() {
  const { cart, ready, count, total, updateQuantity } = useStore();
  return (
    <main className="section-wrap simple-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Shopping bag</span>
      </p>
      <div className="catalog-head">
        <h1>
          Your bag<span className="brand-mark">.</span>
        </h1>
        <p>
          {count} {count === 1 ? "item" : "items"}
        </p>
      </div>
      {!ready ? (
        <p>Loading your bag…</p>
      ) : !cart.length ? (
        <Empty
          icon="bag"
          title="Your bag is empty."
          description="Discover your next everyday favorite."
        />
      ) : (
        <div className="bag-layout">
          <div className="bag-items">
            {cart.map((line) => {
              const product = products.find(
                (item) => item.id === line.productId,
              );
              if (!product) return null;
              return (
                <article
                  className="bag-item"
                  key={`${line.productId}-${line.size}`}
                >
                  <Link className="bag-photo" href={`/products/${product.id}`}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="120px"
                    />
                  </Link>
                  <div className="bag-info">
                    <Link
                      href={`/products/${product.id}`}
                      className="product-name"
                    >
                      {product.name}
                    </Link>
                    <p className="muted">
                      {product.color} · Size {line.size}
                    </p>
                    <div className="quantity">
                      <button
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() =>
                          updateQuantity(
                            line.productId,
                            line.size,
                            line.quantity - 1,
                          )
                        }
                      >
                        <Minus size={15} />
                      </button>
                      <span>{line.quantity}</span>
                      <button
                        aria-label={`Increase quantity of ${product.name}`}
                        disabled={line.quantity >= 10}
                        onClick={() =>
                          updateQuantity(
                            line.productId,
                            line.size,
                            line.quantity + 1,
                          )
                        }
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>
                  <div className="bag-price">
                    <strong>{rupees(product.price * line.quantity)}</strong>
                    <button
                      className="icon-button"
                      aria-label={`Remove ${product.name}`}
                      onClick={() =>
                        updateQuantity(line.productId, line.size, 0)
                      }
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <aside className="order-summary">
            <h2>Order summary</h2>
            <div>
              <span>Subtotal</span>
              <strong>{rupees(total)}</strong>
            </div>
            <div>
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="summary-total">
              <span>Estimated total</span>
              <strong>{rupees(total)}</strong>
            </div>
            <Link href="/checkout" className="button button-dark">
              Continue to checkout <ArrowRight size={18} />
            </Link>
            <Link href="/shop" className="underlined-link">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

function Empty({
  icon,
  title,
  description,
}: {
  icon: "heart" | "bag";
  title: string;
  description: string;
}) {
  return (
    <div className="empty-state">
      {icon === "heart" ? (
        <Heart size={40} strokeWidth={1.3} />
      ) : (
        <ShoppingBag size={40} strokeWidth={1.3} />
      )}
      <h2>{title}</h2>
      <p>{description}</p>
      <Link className="button button-dark" href="/shop">
        Explore the collection <ArrowRight size={18} />
      </Link>
    </div>
  );
}
