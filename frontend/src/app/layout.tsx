import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Ayome Homes & Properties Limited | Land & Building Services", template: "%s | Ayome Homes" },
  description: "Explore land opportunities and building services with Ayome Homes & Properties Limited. Ask a question or book a site visit.",
  openGraph: { type: "website", siteName: site.name, title: "Ayome Homes & Properties Limited", description: "Land opportunities and building services in Nigeria." },
  icons: { icon: "/brand/ayome-hand-favicon-32.png", apple: "/brand/ayome-hand-favicon-180.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader /><main>{children}</main><SiteFooter /></body></html>;
}
