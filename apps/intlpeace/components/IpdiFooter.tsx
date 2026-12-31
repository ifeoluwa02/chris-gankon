import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import SocialIconsRow from "@/components/SocialIconsRow";

export default function IpdiFooter() {
  return (
    <footer className="print:hidden bg-forest-950 text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-gold-400/35 shrink-0 transition-transform group-hover:scale-105">
                <Image
                  src="/assets/ipdi-logo.svg"
                  alt="IPDI Shield and Dove Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-gold-300 transition-colors leading-tight">
                  International Peace &amp; Development Initiative
                </p>
                <p className="text-[11px] font-semibold tracking-widest uppercase text-gold-400">
                  US 501(c)(3) Nonprofit · EIN: 87-1690609
                </p>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-ivory-200/75 font-light leading-relaxed max-w-md">
              To be Ambassadors for peace and development in a world of conflict,
              particularly, to people and descent of the Global South.
            </p>
            <div className="pt-1 space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gold-400">
                Connect With Us
              </p>
              <SocialIconsRow variant="dark" />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold-400">
              Explore IPDI
            </h3>
            <nav className="flex flex-col space-y-2.5 text-sm text-ivory-200/80">
              <Link href="/about" className="hover:text-gold-300 transition-colors">
                About IPDI
              </Link>
              <Link href="/about?tab=founder" className="hover:text-gold-300 transition-colors">
                The Founder
              </Link>
              <Link href="/countries" className="hover:text-gold-300 transition-colors">
                Focus Countries
              </Link>
              <Link href="/#programs" className="hover:text-gold-300 transition-colors">
                Core Programs
              </Link>
              <Link href="/insights" className="hover:text-gold-300 transition-colors">
                Insights &amp; Blog
              </Link>
              <Link href="/letters" className="hover:text-gold-300 transition-colors">
                Open Letters
              </Link>
              <Link href="/donate" className="text-gold-300 font-semibold hover:text-gold-200 transition-colors">
                Donate &amp; Support
              </Link>
              <a
                href="https://chrisgankon.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ivory-200/70 hover:text-gold-200 transition-colors pt-1"
              >
                <span>Founder&apos;s Personal Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </nav>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold-400">
              Official Contact
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-ivory-200/80 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p>
                    <strong className="text-white font-semibold">Mailing:</strong>{" "}
                    P.O. Box 1761, La Mirada, CA 90638-1761, USA
                  </p>
                  <p>
                    <strong className="text-white font-semibold">Office:</strong>{" "}
                    21221 S. Western Ave., Suite 110, Torrance, CA 90501, USA
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href="tel:+16263653497"
                  className="hover:text-gold-300 transition-colors"
                >
                  +1 (626)-365-3497
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-1">
                  <a
                    href="mailto:interpeacedev@gmail.com"
                    className="hover:text-gold-300 transition-colors"
                  >
                    interpeacedev@gmail.com
                  </a>
                  <a
                    href="mailto:chrisgankon@gmail.com"
                    className="hover:text-gold-300 transition-colors"
                  >
                    chrisgankon@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-[1px] w-full bg-white/10" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ivory-200/60 font-light">
          <div>
            &copy; 2026 International Peace &amp; Development Initiative (IPDI).
            All rights reserved.
          </div>
          <div className="font-semibold tracking-widest uppercase text-gold-300/90 text-[11px]">
            PEACE · DIGNITY · DEVELOPMENT
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 hover:text-gold-300 transition-colors py-1"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
