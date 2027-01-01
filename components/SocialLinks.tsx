import { Facebook, Instagram, Linkedin } from "lucide-react";

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/", icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
];

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social-links ${className}`} aria-label="Social media">
      {socials.map(({ label, href, icon: Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
          <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
