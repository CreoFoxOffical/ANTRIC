export type Product = {
  id: string;
  name: string;
  category: string;
  audience: "Men" | "Women" | "Unisex";
  color: string;
  swatch: string;
  fit: string;
  price: number;
  originalPrice?: number;
  image: string;
  sizes: string[];
  unavailable?: string[];
  description: string;
  fabric: string;
  isNew?: boolean;
};

// Sample catalog for the first storefront review. Replace with approved SKUs and photos before launch.
export const products: Product[] = [
  {
    id: "essential-oversized-tee",
    name: "The Essential Oversized Tee",
    category: "T-shirts",
    audience: "Unisex",
    color: "Ivory",
    swatch: "#e6ddca",
    fit: "Oversized",
    price: 799,
    originalPrice: 1099,
    image: "/images/tee.webp",
    sizes: ["XS", "S", "M", "L", "XL"],
    unavailable: ["XS"],
    description:
      "A substantial, relaxed cotton tee with a dropped shoulder and effortless drape. Made for the everyday rotation.",
    fabric: "Heavyweight cotton jersey",
    isNew: true,
  },
  {
    id: "wide-leg-black-jeans",
    name: "Studio Wide Leg Jeans",
    category: "Jeans",
    audience: "Women",
    color: "Black",
    swatch: "#242424",
    fit: "Wide leg",
    price: 1699,
    originalPrice: 2199,
    image: "/images/jeans.webp",
    sizes: ["26", "28", "30", "32", "34"],
    unavailable: ["34"],
    description:
      "Easy, high-rise denim with a generous leg and a clean black wash. A versatile foundation for your wardrobe.",
    fabric: "Cotton denim",
    isNew: true,
  },
  {
    id: "utility-cargo",
    name: "Utility Cargo Trousers",
    category: "Cargo pants",
    audience: "Men",
    color: "Olive",
    swatch: "#666b4c",
    fit: "Relaxed",
    price: 1499,
    originalPrice: 1999,
    image: "/images/cargo.webp",
    sizes: ["28", "30", "32", "34", "36"],
    description:
      "Relaxed through the leg with functional pockets and a comfortable waist. A utilitarian silhouette in earthy olive.",
    fabric: "Cotton twill",
    isNew: true,
  },
  {
    id: "everyday-linen-shirt",
    name: "The Everyday Linen Shirt",
    category: "Shirts",
    audience: "Women",
    color: "White",
    swatch: "#f6f3ec",
    fit: "Relaxed",
    price: 1199,
    image: "/images/shirt.webp",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A light, breathable button-down with a soft natural texture, designed to wear layered or on its own.",
    fabric: "Linen blend",
    isNew: true,
  },
  {
    id: "off-duty-hoodie",
    name: "Off Duty Hoodie",
    category: "Hoodies",
    audience: "Unisex",
    color: "Charcoal",
    swatch: "#474643",
    fit: "Oversized",
    price: 1799,
    originalPrice: 2299,
    image: "/images/hoodie.webp",
    sizes: ["S", "M", "L", "XL"],
    description:
      "An easy oversized hoodie with a generously cut hood, ribbed cuffs and soft brushed interior.",
    fabric: "Cotton fleece",
  },
  {
    id: "ribbed-studio-top",
    name: "Ribbed Studio Top",
    category: "Tops",
    audience: "Women",
    color: "Brown",
    swatch: "#765444",
    fit: "Fitted",
    price: 699,
    originalPrice: 899,
    image: "/images/top.webp",
    sizes: ["XS", "S", "M", "L"],
    description:
      "A cropped rib-knit top with a close shape and soft touch. An uncomplicated piece that goes with everything.",
    fabric: "Cotton rib blend",
  },
];

export const categories = [
  "T-shirts",
  "Jeans",
  "Cargo pants",
  "Shirts",
  "Hoodies",
  "Tops",
];
export const audiences = ["Men", "Women", "Unisex"];
export const colors = ["Ivory", "White", "Black", "Olive", "Charcoal", "Brown"];
export const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const synonyms: Record<string, string> = {
  tee: "t-shirts",
  tees: "t-shirts",
  tshirt: "t-shirts",
  tshirts: "t-shirts",
  "t-shirt": "t-shirts",
  jean: "jeans",
  denim: "jeans",
  cargo: "cargo pants",
  cargos: "cargo pants",
  shirt: "shirts",
  hoodie: "hoodies",
  top: "tops",
  grey: "charcoal",
  gray: "charcoal",
  cream: "ivory",
  womens: "women",
  mens: "men",
};

export function searchProducts(query: string, collection = products) {
  const terms = query
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .split(/\s+/)
    .filter(Boolean);
  return collection.filter((product) => {
    const searchable = [
      product.name,
      product.category,
      product.audience,
      product.color,
      product.fit,
      product.fabric,
      product.description,
      product.audience === "Unisex" ? "men women" : "",
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => searchable.includes(synonyms[term] ?? term));
  });
}

export function collectionHref(value: string) {
  if (audiences.includes(value))
    return `/shop?audience=${encodeURIComponent(value)}`;
  if (value === "Sale") return "/shop?sale=true";
  if (value === "New arrivals") return "/shop?new=true";
  return `/shop?category=${encodeURIComponent(value)}`;
}
