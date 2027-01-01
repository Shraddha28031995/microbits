import type { Metadata } from "next";
import "./globals.scss";
import "./site-enhancements.scss";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Microbits Solutions | IT Infrastructure, Networking & Security",
  description: "Reliable IT infrastructure, enterprise Wi-Fi, network security, AMC and ELV solutions designed around your business.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://microbits.in"),
  openGraph: { title: "Microbits Solutions", description: "IT infrastructure made simple.", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
