'use client';
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import SocialLinks from "./SocialLinks";
const links = [{href:"/",label:"Home"},{href:"/services",label:"Services"},{href:"/about",label:"About"},{href:"/partners",label:"Partners"},{href:"/contact",label:"Contact"}];
export default function SiteHeader(){
 const [open,setOpen]=useState(false);
 return <header className="site-header"><div className="container nav-wrap"><Link href="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">m<span>.</span></span><span className="brand-copy">microbits<small>SOLUTIONS</small></span></Link>
 <nav id="main-navigation" className={open?"nav-links nav-open":"nav-links"} aria-label="Main navigation">{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label}</Link>)}<SocialLinks className="header-socials"/><Link className="nav-cta" href="/contact" onClick={()=>setOpen(false)}>Let&apos;s talk <ArrowUpRight size={16}/></Link></nav>
 <button className="menu-toggle" aria-label={open?"Close menu":"Open menu"} aria-controls="main-navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
}
