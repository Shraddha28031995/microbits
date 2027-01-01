import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import SocialLinks from "./SocialLinks";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-invitation">
          <div>
            <span className="footer-kicker">LET&apos;S CONNECT</span>
            <h2>Better connections start here.</h2>
          </div>
          <Link href="/contact" className="footer-contact-link">Start a conversation <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="brand brand-light"><span className="brand-mark">m<span>.</span></span><span className="brand-copy">microbits<small>SOLUTIONS</small></span></Link>
            <p className="footer-intro">Technology infrastructure that works as hard as your business does.</p>
            <SocialLinks className="footer-social-links" />
          </div>
          <div className="footer-nav"><strong>Explore</strong><Link href="/services">Networking services</Link><Link href="/about">About us</Link><Link href="/partners">Partners</Link><Link href="/contact">Contact</Link></div>
          <div className="footer-nav footer-contact"><strong>Get in touch</strong><a href="mailto:info@microbits.in"><Mail size={16} aria-hidden="true" /> info@microbits.in</a><a href="tel:+919824943242"><Phone size={16} aria-hidden="true" /> +91-9824943242</a><p><MapPin size={16} aria-hidden="true" /><span>TF-51, Earth Alpha, Vasna Bhayli Road,<br />Vadodara, Gujarat 391410</span></p></div>
          <div className="footer-social">
            <strong>Built for business</strong>
            <p>Practical technology. Dependable support. A partner for the long run.</p>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Microbits Solutions. All rights reserved.</span><span>Built for connected businesses.</span></div>
      </div> 
    </footer>
  );
}
