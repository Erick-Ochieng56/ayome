import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getListings } from "@/data/listings";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/land", "/building-services", "/about", "/contact", ...getListings().map(({ slug }) => `/land/${slug}`)];
  return routes.map((route) => ({ url: new URL(route, site.url).toString(), changeFrequency: "monthly", priority: route === "" ? 1 : 0.7 }));
}
