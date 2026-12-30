import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Listing } from "@/data/listings";

export function LandCard({ listing, compact = false }: { listing: Listing; compact?: boolean }) {
  return <article className={`land-card${compact ? " land-card-compact" : ""}`}>
    <Link className="land-visual" href={`/land/${listing.slug}`} aria-label={`View ${listing.title}`}>
      {listing.images[0] && <Image className="land-photo" src={listing.images[0]} alt="Illustrative Figma reference image, not a photograph of the Ayome land site" fill sizes="(max-width: 760px) 100vw, 800px" />}
      <div className="land-sun" /><div className="land-horizon" /><div className="land-field" /><div className="land-row row-one" /><div className="land-row row-two" />
      <span className="photo-placeholder">Figma reference image · not the land site</span><span className="status-tag">{listing.status}</span><span className="visual-arrow"><ArrowUpRight size={20} /></span>
    </Link>
    <div className="land-card-content"><div><p className="land-location"><MapPin size={14} />{listing.location}</p><h3><Link href={`/land/${listing.slug}`}>{listing.title}</Link></h3><p className="land-size">{listing.size}</p></div><Link className="text-link" href={`/land/${listing.slug}`}>View details <ArrowUpRight size={15} /></Link></div>
  </article>;
}
