export type ListingStatus = "available" | "reserved" | "sold";

export type Listing = {
  slug: string;
  title: string;
  location: string;
  size: string;
  price?: number;
  titleDocuments: string[];
  status: ListingStatus;
  description: string;
  images: string[];
  videoUrl?: string;
};

const listings: Listing[] = [
  {
    slug: "five-acre-land",
    title: "Land from a 5 acre plot",
    location: "[PLOT LOCATION]",
    size: "Land from a 5 acre plot",
    titleDocuments: ["[TITLE DOCUMENTS TO BE CONFIRMED]"],
    status: "available",
    description:
      "Ayome Homes & Properties Limited is offering land from a 5 acre plot. Contact us to ask about plot sizes, location, and the documents available for review.",
    images: [
      "/images/figma-reference/garden-with-pergola.webp",
      "/images/figma-reference/backyard-wooden-deck.webp",
      "/images/figma-reference/exterior-villa.webp",
    ],
  },
];

export function getListings(): Listing[] {
  return listings;
}

export function getListing(slug: string): Listing | undefined {
  return listings.find((listing) => listing.slug === slug);
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}
