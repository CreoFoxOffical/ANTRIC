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
import { Fragment, useEffect, useState } from "react";
import { collectionHref, products } from "@/lib/catalog";
import { ProductCard } from "./product-card";
import { useStore } from "./store";
import { collections } from "@/lib/collections";
import { CollectionCards } from "./collection-cards";
import { campaignStatus, initialCampaigns } from "@/lib/campaigns";
import { useDemo } from "./demo-provider";

const edits = [
  {
    name: "The essentials",
    description: "T-shirts",
    image: "/images/home-essentials.webp",
    href: collectionHref("T-shirts"),
  },
  {
    name: "Denim days",
    description: "Jeans",
    image: "/images/home-denim-edit.webp",
    href: collectionHref("Jeans"),
  },
  {
    name: "Utility mode",
    description: "Cargo pants",
    image: "/images/home-utility.webp",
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
  const { campaigns } = useDemo();
  const published = campaigns.filter(
    (campaign) => campaignStatus(campaign) === "Active",
  );
  const slides = published.length ? published : [initialCampaigns[0]];
  const recentProducts = recentlyViewed
    .slice(0, 4)
    .flatMap((id) => products.filter((product) => product.id === id));
  const recentIds = new Set(recentProducts.map((product) => product.id));
  const featuredProducts = products
    .filter((product) => product.isNew && !recentIds.has(product.id))
    .slice(0, 8);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const activeIndex = active % slides.length;
  const slide = slides[activeIndex];
  useEffect(() => {
    if (
      slides.length < 2 ||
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
  }, [paused, hovered, slides.length]);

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
            priority={activeIndex === 0}
            sizes="100vw"
          />
        </Link>
        <div className="hero-copy" key={active}>
          <p className="hero-kicker">
            <span />
            {slide.kicker}
          </p>
          <h1>
            {slide.headline.split("\n").map((line, index) => (
              <Fragment key={index}>
                {index > 0 && <br />}
                {line.endsWith(".") ? (
                  <>
                    {line.slice(0, -1)}
                    <span>.</span>
                  </>
                ) : (
                  line
                )}
              </Fragment>
            ))}
          </h1>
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
                className={index === activeIndex ? "active" : ""}
                aria-label={`Show collection ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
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
              setActive((activeIndex + slides.length - 1) % slides.length)
            }
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next collection"
            onClick={() => setActive((activeIndex + 1) % slides.length)}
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
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <section className="editorial section-wrap">
        <div className="editorial-photo">
          <Image
            src="/images/home-editorial.webp"
            alt="ANTRIC neutral layers, styled for everyday wear"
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
      {recentProducts.length > 0 && (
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
            {recentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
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
