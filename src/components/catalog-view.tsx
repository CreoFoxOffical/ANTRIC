"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, SlidersHorizontal, X } from "lucide-react";
import {
  audiences,
  categories,
  colors,
  products,
  searchProducts,
} from "@/lib/catalog";
import { ProductCard } from "./product-card";

type Filters = {
  q?: string;
  category?: string;
  audience?: string;
  sale?: string;
  new?: string;
};

export function CatalogView({ initial }: { initial: Filters }) {
  const [category, setCategory] = useState(initial.category ?? "");
  const [audience, setAudience] = useState(initial.audience ?? "");
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [sort, setSort] = useState("featured");
  const [max, setMax] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [onlySale, setOnlySale] = useState(initial.sale === "true");
  const [onlyNew, setOnlyNew] = useState(initial.new === "true");
  const list = useMemo(() => {
    let shown = searchProducts(initial.q ?? "");
    shown = shown.filter(
      (product) =>
        (!category || product.category === category) &&
        (!audience ||
          product.audience === audience ||
          (product.audience === "Unisex" && audience !== "Unisex")) &&
        (!color || product.color === color) &&
        (!size ||
          (product.sizes.includes(size) &&
            !product.unavailable?.includes(size))) &&
        (!max || product.price <= Number(max)) &&
        (!onlySale || !!product.originalPrice) &&
        (!onlyNew || product.isNew),
    );
    if (sort === "price-low") shown.sort((a, b) => a.price - b.price);
    if (sort === "price-high") shown.sort((a, b) => b.price - a.price);
    if (sort === "newest")
      shown.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    return shown;
  }, [
    initial.q,
    category,
    audience,
    color,
    size,
    max,
    onlySale,
    onlyNew,
    sort,
  ]);
  const title = initial.q
    ? `Results for “${initial.q}”`
    : initial.category ||
      initial.audience ||
      (initial.sale === "true"
        ? "The sale edit"
        : initial.new === "true"
          ? "New arrivals"
          : "Shop all");

  function reset() {
    setCategory("");
    setAudience("");
    setColor("");
    setSize("");
    setMax("");
    setOnlySale(false);
    setOnlyNew(false);
    setSort("featured");
  }

  return (
    <main className="section-wrap catalog-page">
      <p className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/shop">Shop</Link>
        {initial.q && (
          <>
            <span>/</span>
            <span>Search results</span>
          </>
        )}
      </p>
      <div className="catalog-head">
        <h1>
          {title}
          <span className="brand-mark">.</span>
        </h1>
        <p>
          {list.length} {list.length === 1 ? "piece" : "pieces"}
        </p>
      </div>
      <div className="catalog-toolbar">
        <button
          className="filter-toggle"
          onClick={() => setShowFilters(!showFilters)}
          aria-expanded={showFilters}
        >
          <SlidersHorizontal size={18} /> Filters
          {showFilters ? <X size={16} /> : <ChevronDown size={16} />}
        </button>
        <label className="sort-label">
          Sort by{" "}
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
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
          <FilterGroup
            label="Category"
            values={categories}
            value={category}
            onChange={setCategory}
          />
          <FilterGroup
            label="Shop for"
            values={audiences}
            value={audience}
            onChange={setAudience}
          />
          <FilterGroup
            label="Color"
            values={colors}
            value={color}
            onChange={setColor}
          />
          <FilterGroup
            label="Size"
            values={[
              "XS",
              "S",
              "M",
              "L",
              "XL",
              "26",
              "28",
              "30",
              "32",
              "34",
              "36",
            ]}
            value={size}
            onChange={setSize}
          />
          <FilterGroup
            label="Price"
            values={["1000", "1500", "2000"]}
            value={max}
            onChange={setMax}
            format={(value) =>
              `Under ₹${Number(value).toLocaleString("en-IN")}`
            }
          />
          <div className="filter-group">
            <h3>Collections</h3>
            <label>
              <input
                type="checkbox"
                checked={onlySale}
                onChange={(event) => setOnlySale(event.target.checked)}
              />{" "}
              Sale
            </label>
            <label>
              <input
                type="checkbox"
                checked={onlyNew}
                onChange={(event) => setOnlyNew(event.target.checked)}
              />{" "}
              New arrivals
            </label>
          </div>
        </aside>
        <div className="catalog-results">
          <div className="chips">
            {[
              [category, setCategory],
              [audience, setAudience],
              [color, setColor],
              [size, setSize],
              [max ? `Under ₹${max}` : "", setMax],
            ].map(
              ([value, setter], index) =>
                value && (
                  <button
                    className="filter-chip"
                    key={index}
                    onClick={() => (setter as (value: string) => void)("")}
                  >
                    {value as string}
                    <X size={14} />
                  </button>
                ),
            )}
            {onlySale && (
              <button
                className="filter-chip"
                onClick={() => setOnlySale(false)}
              >
                Sale
                <X size={14} />
              </button>
            )}
            {onlyNew && (
              <button className="filter-chip" onClick={() => setOnlyNew(false)}>
                New arrivals
                <X size={14} />
              </button>
            )}
          </div>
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
  value,
  onChange,
  format,
}: {
  label: string;
  values: string[];
  value: string;
  onChange: (value: string) => void;
  format?: (value: string) => string;
}) {
  return (
    <div className="filter-group">
      <h3>{label}</h3>
      {values.map((item) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={value === item}
            onChange={() => onChange(value === item ? "" : item)}
          />
          {format ? format(item) : item}
        </label>
      ))}
    </div>
  );
}
