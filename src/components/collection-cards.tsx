import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Collection } from "@/lib/collections";

export function CollectionCards({ items }: { items: Collection[] }) {
  return (
    <div className="collection-cards">
      {items.map((collection) => (
        <Link
          className="collection-card"
          href={`/collections/${collection.slug}`}
          key={collection.slug}
          style={{ backgroundColor: collection.tone }}
        >
          <div className="collection-card-image">
            <Image
              src={collection.image}
              alt={collection.title}
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 32vw"
            />
            <span className="collection-card-arrow">
              <ArrowUpRight size={22} />
            </span>
          </div>
          <div className="collection-card-copy">
            <h3>{collection.title}</h3>
            <p>{collection.description}</p>
            <span>
              {collection.productIds.length} pieces <ArrowUpRight size={16} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
