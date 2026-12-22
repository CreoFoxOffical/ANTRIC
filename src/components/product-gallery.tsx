"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useRef, useState } from "react";
import type { Product } from "@/lib/catalog";

export function ProductGallery({ product }: { product: Product }) {
  const images = [product.image, ...(product.gallery ?? [])];
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const move = (step: number) =>
    setIndex((previous) => (previous + step + images.length) % images.length);
  const description = `${product.name} in ${product.color}, view ${index + 1}`;

  return (
    <div className="product-gallery">
      <div className="gallery-stage">
        <button
          className="detail-image"
          aria-label="Enlarge product photograph"
          onClick={() => dialog.current?.showModal()}
        >
          <Image
            src={images[index]}
            alt={description}
            fill
            priority
            sizes="(max-width: 780px) 100vw, 55vw"
          />
          <span className="gallery-zoom">
            <ZoomIn size={20} />
          </span>
        </button>
        {images.length > 1 && (
          <div className="gallery-controls">
            <button
              className="icon-button"
              aria-label="Previous product photo"
              onClick={() => move(-1)}
            >
              <ChevronLeft size={20} />
            </button>
            <span aria-live="polite">
              {index + 1} / {images.length}
            </span>
            <button
              className="icon-button"
              aria-label="Next product photo"
              onClick={() => move(1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
      {images.length > 1 && (
        <div className="gallery-thumbnails">
          {images.map((image, photoIndex) => (
            <button
              key={image}
              aria-label={`View product photo ${photoIndex + 1}`}
              aria-pressed={index === photoIndex}
              onClick={() => setIndex(photoIndex)}
            >
              <Image src={image} alt="" fill sizes="85px" />
            </button>
          ))}
        </div>
      )}
      <dialog
        className="image-lightbox"
        ref={dialog}
        aria-label="Product photograph"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <button
          autoFocus
          type="button"
          aria-label="Close photograph"
          className="icon-button"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <Image
          src={images[index]}
          alt={description}
          width={900}
          height={1100}
        />
      </dialog>
    </div>
  );
}
