import Link from "next/link";import { ArrowUpRight, CheckCircle2, Compass, DraftingCompass, HardHat, Headset } from "lucide-react";import Reveal from "@/components/Reveal";
const values=[{icon:Compass,title:"Understand first",text:"We begin with your environment, requirements and constraints before recommending a solution."},{icon:DraftingCompass,title:"Design with intent",text:"We plan for performance, reliability, scalability and practical day-to-day use."},{icon:HardHat,title:"Deliver professionally",text:"Our approach covers implementation, configuration, testing and documentation."},{icon:Headset,title:"Stay accountable",text:"Support does not end at installation. We help keep your systems working."}];
export default function About(){return <main className="about-page"><section className="page-hero about-hero"><div className="container"><div className="eyebrow light"><span className="eyebrow-dot"></span> ABOUT MICROBITS</div><h1>We make complex<br/><em>technology simple.</em></h1><p>Smart infrastructure starts with understanding what your business really needs.</p></div></section><section className="about-story section-pad">
  <div className="container">
    <div className="about-section-heading">
      <Reveal><div className="eyebrow"><span className="eyebrow-dot"></span> OUR STORY</div><h2>Reliable systems.<br/><em>Real-world thinking.</em></h2></Reveal>
      <Reveal><p>Smart infrastructure starts with understanding the people and places that depend on it.</p></Reveal>
    </div>
    <div className="about-story-grid">
      <Reveal className="about-story-image"><div className="about-image-caption"><span>MICROBITS SOLUTIONS</span><strong>Technology built around your business.</strong></div></Reveal>
      <Reveal className="about-story-copy"><span className="about-label">A PRACTICAL APPROACH</span><p className="large-copy">We bring IT, networking, security and ELV solutions together to help businesses operate with confidence.</p><p>From network revamps and structured cabling to wireless connectivity and integrated security, we design, implement and support infrastructure tailored to each environment.</p><p>We start by understanding your requirements and assessing your site, then shape a solution that makes sense for the way you work.</p><Link className="text-link" href="/services">Explore our services <ArrowUpRight size={17}/></Link></Reveal>
    </div>
  </div>
</section>
<section className="about-principles section-pad">
  <div className="container">
    <div className="about-section-heading"><Reveal><div className="eyebrow"><span className="eyebrow-dot"></span> OUR PRINCIPLES</div><h2>How we create<br/><em>lasting value.</em></h2></Reveal><Reveal><p>A considered approach at every stage, from the first conversation to ongoing support.</p></Reveal></div>
    <div className="about-principles-grid">{values.map((value,index)=><Reveal key={value.title} className="about-principle"><div className="about-principle-top"><span>0{index+1}</span><value.icon size={25}/></div><h3>{value.title}</h3><p>{value.text}</p></Reveal>)}</div>
  </div>
</section>
<section className="about-commitment section-pad">
  <div className="container about-commitment-grid">
    <Reveal><div className="eyebrow light"><span className="eyebrow-dot"></span> OUR COMMITMENT</div><h2>Technology that fits.<br/><em>Service that follows.</em></h2><p>Dependable technology, transparent communication and support you can count on.</p></Reveal>
    <Reveal className="about-commitment-list"><p><CheckCircle2/> Survey-based solution design</p><p><CheckCircle2/> Experienced IT and networking professionals</p><p><CheckCircle2/> Genuine enterprise-grade products</p><p><CheckCircle2/> Transparent pricing and support</p><p><CheckCircle2/> Post-installation assistance</p></Reveal>
  </div>
</section>
<section className="cta-section"><div className="container cta-inner"><div><div className="eyebrow light">START A CONVERSATION</div><h2>Let&apos;s solve your<br/><em>next IT challenge.</em></h2></div><Link className="btn btn-lime" href="/contact">Talk to our team <ArrowUpRight size={18}/></Link></div></section></main>}
