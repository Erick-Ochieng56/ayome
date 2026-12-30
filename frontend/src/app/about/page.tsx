import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Handshake, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "About Ayome", description: "Learn about Ayome Homes & Properties Limited." };

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-page-hero">
        <div className="container page-hero-inner">
          <div>
            <span className="eyebrow eyebrow-gold">About Ayome</span>
            <h1>Homes begin<br /><span>with a good foundation.</span></h1>
            <p>Ayome Homes & Properties Limited is a Nigerian real estate business offering land and building services.</p>
          </div>
          <div className="about-visual">
            <Image src="/brand/ayome-homes-icon.png" alt="Ayome Homes hand holding a house logo" width={696} height={579} priority />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container about-story">
          <div>
            <span className="eyebrow">Our approach</span>
            <h2>Clear information.<br />Thoughtful decisions.</h2>
          </div>
          <div>
            <p>We are starting with land from a 5 acre plot and building services. Our aim is to make it easier for people to ask questions, visit sites, and understand their options.</p>
            <p>We believe important property decisions deserve time and careful review. We encourage every buyer to inspect the site and seek independent advice on documents and terms.</p>
            <Link className="text-link" href="/land">Explore available land <ArrowUpRight size={17} /></Link>
          </div>
          <figure className="about-approach-image">
            <Image
              src="/building/about-construction-team.webp"
              alt="Construction workers reviewing building plans together"
              fill
              sizes="(max-width: 760px) 100vw, 400px"
            />
          </figure>
        </div>
      </section>
      <section className="section section-why about-values">
        <div className="container">
          <SectionHeading eyebrow="What guides us" title="A considered way forward." light />
          <div className="values-grid">
            <article><Compass size={23} /><h3>Clarity</h3><p>Understand what is known and what needs confirmation.</p></article>
            <article><Handshake size={23} /><h3>Conversation</h3><p>Make room for questions before decisions are made.</p></article>
            <article><ShieldCheck size={23} /><h3>Care</h3><p>Give inspections and independent reviews the time they deserve.</p></article>
          </div>
        </div>
      </section>
    </>
  );
}
