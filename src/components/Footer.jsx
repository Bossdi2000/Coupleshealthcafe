import { Link } from 'react-router-dom';
import { BookOpen, Mail, MessageCircle, Share2 } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { siteConfig } from '../data/siteConfig';

export default function Footer() {
  const year = new Date().getFullYear();
  const activeSocials = siteConfig.contact.socialLinks.filter((s) => Boolean(s.url));

  return (
    <footer className="relative bg-gradient-to-b from-[#780247] to-[#4A012B] text-white overflow-hidden pb-20 md:pb-0">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#E90078]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#FDB6E2]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" aria-label="Couples Health Cafe Home" className="inline-block">
              <BrandLogo tone="light" />
            </Link>
            <p className="text-sm leading-relaxed text-white/80 max-w-xs">
              A book-writing and educational brand dedicated to thoughtful reading,
              meaningful connection, and personal growth for couples and women.
            </p>
            <Link
              to="/books"
              className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-xs font-semibold text-[#FDB6E2] border border-white/15 hover:bg-white/20 transition-colors"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Browse Books Collection</span>
            </Link>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#FDB6E2] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/what-we-do" className="hover:text-white transition-colors">
                  What We Do
                </Link>
              </li>
              <li>
                <Link to="/books" className="hover:text-white transition-colors">
                  Books Gallery
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-white transition-colors">
                  Resources & Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#FDB6E2] mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#FDB6E2] shrink-0 mt-0.5" aria-hidden="true" />
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact page (email pending setup)
                  </Link>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="h-4 w-4 text-[#FDB6E2] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                {siteConfig.contact.whatsappUrl ? (
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Support
                  </a>
                ) : (
                  <span className="text-white/65">WhatsApp link pending brand setup</span>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <Share2 className="h-4 w-4 text-[#FDB6E2] shrink-0 mt-0.5" aria-hidden="true" />
                {activeSocials.length > 0 ? (
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {activeSocials.map((s) => (
                      <a
                        key={s.id}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="text-white/65">Social channels pending brand setup</span>
                )}
              </li>
            </ul>
          </div>

          {/* Legal & Information */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#FDB6E2] mb-4">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-white/60">
              Educational publishing & books only. Content is not a substitute for clinical
              counselling or medical advice.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {year} {siteConfig.brand.copyrightHolder}. All rights reserved.
          </p>
          <p>Crafted with care for couples & women.</p>
        </div>
      </div>
    </footer>
  );
}
