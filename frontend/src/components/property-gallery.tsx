"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const imageDescriptions: Record<string, string> = {
  "/images/figma-reference/garden-with-pergola.webp": "Garden with pergola and swimming pool",
  "/images/figma-reference/backyard-wooden-deck.webp": "Backyard with a wooden deck and outdoor seating",
  "/images/figma-reference/exterior-villa.webp": "Modern villa exterior",
};

export function PropertyGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);
  if (!images.length) return <div className="detail-visual"><span className="art-placeholder-label">Reference imagery will be added here</span></div>;
  const image = images[active];
  const move = (step: number) => setActive((current) => (current + step + images.length) % images.length);
  return <div className="property-gallery">
    <Image className="gallery-photo" src={image} alt={`${imageDescriptions[image] ?? "Property reference image"}. Illustrative image only; not a photograph of the Ayome land site.`} fill priority sizes="(max-width: 760px) 100vw, 1240px" />
    <div className="gallery-shade" />
    <span className="gallery-label">Figma reference image · not the land site</span>
    <span className="gallery-count">{String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
    {images.length > 1 && <div className="gallery-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous reference image"><ArrowLeft size={18} /></button><button type="button" onClick={() => move(1)} aria-label="Next reference image"><ArrowRight size={18} /></button></div>}
  </div>;
}
