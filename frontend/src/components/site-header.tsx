import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, Phone } from "lucide-react";
import { whatsappUrl } from "@/data/site";

const links = [
  ["Land", "/land"],
  ["Building services", "/building-services"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav-row">
        <Link className="brand" href="/" aria-label="Ayome Homes home">
          <Image src="/brand/ayome-horizontal-for-light.png" alt="Ayome Homes & Properties Limited" width={260} height={72} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="nav-actions">
          <a className="button button-small button-outline" href="#contact-form"><Phone size={16} /> Book a site visit</a>
          <a className="button button-small button-orange" href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={16} /></a>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu"><Menu size={22} /></summary>
          <nav aria-label="Mobile navigation">
            {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            <a href="#contact-form">Book a site visit</a>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
