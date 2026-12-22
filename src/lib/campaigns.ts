export type Campaign = {
  id: string;
  name: string;
  kicker: string;
  headline: string;
  description: string;
  image: string;
  style: "hero-campaign" | "hero-denim" | "hero-hoodie";
  href: string;
  label: string;
  active: boolean;
  startsOn: string;
  endsOn: string;
};

export const initialCampaigns: Campaign[] = [
  {
    id: "everyday",
    name: "The new everyday edit",
    kicker: "THE NEW EVERYDAY EDIT",
    headline: "STYLE IN\nMOTION.",
    description:
      "Made to move with you. Discover fresh silhouettes, understated essentials and pieces worth wearing on repeat.",
    image: "/images/campaign.webp",
    style: "hero-campaign",
    href: "/shop?new=true",
    label: "Shop new arrivals",
    active: true,
    startsOn: "",
    endsOn: "",
  },
  {
    id: "denim",
    name: "The denim edit",
    kicker: "THE DENIM EDIT",
    headline: "GO YOUR\nOWN WAY.",
    description:
      "Easy fits, confident silhouettes and an everyday pair that feels like you.",
    image: "/images/home-denim-hero.webp",
    style: "hero-denim",
    href: "/shop?category=Jeans",
    label: "Shop denim",
    active: true,
    startsOn: "",
    endsOn: "",
  },
  {
    id: "off-duty",
    name: "Off-duty essentials",
    kicker: "OFF-DUTY ESSENTIALS",
    headline: "MAKE IT\nYOUR DAY.",
    description:
      "Comfort-led layers for slow mornings, late nights and everything in between.",
    image: "/images/home-hoodie-hero.webp",
    style: "hero-hoodie",
    href: "/shop?category=Hoodies",
    label: "Shop hoodies",
    active: true,
    startsOn: "",
    endsOn: "",
  },
];

export function campaignStatus(
  campaign: Campaign,
  today = new Date().toISOString().slice(0, 10),
) {
  if (!campaign.active) return "Paused";
  if (campaign.startsOn && campaign.startsOn > today) return "Scheduled";
  if (campaign.endsOn && campaign.endsOn < today) return "Ended";
  return "Active";
}
