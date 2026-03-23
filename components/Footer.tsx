"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

const footerLinks = {
  Explore: [
    { name: "Home", href: "/" },
    { name: "Payments", href: "/payments" },
    { name: "Promotions", href: "/promotions" },
    { name: "Featured Villas", href: "#" },
  ],
  Company: [
    { name: "About Us", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Press", href: "#" },
  ],
  Support: [
    { name: "Help Center", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Contact", href: "#" },
  ],
};

const socialLinks = [
  { name: "Twitter", href: "#", icon: "𝕏" },
  { name: "Instagram", href: "#", icon: "IG" },
  { name: "LinkedIn", href: "#", icon: "in" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-primary text-primary-foreground" role="contentinfo">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link
              href="/"
              className="inline-flex flex-col font-black text-lg leading-none tracking-tight"
              aria-label="Vacation Property — Home"
            >
              <span className="text-white text-xl">Vacation</span>
              <span className="text-accent font-bold tracking-[0.2em] text-[0.65rem] uppercase">
                Property
              </span>
            </Link>

            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Discover the world&apos;s most stunning vacation properties.
              Premium homes in paradise, just a click away.
            </p>

            <div className="space-y-3 text-sm">
              <a
                href="mailto:hello@vacationproperty.com"
                className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors duration-200"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                hello@vacationproperty.com
              </a>
              <a
                href="tel:+18001234567"
                className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors duration-200"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                +1 (800) 123-4567
              </a>
              <span className="flex items-center gap-2 text-white/70">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                San Francisco, CA
              </span>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <nav key={title} aria-label={`${title} links`}>
              <h3 className="font-bold text-sm text-white uppercase tracking-wider mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-white/65 text-sm hover:text-accent transition-colors duration-200 inline-flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight
                        className="w-3 h-3 opacity-0 -translate-y-0.5 translate-x-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {currentYear} Vacation PROPERTY. All rights reserved.</p>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center text-[10px] font-bold text-white/80 hover:text-white transition-all duration-200"
                aria-label={`Follow us on ${social.name}`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
