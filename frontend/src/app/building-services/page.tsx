import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ClipboardCheck, HardHat, Ruler, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { whatsappUrl } from "@/data/site";

export const metadata: Metadata = { title: "Building services", description: "Talk with Ayome Homes & Properties Limited about your building project." };
const services = [{ icon: Ruler, title: "Project planning", text: "Discuss your goals, site, and early project requirements with our team." }, { icon: ClipboardCheck, title: "Project coordination", text: "Talk through the work involved and how the stages may be organised." }, { icon: HardHat, title: "Building and construction", text: "Ask about building services for your project and the scope that may fit." }];

export default function BuildingServicesPage() {
  return <><section className="page-hero service-page-hero"><div className="container page-hero-inner"><div><span className="eyebrow eyebrow-gold">Make space for what’s next</span><h1>Build with<br /><span>a clear plan.</span></h1><p>Ayome Homes & Properties Limited also offers building services. Start with a conversation about your project.</p><div className="hero-actions"><Link href="/contact" className="button button-orange">Discuss your project <ArrowUpRight size={17} /></Link><a href={whatsappUrl("Hello Ayome, I would like to discuss building services.")} className="button button-light-outline" target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp us</a></div></div></div></section><section className="section"><div className="container"><SectionHeading eyebrow="How we can help" title="Building services" body="The right scope depends on your project. We can talk through your needs and share what is available." /><div className="service-cards">{services.map(({ icon: Icon, title, text }, i) => <article key={title}><span className="service-card-number">0{i + 1}</span><span className="service-card-icon"><Icon size={23} /></span><h3>{title}</h3><p>{text}</p><Link href="/contact" aria-label={`Enquire about ${title}`}><ArrowRight size={19} /></Link></article>)}</div><p className="service-scope-note">Specific project scope, timelines, costs, and credentials will be shared directly once confirmed. No project claims are made on this page.</p></div></section></>;
}
