"use client";

import { useRef } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { whatsappUrl } from "@/data/site";

const links = [
  ["Land", "/land"],
  ["Building services", "/building-services"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function MobileNavigation() {
  const drawer = useRef<HTMLDetailsElement>(null);
  const close = () => drawer.current?.removeAttribute("open");

  return (
    <details className="mobile-menu" ref={drawer}>
      <summary aria-label="Open navigation menu"><Menu size={22} /></summary>
      <nav aria-label="Mobile navigation">
        <div className="mobile-drawer-head">
          <span>Menu</span>
          <button type="button" onClick={close} aria-label="Close navigation menu"><X size={21} /></button>
        </div>
        {links.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
        <a href="#contact-form" onClick={close}>Book a site visit</a>
        <a href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={close}>WhatsApp</a>
      </nav>
    </details>
  );
}
