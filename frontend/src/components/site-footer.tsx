import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaXTwitter } from "react-icons/fa6";
import { site, whatsappUrl } from "@/data/site";

const socials = [
  { name: "Instagram", key: "instagram" as const, Icon: FaInstagram },
  { name: "X", key: "x" as const, Icon: FaXTwitter },
  { name: "Facebook", key: "facebook" as const, Icon: FaFacebookF },
  { name: "LinkedIn", key: "linkedin" as const, Icon: FaLinkedinIn },
  { name: "TikTok", key: "tiktok" as const, Icon: FaTiktok },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <Link href="/" aria-label="Ayome Homes home"><Image src="/brand/ayome-horizontal-for-dark.png" alt="Ayome Homes & Properties Limited" width={250} height={70} /></Link>
          <p>Thoughtful land and building services, with clear conversations at every step.</p>
        </div>
        <div className="footer-column"><h2>Explore</h2><Link href="/land">Available land</Link><Link href="/building-services">Building services</Link><Link href="/about">About Ayome</Link><Link href="/contact">Contact</Link></div>
        <div className="footer-column"><h2>Get in touch</h2><a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a><span>{site.phone}</span><span>{site.email}</span><span>{site.address}</span></div>
        <div className="footer-column footer-social-column"><h2>Follow Ayome</h2><div className="footer-social-links">{socials.map(({ name, key, Icon }) => <a key={key} href={site.social[key]} aria-label={`${name} profile link placeholder`} title={`${name} profile link placeholder`}><Icon size={17} aria-hidden="true" /></a>)}</div><span>Profile links coming soon.</span></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Ayome Homes & Properties Limited</span><span>Details are shared for discussion and should be independently reviewed.</span></div>
    </footer>
  );
}
