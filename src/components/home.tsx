"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  PackageCheck,
  Repeat2,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { collectionHref, products } from "@/lib/catalog";
import { ProductCard } from "./product-card";
import { useStore } from "./store";
import { collections } from "@/lib/collections";
import { CollectionCards } from "./collection-cards";

const slides = [
  {
    image: "/images/campaign.webp",
    style: "hero-campaign",
    kicker: "THE NEW EVERYDAY EDIT",
    title: (
      <>
        STYLE IN
        <br />
        MOTION<span>.</span>
      </>
    ),
    description:
      "Made to move with you. Discover fresh silhouettes, understated essentials and pieces worth wearing on repeat.",
    href: "/shop?new=true",
    label: "Shop new arrivals",
  },
  {
    image: "/images/jeans.webp",
    style: "hero-denim",
    kicker: "THE DENIM EDIT",
    title: (
      <>
        GO YOUR
        <br />
        OWN WAY<span>.</span>
      </>
    ),
    description:
      "Easy fits, confident silhouettes and an everyday pair that feels like you.",
    href: "/shop?category=Jeans",
    label: "Shop denim",
  },
  {
    image: "/images/hoodie.webp",
    style: "hero-hoodie",
    kicker: "OFF-DUTY ESSENTIALS",
    title: (
      <>
        MAKE IT
        <br />
        YOUR DAY<span>.</span>
      </>
    ),
    description:
      "Comfort-led layers for slow mornings, late nights and everything in between.",
    href: "/shop?category=Hoodies",
    label: "Shop hoodies",
  },
];

const edits = [
  {
    name: "The essentials",
    description: "T-shirts",
    image: "/images/tee.webp",
    href: collectionHref("T-shirts"),
  },
  {
    name: "Denim days",
    description: "Jeans",
    image: "/images/jeans.webp",
    href: collectionHref("Jeans"),
  },
  {
    name: "Utility mode",
    description: "Cargo pants",
    image: "/images/cargo.webp",
    href: collectionHref("Cargo pants"),
  },
];

function categoryDiscount(category: string) {
  return Math.max(
    0,
    ...products
      .filter(
        (product) => product.category === category && product.originalPrice,
      )
      .map((product) =>
        Math.round((1 - product.price / product.originalPrice!) * 100),
      ),
  );
}

export function Home() {
  const { recentlyViewed } = useStore();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const slide = slides[active];
  useEffect(() => {
    if (
      paused ||
      hovered ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setInterval(
      () => setActive((index) => (index + 1) % slides.length),
      8000,
    );
    return () => window.clearInterval(timer);
  }, [paused, hovered]);

  return (
    <main>
      <section
        className={`hero ${slide.style}`}
        aria-label="Featured collections"
        aria-roledescription="carousel"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setHovered(false);
        }}
      >
        <Link href={slide.href} className="hero-image" aria-label={slide.label}>
          <Image
            key={slide.image}
            src={slide.image}
            alt="ANTRIC fashion collection"
            fill
            priority={active === 0}
            sizes="100vw"
          />
        </Link>
        <div className="hero-copy" key={active}>
          <p className="hero-kicker">
            <span />
            {slide.kicker}
          </p>
          <h1>{slide.title}</h1>
          <p className="hero-description">{slide.description}</p>
          <Link className="button button-dark" href={slide.href}>
            {slide.label}
            <ArrowUpRight size={20} />
          </Link>
        </div>
        <div className="hero-controls">
          <div className="slide-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={index === active ? "active" : ""}
                aria-label={`Show collection ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
          <button
            type="button"
            className="pause-button"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? "Play" : "Pause"}
          </button>
        </div>
        <div className="slide-arrows">
          <button
            type="button"
            aria-label="Previous collection"
            onClick={() =>
              setActive((active + slides.length - 1) % slides.length)
            }
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next collection"
            onClick={() => setActive((active + 1) % slides.length)}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="hero-scroll">
          <ArrowDown size={16} />
          <span>Explore below</span>
        </div>
      </section>
      <section className="section-wrap category-section">
        <div className="section-heading">
          <div>
            <p className="small-label accent-label">THE WEEKLY EDIT</p>
            <h2>Find your fit.</h2>
          </div>
          <Link className="underlined-link" href="/shop">
            Shop all collections <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="edit-grid">
          {edits.map((edit) => (
            <Link href={edit.href} key={edit.name} className="edit-card">
              <div className="edit-photo">
                <Image
                  src={edit.image}
                  alt={edit.description}
                  fill
                  sizes="(max-width: 640px) 90vw, 33vw"
                />
                {categoryDiscount(edit.description) > 0 && (
                  <span className="offer-tag">
                    Up to {categoryDiscount(edit.description)}% off
                  </span>
                )}
                <div className="edit-arrow">
                  <ArrowUpRight />
                </div>
              </div>
              <div className="edit-title">
                <h3>{edit.name}</h3>
                <span>{edit.description}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section-wrap new-section">
        <div className="section-heading">
          <div>
            <p className="small-label accent-label">JUST LANDED</p>
            <h2>Fresh in rotation.</h2>
          </div>
          <Link className="underlined-link" href="/shop?new=true">
            View new arrivals <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="products-grid">
          {products
            .filter((product) => product.isNew)
            .slice(0, 8)
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </section>
      <section className="editorial section-wrap">
        <div className="editorial-photo">
          <Image
            src="/images/hoodie.webp"
            alt="Charcoal hoodie, off-duty collection"
            fill
            sizes="(max-width: 700px) 100vw, 52vw"
          />
        </div>
        <div className="editorial-copy">
          <p className="small-label">THE ART OF EVERYDAY</p>
          <h2>
            Less, but
            <br />
            better.
          </h2>
          <p>
            Closet mainstays. Clean lines. Easy layers. The pieces you'll keep
            coming back to.
          </p>
          <Link className="button button-dark" href="/shop">
            Explore the collection <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="section-wrap home-collections">
        <div className="section-heading">
          <div>
            <p className="small-label accent-label">CURATED COLLECTIONS</p>
            <h2>Dress for your day.</h2>
          </div>
          <Link className="underlined-link" href="/collections">
            Explore all edits <ArrowUpRight size={17} />
          </Link>
        </div>
        <CollectionCards
          items={collections.filter((collection) =>
            ["streetwear", "tailoring", "weekend"].includes(collection.slug),
          )}
        />
      </section>
      {recentlyViewed.length > 0 && (
        <section className="section-wrap new-section">
          <div className="section-heading">
            <div>
              <p className="small-label accent-label">
                PICK UP WHERE YOU LEFT OFF
              </p>
              <h2>Recently viewed.</h2>
            </div>
            <Link className="underlined-link" href="/shop">
              Continue exploring <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="products-grid">
            {recentlyViewed.slice(0, 4).map((id) => {
              const product = products.find((item) => item.id === id);
              return product ? (
                <ProductCard key={id} product={product} />
              ) : null;
            })}
          </div>
        </section>
      )}
      <div className="benefits section-wrap">
        <div>
          <PackageCheck />
          <span>Considered essentials</span>
        </div>
        <div>
          <Repeat2 />
          <span>Made for repeat wear</span>
        </div>
        <div>
          <ShieldCheck />
          <span>Shop with confidence</span>
        </div>
      </div>
    </main>
  );
}
