import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, ClipboardCheck, HardHat, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { getListings } from "@/data/listings";
import { whatsappUrl } from "@/data/site";
import { LandCard } from "@/components/land-card";
import { SectionHeading } from "@/components/section-heading";

const steps = [
  { icon: MessageCircle, title: "Enquire", text: "Tell us which land or service you are interested in." },
  { icon: MapPin, title: "Inspect", text: "Arrange a visit and see the site for yourself." },
  { icon: ClipboardCheck, title: "Review documents", text: "Ask questions and have the available documents independently reviewed." },
  { icon: BadgeCheck, title: "Pay", text: "Proceed only after you are comfortable with the terms and checks." },
];

export default function Home() {
  const listings = getListings();
  return <>
    <section className="hero">
      <div className="hero-pattern" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy"><span className="eyebrow eyebrow-gold">A place to begin</span><h1>Room to grow.<br /><span>Grounded in trust.</span></h1><p>Explore land opportunities and building services with Ayome Homes & Properties Limited.</p><div className="hero-actions"><a href="#contact-form" className="button button-orange">Book a site visit <ArrowUpRight size={18} /></a><a href={whatsappUrl()} className="button button-light-outline" target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a></div><div className="hero-note"><span className="hero-note-line" />Land from a 5 acre plot</div></div>
        <div className="hero-plot-card"><span className="eyebrow eyebrow-gold">Available land</span><strong>Room for what’s next.</strong><p>Explore land from a 5 acre plot.</p><Link href="/land">View land <ArrowUpRight size={16} /></Link><span className="hero-plot-location"><MapPin size={14} />[PLOT LOCATION]</span></div>
        <a className="hero-scroll" href="#available-land"><span>Scroll to explore</span><ArrowDownRight size={16} /></a>
      </div>
    </section>

    <section className="section section-land" id="available-land"><div className="container"><div className="section-topline"><SectionHeading eyebrow="Available land" title="A good place to start." body="Land is available from a 5 acre plot. Ask us about the location, plot options, and next steps." /><Link className="text-link text-link-large" href="/land">Explore available land <ArrowUpRight size={17} /></Link></div><div className="land-grid">{listings.map((listing) => <LandCard key={listing.slug} listing={listing} />)}<div className="land-aside"><span className="eyebrow">Start with a conversation</span><h3>Get the details you need to make an informed decision.</h3><p>We can talk through what is known and arrange a site visit.</p><Link className="circle-link" href="/contact" aria-label="Contact Ayome"><ArrowUpRight size={19} /></Link></div></div><div className="land-caption"><span><span className="caption-dot" />Availability can change. Please confirm current status with Ayome.</span><span>01 / {String(listings.length).padStart(2, "0")}</span></div></div></section>

    <section className="section section-why"><div className="container why-layout"><div className="why-intro"><span className="eyebrow eyebrow-gold">Why Ayome</span><h2>A clear path to your next step.</h2><p>Buying land or planning a build takes careful thought. We make room for your questions and encourage a considered process.</p><Link className="button button-orange" href="/about">More about Ayome <ArrowRight size={17} /></Link></div><div className="why-points"><article><span className="why-icon"><ShieldCheck size={21} /></span><div><h3>Ask before you decide</h3><p>Get straightforward answers about what is available and what still needs confirmation.</p></div><span className="why-number">01</span></article><article><span className="why-icon"><MapPin size={21} /></span><div><h3>See the site</h3><p>Arrange an inspection so you can understand the location in person.</p></div><span className="why-number">02</span></article><article><span className="why-icon"><ClipboardCheck size={21} /></span><div><h3>Review at your pace</h3><p>Take time to check documents and terms with your own advisers before payment.</p></div><span className="why-number">03</span></article></div></div></section>

    <section className="section section-services"><div className="container services-layout"><div className="service-art"><Image className="service-photo" src="/building/building-new-concrete-houses.jpg" alt="Contemporary kitchen reference image from the Figma layout" fill sizes="(max-width: 760px) 100vw, 560px" /><div className="service-blueprint"><div className="blueprint-grid" /><div className="blueprint-plan"><div /><div /><div /><div /></div><span>BUILDING SERVICES</span><span className="blueprint-ring">A</span></div><div className="service-art-caption">Ideas take shape<br />one step at a time.</div><span className="service-image-credit">Figma reference image</span></div><div className="service-copy"><span className="eyebrow">Building services</span><h2>Plan and build with a team beside you.</h2><p>From early conversations through construction, Ayome offers building services shaped around your project. Share your plans and ask about the scope that suits you.</p><ul className="service-list"><li><HardHat size={18} />Planning and project discussion</li><li><ClipboardCheck size={18} />Building and construction support</li></ul><Link className="button button-dark" href="/building-services">Explore our services <ArrowUpRight size={17} /></Link></div></div></section>

    <section className="section section-steps"><div className="container"><div className="steps-heading"><SectionHeading eyebrow="How to buy" title="Four thoughtful steps." body="Take the time you need to understand the land and the process." /><span className="steps-mark">A<span>Y</span></span></div><div className="steps-grid">{steps.map(({ icon: Icon, title, text }, index) => <article className="step-card" key={title}><span className="step-index">0{index + 1}</span><span className="step-icon"><Icon size={20} /></span><h3>{title}</h3><p>{text}</p>{index < steps.length - 1 && <ArrowRight className="step-arrow" size={18} />}</article>)}</div><p className="steps-disclaimer"><ShieldCheck size={16} /> Document checks are your responsibility. Seek independent professional advice before purchase.</p></div></section>

    <section className="section section-cta"><div className="container"><div className="cta-panel"><div className="cta-orbit orbit-one" /><div className="cta-orbit orbit-two" /><div className="cta-content"><span className="eyebrow eyebrow-gold">Your next step starts here</span><h2>Have a question?<br /><span>Let’s talk it through.</span></h2><p>Tell us what you are looking for, and we’ll get back to you.</p><div className="cta-actions"><Link href="/contact" className="button button-orange">Get in touch <ArrowUpRight size={17} /></Link><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="button button-cta-outline"><MessageCircle size={17} /> Message on WhatsApp</a></div></div><div className="cta-side-note"><span>AYOME HOMES</span><span>Land · Building · Possibility</span></div></div></div></section>
  </>;
}
