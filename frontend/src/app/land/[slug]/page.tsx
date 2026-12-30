import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, MapPin } from "lucide-react";
import { getListing, getListings } from "@/data/listings";
import { whatsappUrl } from "@/data/site";
import { PropertyGallery } from "@/components/property-gallery";

export function generateStaticParams() { return getListings().map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListing(slug);
  return listing ? { title: listing.title, description: listing.description } : {};
}

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();
  return <><section className="detail-top"><div className="container"><Link href="/land" className="back-link"><ArrowLeft size={16} /> All land</Link><div className="detail-heading"><div><span className="eyebrow">Land opportunity</span><h1>{listing.title}</h1><p className="detail-location"><MapPin size={17} />{listing.location}</p></div><span className="detail-status">{listing.status}</span></div><PropertyGallery images={listing.images} /></div></section><section className="section detail-body"><div className="container detail-columns"><div><span className="eyebrow">About this land</span><h2>Make your next move with the right information.</h2><p>{listing.description}</p><p>Contact Ayome to confirm current availability, exact plot sizes, location details, and the process for arranging an inspection.</p></div><aside className="detail-facts"><h2>Details to confirm</h2><dl><div><dt>Location</dt><dd>{listing.location}</dd></div><div><dt>Size</dt><dd>{listing.size}</dd></div><div><dt>Price</dt><dd>{listing.price ? `₦${listing.price.toLocaleString("en-NG")}` : "[PRICE TO BE CONFIRMED]"}</dd></div><div><dt>Title documents</dt><dd>{listing.titleDocuments.join(", ")}</dd></div><div><dt>Status</dt><dd><Check size={15} /> {listing.status}</dd></div></dl><p className="detail-caution">Documents have not been represented as verified. Please arrange independent review.</p><Link href="/contact" className="button button-orange">Book a site visit <ArrowUpRight size={17} /></Link><a className="form-whatsapp" href={whatsappUrl(`Hello Ayome, I am interested in ${listing.title}.`)} target="_blank" rel="noreferrer">Ask about this land on WhatsApp</a></aside></div></section></>;
}
