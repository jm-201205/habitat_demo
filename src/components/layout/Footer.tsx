import Link from "next/link";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { assetPath } from "@/lib/paths";

export function Footer() {
  return (
    <footer className="bg-[#002847] text-slate-200 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-white px-3 py-2">
              <img
                src={assetPath("/branding/hfhz-logo.svg")}
                alt="Habitat for Humanity Zambia"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {SITE_CONFIG.mission}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SITE_CONFIG.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-white/10 px-2.5 py-1.5 text-xs font-medium text-slate-100 hover:bg-[#00AEEF] hover:text-slate-950 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Our Work */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Our Programmes
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/programmes/vulnerable-group-housing/" className="hover:text-[#00AEEF] transition-colors">
                  Vulnerable Group Housing
                </Link>
              </li>
              <li>
                <Link href="/programmes/housing-and-slum-upgrading/" className="hover:text-[#00AEEF] transition-colors">
                  Housing &amp; Slum Upgrading
                </Link>
              </li>
              <li>
                <Link href="/programmes/wash/" className="hover:text-[#00AEEF] transition-colors">
                  Water, Sanitation &amp; Hygiene (WASH)
                </Link>
              </li>
              <li>
                <Link href="/programmes/land-rights-and-security/" className="hover:text-[#00AEEF] transition-colors">
                  Land Rights &amp; Security
                </Link>
              </li>
              <li>
                <Link href="/programmes/savings-and-financial-literacy/" className="hover:text-[#00AEEF] transition-colors">
                  Savings &amp; Financial Literacy
                </Link>
              </li>
              <li>
                <Link href="/programmes/disaster-response/" className="hover:text-[#00AEEF] transition-colors">
                  Disaster Response &amp; Preparedness
                </Link>
              </li>
            </ul>
          </div>

          {/* Organisation & Governance */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Organisation &amp; Governance
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about/" className="hover:text-[#00AEEF] transition-colors">
                  About Us &amp; History
                </Link>
              </li>
              <li>
                <Link href="/impact/" className="hover:text-[#00AEEF] transition-colors">
                  Impact &amp; Projects
                </Link>
              </li>
              <li>
                <Link href="/resources/" className="hover:text-[#00AEEF] transition-colors">
                  Reports &amp; Document Library
                </Link>
              </li>
              <li>
                <Link href="/safeguarding/" className="hover:text-[#00AEEF] transition-colors">
                  Safeguarding Commitment
                </Link>
              </li>
              <li>
                <Link href="/privacy/" className="hover:text-[#00AEEF] transition-colors">
                  Privacy &amp; Data Protection
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="hover:text-[#00AEEF] transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/admin/" className="text-[#00AEEF] hover:underline font-medium">
                  CMS Dashboard Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Lusaka National Office
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#00AEEF] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.contact.physicalAddress}
                  <br />
                  {SITE_CONFIG.contact.mailingAddress}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#00AEEF] shrink-0" aria-hidden="true" />
                <a href="tel:+260211251087" className="hover:text-white transition-colors">
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#00AEEF] shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/donate/"
                className="rounded-lg bg-[#F37021] px-4 py-2 text-xs font-bold text-white hover:bg-[#d95e15] transition-colors"
              >
                Support Our Mission
              </Link>
              <Link
                href="/contact/"
                className="rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar & Discreet Consultant Attribution */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <p>
              Habitat for Humanity Zambia — Digital Platform Prototype. Not an officially commissioned or endorsed HFHZ website.
            </p>
            <p className="mt-1">
              Official organisation website:{" "}
              <a
                href={SITE_CONFIG.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 hover:text-[#00AEEF] underline inline-flex items-center gap-1"
              >
                habitatforhumanityzambia.org
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </p>
          </div>
          <div className="text-left md:text-right">
            <a
              href={SITE_CONFIG.consultant.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-[#00AEEF] transition-colors font-medium"
            >
              {SITE_CONFIG.consultant.attributionText}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
