import type { Metadata } from "next";
import Image from "next/image";
import { getListings } from "@/data/listings";
import { LandCard } from "@/components/land-card";
import { SectionHeading } from "@/components/section-heading";
import { ArrowDown } from "lucide-react";

export const metadata: Metadata = { title: "Available land", description: "Explore land currently offered by Ayome Homes & Properties Limited." };

export default function LandPage() {
  const listings = getListings();
  return <><section className="page-hero"><div className="container page-hero-inner"><div><span className="eyebrow eyebrow-gold">Land with possibility</span><h1>Find your<br /><span>place to begin.</span></h1><p>Explore the land currently offered by Ayome Homes & Properties Limited.</p></div><a className="page-hero-scroll" href="#listings"><ArrowDown size={17} /> Explore land</a><div className="page-hero-art"><Image className="hero-photo" src="/images/figma-reference/backyard-wooden-deck.webp" alt="Backyard and wooden deck reference photo from the Figma layout; not the Ayome land site" fill sizes="(max-width: 760px) 100vw, 560px" /><span className="art-placeholder-label">Figma reference image · not the land site</span></div></div></section><section className="section" id="listings"><div className="container"><SectionHeading eyebrow="Current opportunities" title="Available land" body="Availability and details can change. Contact us to confirm the latest information." /><div className="land-grid land-index-grid">{listings.map((listing) => <LandCard key={listing.slug} listing={listing} />)}<div className="land-aside"><span className="eyebrow">Need more information?</span><h3>Ask us about the details that matter to you.</h3><p>Location, plot options, documents available for review, and arranging a visit.</p><a href="/contact" className="text-link">Talk with our team <ArrowDown size={15} /></a></div></div></div></section></>;
}
