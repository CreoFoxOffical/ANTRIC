"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import {
  ArrowRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  collectionHref,
  products,
  rupees,
  searchProducts,
} from "@/lib/catalog";
import { useStore } from "./store";

const nav = [
  { label: "New arrivals", href: "/shop?new=true" },
  { label: "Men", href: collectionHref("Men") },
  { label: "Women", href: collectionHref("Women") },
  { label: "Collections", href: "/collections" },
  { label: "Sale", href: "/shop?sale=true" },
];

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { count, wishlist } = useStore();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const suggestions = query.trim()
    ? searchProducts(query).slice(0, 4)
    : products.filter((product) => product.isNew).slice(0, 3);

  function search(event: FormEvent) {
    event.preventDefault();
    runSearch(query);
  }
  function runSearch(term: string) {
    if (!term.trim()) return;
    setQuery(term);
    setSearchOpen(false);
    setMenuOpen(false);
    router.push(`/shop?q=${encodeURIComponent(term.trim())}`);
  }

  return (
    <>
      <div className="announcement">
        Meet the new everyday edit.{" "}
        <Link href="/shop?new=true">
          Explore the drop <ArrowRight size={13} />
        </Link>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button
            className="icon-button mobile-menu"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <Link
            className="wordmark"
            href="/"
            aria-label="ANTRIC home"
            onClick={() => setMenuOpen(false)}
          >
            ANTRIC<span className="brand-mark">.</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((item) => (
              <Link
                className={item.label === "Sale" ? "sale-link" : ""}
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="search-button"
              type="button"
              aria-label="Search products"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search size={20} strokeWidth={1.65} />
              <span>Search</span>
            </button>
            <Link
              className="icon-button profile-link"
              href="/account"
              aria-label="Profile"
            >
              <UserRound strokeWidth={1.6} />
            </Link>
            <Link
              className="icon-button"
              href="/wishlist"
              aria-label={`Wishlist${wishlist.length ? `, ${wishlist.length} ${wishlist.length === 1 ? "item" : "items"}` : ""}`}
            >
              <Heart strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="counter">{wishlist.length}</span>
              )}
            </Link>
            <Link
              className="icon-button bag-icon"
              href="/cart"
              aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <ShoppingBag strokeWidth={1.6} />
              <span className="counter">{count}</span>
            </Link>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {nav.map((item) => (
              <Link
                href={item.href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <ArrowRight size={17} />
              </Link>
            ))}
            <Link href="/account" onClick={() => setMenuOpen(false)}>
              My account
              <ArrowRight size={17} />
            </Link>
          </nav>
        )}
        {searchOpen && (
          <div
            className="search-panel"
            onKeyDown={(event) => {
              if (event.key === "Escape") setSearchOpen(false);
            }}
          >
            <form className="search-form" onSubmit={search}>
              <Search size={22} />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try ‘black jeans’ or ‘oversized tee’"
                aria-label="Search catalog"
              />
              <button type="submit" className="text-action">
                Search <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <X />
              </button>
            </form>
            <div className="search-suggestions">
              {!query.trim() && (
                <div className="search-trends">
                  <p className="small-label">TRENDING SEARCHES</p>
                  <div>
                    {[
                      "Oversized tee",
                      "Blue jeans",
                      "Denim under 1500",
                      "Jackets",
                    ].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => runSearch(term)}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <p className="small-label">
                {query.trim() ? "Matching products" : "Popular right now"}
              </p>
              {suggestions.length ? (
                suggestions.map((product) => (
                  <Link
                    href={`/products/${product.id}`}
                    key={product.id}
                    onClick={() => setSearchOpen(false)}
                  >
                    <span className="search-product">
                      <Image
                        src={product.image}
                        alt=""
                        width={47}
                        height={52}
                      />
                      <span>
                        <strong>{product.name}</strong>
                        <small>
                          {product.color} · {rupees(product.price)}
                        </small>
                      </span>
                    </span>
                    <ArrowRight size={15} />
                  </Link>
                ))
              ) : (
                <p className="muted">
                  No matching products. Try a color or category.
                </p>
              )}
              {query.trim() && suggestions.length > 0 && (
                <button
                  className="text-action search-all-results"
                  onClick={() => runSearch(query)}
                >
                  View all matching pieces <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        )}
        {pathname !== "/" && <div className="header-rule" />}
      </header>
    </>
  );
}
