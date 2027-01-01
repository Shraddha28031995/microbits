import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Cable, CheckCircle2, Headset, Laptop, Network, Wifi } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Networking Services | Microbits Solutions",
  description: "Business Wi-Fi setup, internet circuit sourcing and coordinated device support for your company.",
};

const services = [
  {
    icon: Wifi,
    title: "Business Wi-Fi setup",
    text: "Get reliable wireless coverage across your office, shop floor or campus. We plan access point placement, configure the network and test coverage for the way your teams work.",
  },
  {
    icon: Cable,
    title: "Internet circuits & connectivity",
    text: "We help assess and source suitable business connectivity, including leased lines, broadband and backup links, and coordinate the circuit with your network requirements.",
  },
  {
    icon: Laptop,
    title: "Company device support",
    text: "Keep employee devices connected and ready to work with setup, troubleshooting and ongoing support for laptops, desktops, printers and other workplace equipment.",
  },
  {
    icon: Network,
    title: "Network design & installation",
    text: "Connect wired and wireless infrastructure with practical network planning, structured cabling, switching and configuration built around your site.",
  },
  {
    icon: Headset,
    title: "Ongoing IT support",
    text: "Get a dependable support partner for network issues, routine maintenance and day-to-day technology needs across your company.",
  },
];

const benefits = [
  "One coordinated view of connectivity, Wi-Fi and workplace devices",
  "Site-aware planning for coverage, capacity and future growth",
  "Professional setup, testing and handover",
  "Responsive support for your team after installation",
];

export default function NetworkingPage() {
  return (
    <main>
      <section className="page-hero services-hero">
        <div className="container">
          <div className="eyebrow light"><span className="eyebrow-dot"></span> NETWORKING SERVICES</div>
          <h1>Keep your people<br />and devices <em>connected.</em></h1>
          <p>From business Wi-Fi and internet circuits to company-wide device support, we help keep your workplace connected and productive.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="section-heading">
            <Reveal>
              <div className="eyebrow"><span className="eyebrow-dot"></span> CONNECTIVITY, END TO END</div>
              <h2>More than a signal.<br /><em>A supported network.</em></h2>
            </Reveal>
            <Reveal>
              <p>We bring the connection, network equipment and user devices together into a setup that suits your environment. Start with a new installation or get help improving what you already have.</p>
            </Reveal>
          </div>
          <div className="partner-grid">
            {services.map((service, index) => (
              <Reveal className="partner-card" key={service.title}>
                <div className="partner-icon"><service.icon size={25} /></div>
                <small>0{index + 1}</small>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="partner-note">
            <CheckCircle2 />
            <div>
              <b>One partner for your connected workplace.</b>
              <p>We can help coordinate planning, setup and support across your business network and devices.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="method-section section-pad">
        <div className="container">
          <div className="eyebrow light"><span className="eyebrow-dot"></span> HOW WE SUPPORT YOU</div>
          <h2>Connected from day one.<br /><em>Supported as you grow.</em></h2>
          <div className="commitment-list">
            {benefits.map((benefit) => (
              <p key={benefit}><CheckCircle2 /> {benefit}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <div className="eyebrow light">LET&apos;S GET YOUR TEAM CONNECTED</div>
            <h2>Need better Wi-Fi<br /><em>or device support?</em></h2>
            <p>Tell us about your site and what your team needs. We&apos;ll help you work out the next step.</p>
          </div>
          <Link className="btn btn-lime" href="/contact">Discuss your network <ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </main>
  );
}
