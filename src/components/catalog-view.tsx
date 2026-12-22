"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ChevronDown, SlidersHorizontal, X } from "lucide-react";
import {
  audiences,
  categories,
  colors,
  fits,
  products,
  searchProducts,
  sizes,
} from "@/lib/catalog";
import { type Collection } from "@/lib/collections";
import { ProductCard } from "./product-card";

const groups = [
  { key: "category", label: "Category", values: categories },
  { key: "audience", label: "Shop for", values: audiences },
  { key: "color", label: "Color", values: colors },
  { key: "size", label: "Size", values: sizes },
  { key: "fit", label: "Fit", values: fits },
] as const;

type GroupKey = (typeof groups)[number]["key"];

const swatches = Object.fromEntries(
  products.map((product) => [product.color, product.swatch]),
);
const sorts = ["featured", "newest", "price-low", "price-high", "discount"];

export function CatalogView({ collection }: { collection?: Collection }) {
  const routeQuery = useSearchParams().toString();
  const [activeQuery, setActiveQuery] = useState(routeQuery);
  const params = new URLSearchParams(activeQuery);
  const [showFilters, setShowFilters] = useState(false);
  useEffect(() => {
    // A router transition may lag behind a newer checkbox interaction.
    // Only synchronize when its query reflects the actual location.
    if (new URLSearchParams(window.location.search).toString() === routeQuery)
      setActiveQuery(routeQuery);
  }, [routeQuery]);
  const query = params.get("q") ?? "";
  const selections = Object.fromEntries(
    groups.map((group) => [
      group.key,
      params.getAll(group.key).filter((value) => group.values.includes(value)),
    ]),
  ) as Record<GroupKey, string[]>;
  const onlySale = params.get("sale") === "true";
  const onlyNew = params.get("new") === "true";
  const max = params.get("max") ?? "";
  const requestedSort = params.get("sort") ?? "featured";
  const sort = sorts.includes(requestedSort) ? requestedSort : "featured";
  const base = useMemo(
    () =>
      searchProducts(
        query,
        collection
          ? products.filter((product) =>
              collection.productIds.includes(product.id),
            )
          : products,
      ),
    [query, collection],
  );

  const list = base.filter(
    (product) =>
      (!selections.category.length ||
        selections.category.includes(product.category)) &&
      (!selections.audience.length ||
        selections.audience.includes(product.audience) ||
        (product.audience === "Unisex" &&
          selections.audience.some(
            (item) => item === "Men" || item === "Women",
          ))) &&
      (!selections.color.length || selections.color.includes(product.color)) &&
      (!selections.size.length ||
        selections.size.some(
          (size) =>
            product.sizes.includes(size) &&
            !product.unavailable?.includes(size),
        )) &&
      (!selections.fit.length || selections.fit.includes(product.fit)) &&
      (!max || product.price <= Number(max)) &&
      (!onlySale || (product.originalPrice ?? 0) > product.price) &&
      (!onlyNew || product.isNew),
  );
  if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  if (sort === "newest")
    list.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
  if (sort === "discount")
    list.sort(
      (a, b) =>
        1 -
        b.price / (b.originalPrice ?? b.price) -
        (1 - a.price / (a.originalPrice ?? a.price)),
    );
  const count =
    Object.values(selections).reduce((sum, values) => sum + values.length, 0) +
    Number(onlySale) +
    Number(onlyNew) +
    Number(!!max);
  const title = query
    ? `Results for “${query}”`
    : (collection?.title ??
      (selections.category.length === 1
        ? selections.category[0]
        : selections.audience.length === 1
          ? selections.audience[0]
          : onlySale
            ? "The sale edit"
            : onlyNew
              ? "New arrivals"
              : "Shop all"));

  function changeParams(update: (query: URLSearchParams) => void) {
    const next = new URLSearchParams(window.location.search);
    update(next);
    const suffix = next.toString();
    setActiveQuery(suffix);
    window.history.replaceState(
      null,
      "",
      window.location.pathname + (suffix ? "?" + suffix : ""),
    );
  }

  function toggle(group: GroupKey, value: string) {
    changeParams((next) => {
      const current = next.getAll(group);
      next.delete(group);
      for (const item of current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value])
        next.append(group, item);
    });
  }
  function setParam(key: string, value: string) {
    changeParams((next) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
  }
  function reset() {
    changeParams((next) => {
      for (const key of [
        "category",
        "audience",
        "color",
        "size",
        "fit",
        "max",
        "sale",
        "new",
        "sort",
      ])
        next.delete(key);
    });
  }

  return (
    <main className="section-wrap catalog-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href={collection ? "/collections" : "/shop"}>
          {collection ? "Collections" : "Shop"}
        </Link>
        {(collection || query) && (
          <>
            <span>/</span>
            <span>{collection?.title ?? "Search results"}</span>
          </>
        )}
      </p>
      {collection ? (
        <div
          className="catalog-collection-banner"
          style={{ background: collection.tone }}
        >
          <div>
            <p className="small-label accent-label">THE ANTRIC EDIT</p>
            <h1>
              {title}
              <span className="brand-mark">.</span>
            </h1>
            <p>{collection.description}</p>
            <Link href="/collections" className="underlined-link">
              All collections <ArrowRight size={16} />
            </Link>
          </div>
          <div className="catalog-collection-image">
            <Image
              src={collection.image}
              alt={collection.title}
              fill
              sizes="(max-width: 780px) 100vw, 35vw"
              priority
            />
          </div>
        </div>
      ) : (
        <div className="catalog-head catalog-intro">
          <div>
            <h1>
              {title}
              <span className="brand-mark">.</span>
            </h1>
            {!query && (
              <p className="catalog-description">
                {onlyNew
                  ? "Fresh silhouettes and new pieces to add to your rotation."
                  : onlySale
                    ? "Your next favorite, for a little less."
                    : "Discover considered pieces for every kind of day."}
              </p>
            )}
          </div>
          <p aria-live="polite">
            {list.length} {list.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
      )}
      {!query && !collection && (
        <div
          className="catalog-quick-categories"
          aria-label="Browse categories"
        >
          <button
            className={!selections.category.length ? "active" : ""}
            onClick={() => setParam("category", "")}
          >
            All clothing
          </button>
          {categories.map((category) => (
            <button
              className={selections.category.includes(category) ? "active" : ""}
              key={category}
              onClick={() => toggle("category", category)}
              aria-pressed={selections.category.includes(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}
      <div className="catalog-toolbar">
        <button
          className="filter-toggle"
          aria-label="Filters"
          onClick={() => setShowFilters(!showFilters)}
          aria-expanded={showFilters}
        >
          <SlidersHorizontal size={18} /> Filters{count ? ` (${count})` : ""}
          {showFilters ? <X size={16} /> : <ChevronDown size={16} />}
        </button>
        {collection && (
          <p className="muted catalog-result-count" aria-live="polite">
            {list.length} {list.length === 1 ? "piece" : "pieces"}
          </p>
        )}
        <label className="sort-label">
          Sort by{" "}
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(event) =>
              setParam(
                "sort",
                event.target.value === "featured" ? "" : event.target.value,
              )
            }
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="discount">Biggest discount</option>
          </select>
        </label>
      </div>
      <div className="catalog-layout">
        <aside
          className={`filter-panel ${showFilters ? "filters-open" : ""}`}
          aria-label="Filter products"
        >
          <div className="filter-heading">
            <h2>Filters</h2>
            <button onClick={reset} className="text-action">
              Clear all
            </button>
          </div>
          {groups.map((group) => (
            <FilterGroup
              key={group.key}
              label={group.label}
              values={group.values}
              selected={selections[group.key]}
              onToggle={(value) => toggle(group.key, value)}
              color={group.key === "color"}
            />
          ))}
          <div className="filter-group">
            <h3>Price</h3>
            {["1000", "1500", "2000", "2500"].map((value) => (
              <label key={value}>
                <input
                  type="checkbox"
                  checked={max === value}
                  onChange={() => setParam("max", max === value ? "" : value)}
                />
                Under ₹{Number(value).toLocaleString("en-IN")}
              </label>
            ))}
          </div>
          <div className="filter-group">
            <h3>Collections</h3>
            <label>
              <input
                type="checkbox"
                checked={onlySale}
                onChange={() => setParam("sale", onlySale ? "" : "true")}
              />
              Sale
            </label>
            <label>
              <input
                type="checkbox"
                checked={onlyNew}
                onChange={() => setParam("new", onlyNew ? "" : "true")}
              />
              New arrivals
            </label>
          </div>
          <button
            className="button button-dark mobile-filter-apply"
            onClick={() => setShowFilters(false)}
          >
            Show {list.length} {list.length === 1 ? "piece" : "pieces"}{" "}
            <ArrowRight size={17} />
          </button>
        </aside>
        <div className="catalog-results">
          {count > 0 && (
            <div className="chips">
              {groups.flatMap((group) =>
                selections[group.key].map((value) => (
                  <button
                    className="filter-chip"
                    key={`${group.key}-${value}`}
                    onClick={() => toggle(group.key, value)}
                    aria-label={`Remove ${value} filter`}
                  >
                    {value}
                    <X size={14} />
                  </button>
                )),
              )}
              {max && (
                <button
                  className="filter-chip"
                  onClick={() => setParam("max", "")}
                >
                  Under ₹{max}
                  <X size={14} />
                </button>
              )}
              {onlySale && (
                <button
                  className="filter-chip"
                  onClick={() => setParam("sale", "")}
                >
                  Sale
                  <X size={14} />
                </button>
              )}
              {onlyNew && (
                <button
                  className="filter-chip"
                  onClick={() => setParam("new", "")}
                >
                  New arrivals
                  <X size={14} />
                </button>
              )}
            </div>
          )}
          {list.length ? (
            <div className="products-grid catalog-grid">
              {list.map((product) => (
                <ProductCard product={product} key={product.id} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No pieces found.</h2>
              <p>Try another search or remove some filters.</p>
              {count > 0 && (
                <button className="button button-outline" onClick={reset}>
                  Clear filters <X size={16} />
                </button>
              )}
              <Link className="button button-dark" href="/shop">
                Explore all pieces <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function FilterGroup({
  label,
  values,
  selected,
  onToggle,
  color,
}: {
  label: string;
  values: readonly string[];
  selected: string[];
  onToggle: (value: string) => void;
  color: boolean;
}) {
  return (
    <div className="filter-group">
      <h3>{label}</h3>
      {values.map((value) => (
        <label key={value}>
          <input
            type="checkbox"
            checked={selected.includes(value)}
            onChange={() => onToggle(value)}
          />
          {color && (
            <span
              className="filter-swatch"
              style={{ background: swatches[value] }}
              aria-hidden="true"
            />
          )}
          {value}
        </label>
      ))}
    </div>
  );
}
