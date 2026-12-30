import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { site, whatsappUrl } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Ayome Homes & Properties Limited or book a site visit." };

export default function ContactPage() {
  return <><section className="page-hero contact-page-hero"><div className="container page-hero-inner"><div><span className="eyebrow eyebrow-gold">Contact Ayome</span><h1>Let’s start<br /><span>with a conversation.</span></h1><p>Ask a question about land, building services, or arranging a site visit.</p></div></div></section><section className="section contact-section"><div className="container contact-layout"><aside className="contact-details"><span className="eyebrow">Get in touch</span><h2>We’re here to help you take the next step.</h2><p>Share a little about what you’re looking for and our team will follow up.</p><div className="contact-detail"><span><Phone size={17} /></span><div><small>Phone</small><p>{site.phone}</p></div></div><div className="contact-detail"><span><Mail size={17} /></span><div><small>Email</small><p>{site.email}</p></div></div><div className="contact-detail"><span><MapPin size={17} /></span><div><small>Address</small><p>{site.address}</p></div></div><a className="button button-dark" href={whatsappUrl()} target="_blank" rel="noreferrer">Message us on WhatsApp</a></aside><EnquiryForm /></div></section></>;
}
