export type Collection = {
  slug: string;
  title: string;
  description: string;
  image: string;
  tone: string;
  productIds: string[];
};

export const collections: Collection[] = [
  {
    slug: "streetwear",
    title: "Streetwear studio",
    description: "Oversized shapes, easy layers and city-ready silhouettes.",
    image: "/images/city-bomber.webp",
    tone: "#d8d4ca",
    productIds: [
      "essential-oversized-tee",
      "slate-oversized-tee",
      "utility-cargo",
      "off-duty-hoodie",
      "relaxed-blue-denim",
      "black-city-bomber",
      "moss-utility-jacket",
    ],
  },
  {
    slug: "denim",
    title: "Denim days",
    description:
      "Find your everyday pair, from a relaxed blue wash to clean ecru.",
    image: "/images/blue-jeans.webp",
    tone: "#dbe0dc",
    productIds: [
      "wide-leg-black-jeans",
      "ecru-straight-jeans",
      "relaxed-blue-denim",
    ],
  },
  {
    slug: "essentials",
    title: "Everyday essentials",
    description: "The well-made basics that keep your wardrobe in rotation.",
    image: "/images/tee.webp",
    tone: "#e9e5d5",
    productIds: [
      "essential-oversized-tee",
      "slate-oversized-tee",
      "ribbed-studio-top",
      "everyday-linen-shirt",
      "breeze-blue-shirt",
      "merlot-long-sleeve",
    ],
  },
  {
    slug: "tailoring",
    title: "Modern tailoring",
    description: "Soft structure and refined cuts, designed to move with you.",
    image: "/images/charcoal-trousers.webp",
    tone: "#dedbd1",
    productIds: [
      "charcoal-pleated-trousers",
      "sand-wide-leg-trousers",
      "studio-midi-dress",
      "breeze-blue-shirt",
      "canvas-overshirt",
    ],
  },
  {
    slug: "weekend",
    title: "Weekend layers",
    description: "Comfortable textures for mornings without an agenda.",
    image: "/images/cocoa-crewneck.webp",
    tone: "#e4dacf",
    productIds: [
      "off-duty-hoodie",
      "cocoa-crewneck",
      "canvas-overshirt",
      "moss-utility-jacket",
      "black-city-bomber",
    ],
  },
];
