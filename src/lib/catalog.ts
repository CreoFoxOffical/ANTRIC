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
  gallery?: string[];
  variantGroup?: string;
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
    variantGroup: "oversized-tee",
    name: "The Essential Oversized Tee",
    category: "T-shirts",
    audience: "Unisex",
    color: "Ivory",
    swatch: "#e6ddca",
    fit: "Oversized",
    price: 799,
    originalPrice: 1099,
    image: "/images/tee.webp",
    gallery: ["/images/tee-detail.webp"],
    sizes: ["XS", "S", "M", "L", "XL"],
    unavailable: ["XS"],
    description:
      "A substantial, relaxed cotton tee with a dropped shoulder and effortless drape. Made for the everyday rotation.",
    fabric: "Heavyweight cotton jersey",
    isNew: true,
  },
  {
    id: "wide-leg-black-jeans",
    variantGroup: "studio-wide-denim",
    name: "Studio Wide Leg Jeans",
    category: "Jeans",
    audience: "Women",
    color: "Black",
    swatch: "#242424",
    fit: "Wide leg",
    price: 1699,
    originalPrice: 2199,
    image: "/images/jeans.webp",
    gallery: ["/images/jeans-detail.webp"],
    sizes: ["26", "28", "30", "32", "34"],
    unavailable: ["34"],
    description:
      "Easy, high-rise denim with a generous leg and a clean black wash. A versatile foundation for your wardrobe.",
    fabric: "Cotton denim",
    isNew: true,
  },
  {
    id: "utility-cargo",
    variantGroup: "utility-cargo",
    name: "Utility Cargo Trousers",
    category: "Cargo pants",
    audience: "Men",
    color: "Olive",
    swatch: "#666b4c",
    fit: "Relaxed",
    price: 1499,
    originalPrice: 1999,
    image: "/images/cargo.webp",
    gallery: ["/images/cargo-detail.webp"],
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
    gallery: ["/images/shirt-detail.webp"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A light, breathable button-down with a soft natural texture, designed to wear layered or on its own.",
    fabric: "Linen blend",
    isNew: true,
  },
  {
    id: "off-duty-hoodie",
    variantGroup: "off-duty-hoodie",
    name: "Off Duty Hoodie",
    category: "Hoodies",
    audience: "Unisex",
    color: "Charcoal",
    swatch: "#474643",
    fit: "Oversized",
    price: 1799,
    originalPrice: 2299,
    image: "/images/hoodie.webp",
    gallery: ["/images/hoodie-detail.webp"],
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
    gallery: ["/images/top-detail.webp"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "A cropped rib-knit top with a close shape and soft touch. An uncomplicated piece that goes with everything.",
    fabric: "Cotton rib blend",
  },
  {
    id: "slate-oversized-tee",
    variantGroup: "oversized-tee",
    name: "The Slate Oversized Tee",
    category: "T-shirts",
    audience: "Unisex",
    color: "Blue",
    swatch: "#697c86",
    fit: "Oversized",
    price: 899,
    originalPrice: 1199,
    image: "/images/slate-tee.webp",
    gallery: ["/images/slate-tee-detail.webp"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A heavyweight washed-blue cotton tee with dropped shoulders and an easy, roomy shape.",
    fabric: "Heavyweight cotton jersey",
    isNew: true,
  },
  {
    id: "ecru-straight-jeans",
    name: "The Ecru Straight Jeans",
    category: "Jeans",
    audience: "Women",
    color: "Ivory",
    swatch: "#e1d8c3",
    fit: "Straight",
    price: 1799,
    originalPrice: 2399,
    image: "/images/ecru-jeans.webp",
    gallery: ["/images/ecru-jeans-detail.webp"],
    sizes: ["26", "28", "30", "32", "34"],
    description:
      "A high-rise straight-leg cut in soft ecru denim, made for a lighter take on everyday dressing.",
    fabric: "Cotton denim",
    isNew: true,
  },
  {
    id: "relaxed-blue-denim",
    name: "Relaxed Blue Denim",
    category: "Jeans",
    audience: "Men",
    color: "Blue",
    swatch: "#7293ad",
    fit: "Relaxed",
    price: 1399,
    originalPrice: 1899,
    image: "/images/blue-jeans.webp",
    gallery: ["/images/blue-jeans-detail.webp"],
    sizes: ["28", "30", "32", "34", "36"],
    unavailable: ["36"],
    description:
      "A relaxed light-wash jean with an easy straight leg and broken-in cotton feel.",
    fabric: "Cotton denim",
    isNew: true,
  },
  {
    id: "merlot-long-sleeve",
    name: "Merlot Long Sleeve Top",
    category: "Tops",
    audience: "Women",
    color: "Burgundy",
    swatch: "#692e42",
    fit: "Fitted",
    price: 899,
    image: "/images/merlot-top.webp",
    gallery: ["/images/merlot-top-detail.webp"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "A fitted long-sleeve silhouette in rich merlot with a soft stretch-knit finish.",
    fabric: "Stretch cotton knit",
    isNew: true,
  },
  {
    id: "canvas-overshirt",
    name: "Canvas Layering Overshirt",
    category: "Shirts",
    audience: "Men",
    color: "Beige",
    swatch: "#b6a58b",
    fit: "Relaxed",
    price: 1499,
    originalPrice: 1899,
    image: "/images/beige-overshirt.webp",
    gallery: ["/images/beige-overshirt-detail.webp"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Soft cotton canvas in a relaxed overshirt cut. An effortless layer for in-between days.",
    fabric: "Cotton canvas",
    isNew: true,
  },
  {
    id: "studio-midi-dress",
    name: "The Studio Midi Dress",
    category: "Dresses",
    audience: "Women",
    color: "Black",
    swatch: "#242424",
    fit: "Tailored",
    price: 2299,
    image: "/images/black-dress.webp",
    gallery: ["/images/black-dress-detail.webp"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A clean sleeveless midi with a softly tailored shape, equally at home at work or after hours.",
    fabric: "Viscose blend",
    isNew: true,
  },
  {
    id: "charcoal-pleated-trousers",
    name: "Studio Pleated Trousers",
    category: "Trousers",
    audience: "Men",
    color: "Charcoal",
    swatch: "#484845",
    fit: "Tailored",
    price: 1899,
    originalPrice: 2499,
    image: "/images/charcoal-trousers.webp",
    gallery: ["/images/charcoal-trousers-detail.webp"],
    sizes: ["28", "30", "32", "34", "36"],
    description:
      "A modern pleated trouser with an easy waist, a relaxed leg and a refined woven finish.",
    fabric: "Cotton twill blend",
  },
  {
    id: "moss-utility-jacket",
    name: "Moss Utility Jacket",
    category: "Jackets",
    audience: "Women",
    color: "Olive",
    swatch: "#657052",
    fit: "Relaxed",
    price: 2199,
    originalPrice: 2799,
    image: "/images/moss-jacket.webp",
    gallery: ["/images/moss-jacket-detail.webp"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "An easy utility layer with practical pockets and a softly structured collar.",
    fabric: "Cotton twill",
    isNew: true,
  },
  {
    id: "cocoa-crewneck",
    name: "Cocoa Crewneck Sweatshirt",
    category: "Sweatshirts",
    audience: "Unisex",
    color: "Brown",
    swatch: "#644636",
    fit: "Oversized",
    price: 1499,
    originalPrice: 1899,
    image: "/images/cocoa-crewneck.webp",
    gallery: ["/images/cocoa-crewneck-detail.webp"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "A soft brushed sweatshirt in warm cocoa, with a dropped shoulder and classic rib finishes.",
    fabric: "Cotton fleece",
  },
  {
    id: "breeze-blue-shirt",
    name: "Breeze Cotton Shirt",
    category: "Shirts",
    audience: "Women",
    color: "Blue",
    swatch: "#a8bdc8",
    fit: "Relaxed",
    price: 1299,
    image: "/images/breeze-shirt.webp",
    gallery: ["/images/breeze-shirt-detail.webp"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A pale-blue cotton button-down with a relaxed drape and lightweight, breathable finish.",
    fabric: "Cotton poplin",
  },
  {
    id: "black-city-bomber",
    name: "The City Bomber",
    category: "Jackets",
    audience: "Men",
    color: "Black",
    swatch: "#272827",
    fit: "Relaxed",
    price: 2499,
    originalPrice: 3199,
    image: "/images/city-bomber.webp",
    gallery: ["/images/city-bomber-detail.webp"],
    sizes: ["S", "M", "L", "XL"],
    unavailable: ["XL"],
    description:
      "A modern zip-through bomber with a lightweight shell and a timeless off-duty silhouette.",
    fabric: "Nylon shell",
    isNew: true,
  },
  {
    id: "sand-wide-leg-trousers",
    name: "Sand Wide Leg Trousers",
    category: "Trousers",
    audience: "Women",
    color: "Beige",
    swatch: "#bdad91",
    fit: "Wide leg",
    price: 1699,
    originalPrice: 2199,
    image: "/images/sand-trousers.webp",
    gallery: ["/images/sand-trousers-detail.webp"],
    sizes: ["26", "28", "30", "32", "34"],
    description:
      "A softly tailored wide-leg trouser in warm sand, cut to sit high on the waist.",
    fabric: "Viscose twill blend",
  },
  {
    id: "studio-indigo-jeans",
    variantGroup: "studio-wide-denim",
    name: "Studio Wide Leg Jeans — Indigo",
    category: "Jeans",
    audience: "Women",
    color: "Indigo",
    swatch: "#30465e",
    fit: "Wide leg",
    price: 1699,
    originalPrice: 2199,
    image: "/images/indigo-jeans.webp",
    gallery: ["/images/indigo-jeans-detail.webp"],
    sizes: ["26", "28", "30", "32", "34"],
    description:
      "Our high-rise wide-leg denim in a deep indigo wash, with an effortless shape and clean finish.",
    fabric: "Cotton denim",
    isNew: true,
  },
  {
    id: "utility-cargo-sand",
    variantGroup: "utility-cargo",
    name: "Utility Cargo Trousers — Sand",
    category: "Cargo pants",
    audience: "Men",
    color: "Beige",
    swatch: "#bcac93",
    fit: "Relaxed",
    price: 1499,
    originalPrice: 1999,
    image: "/images/taupe-cargo.webp",
    gallery: ["/images/taupe-cargo-detail.webp"],
    sizes: ["28", "30", "32", "34", "36"],
    description:
      "Our utility cargo in a warm sandy taupe with practical pockets and a relaxed leg.",
    fabric: "Cotton twill",
    isNew: true,
  },
  {
    id: "off-duty-hoodie-oat",
    variantGroup: "off-duty-hoodie",
    name: "Off Duty Hoodie — Oatmeal",
    category: "Hoodies",
    audience: "Unisex",
    color: "Ivory",
    swatch: "#e2d8c2",
    fit: "Oversized",
    price: 1799,
    originalPrice: 2299,
    image: "/images/oat-hoodie.webp",
    gallery: ["/images/oat-hoodie-detail.webp"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Our easy oversized hoodie in oatmeal, with a generously cut hood, ribbed cuffs and soft brushed interior.",
    fabric: "Cotton fleece",
    isNew: true,
  },
];

export const categories = [
  "T-shirts",
  "Jeans",
  "Cargo pants",
  "Shirts",
  "Hoodies",
  "Tops",
  "Trousers",
  "Jackets",
  "Sweatshirts",
  "Dresses",
];
export const audiences = ["Men", "Women", "Unisex"];
export const colors = [
  "Ivory",
  "White",
  "Black",
  "Olive",
  "Charcoal",
  "Brown",
  "Blue",
  "Indigo",
  "Burgundy",
  "Beige",
];
export const fits = [...new Set(products.map((product) => product.fit))];
export const sizes = [...new Set(products.flatMap((product) => product.sizes))];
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
  trousers: "trousers",
  trouser: "trousers",
  jacket: "jackets",
  sweatshirt: "sweatshirts",
  dress: "dresses",
  ecru: "ivory",
  maroon: "burgundy",
  khaki: "beige",
};

export function searchProducts(query: string, collection = products) {
  const budget = query.match(
    /\b(?:under|below|less than|up to)\s*₹?\s*([\d,]+)/i,
  );
  const maxPrice = budget ? Number(budget[1].replace(/,/g, "")) : undefined;
  const terms = (budget ? query.replace(budget[0], "") : query)
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .split(/\s+/)
    .filter(Boolean);
  const normalized = terms.map((term) => synonyms[term] ?? term);
  const knownCategories = categories.map((category) => category.toLowerCase());
  const knownColors = colors.map((color) => color.toLowerCase());
  const results = collection.filter((product) => {
    if (maxPrice !== undefined && product.price > maxPrice) return false;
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
    return normalized.every((term) => {
      if (knownCategories.includes(term))
        return product.category.toLowerCase() === term;
      if (knownColors.includes(term))
        return product.color.toLowerCase() === term;
      if (term === "men" || term === "women")
        return (
          product.audience.toLowerCase() === term ||
          product.audience === "Unisex"
        );
      return searchable.includes(term);
    });
  });
  return results;
}

export function collectionHref(value: string) {
  if (audiences.includes(value))
    return `/shop?audience=${encodeURIComponent(value)}`;
  if (value === "Sale") return "/shop?sale=true";
  if (value === "New arrivals") return "/shop?new=true";
  return `/shop?category=${encodeURIComponent(value)}`;
}
