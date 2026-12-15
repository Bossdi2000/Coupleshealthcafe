import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  FileText,
  Home,
  Info,
  Mail,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { buttonMotion, drawerVariants } from '../animations/motionVariants';

const navLinks = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/about', label: 'About Us', icon: Info },
  { to: '/what-we-do', label: 'What We Do', icon: Sparkles },
  { to: '/books', label: 'Books Gallery', icon: BookOpen },
  { to: '/resources', label: 'Resources', icon: FileText },
  { to: '/contact', label: 'Contact', icon: Mail },
];

const mobileBottomLinks = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/books', label: 'Books', icon: BookOpen },
  { to: '/about', label: 'About', icon: Info },
  { to: '/resources', label: 'Articles', icon: FileText },
  { to: '/contact', label: 'Contact', icon: Mail },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const useGlassHeader = scrolled || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          useGlassHeader
            ? 'bg-[#FDF4FD]/95 backdrop-blur-xl border-b border-[#FDB6E2]/60 shadow-sm py-2.5'
            : 'bg-[#FDF4FD]/90 backdrop-blur-md py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            aria-label="Couples Health Cafe Home"
            className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E90078]"
          >
            <BrandLogo compact={scrolled} />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-white/55 px-2 py-1.5 backdrop-blur-md border border-[#FDB6E2]/50 shadow-sm"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'text-[#780247]'
                      : 'text-[#301024]/80 hover:text-[#780247]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#FDB6E2]/45 border border-[#E90078]/20"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.div {...buttonMotion}>
              <Link
                to="/books"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#780247]/20 hover:shadow-lg hover:shadow-[#E90078]/25 transition-shadow"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Explore Our Books</span>
              </Link>
            </motion.div>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/books"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-3.5 py-2 text-xs font-semibold text-white shadow-sm"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Books</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full glass-panel text-[#780247] hover:bg-white transition-colors"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#301024]/45 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-navigation-drawer"
              aria-label="Mobile navigation"
              variants={drawerVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-white/92 backdrop-blur-2xl border-l border-[#FDB6E2]/60 shadow-2xl flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#FDB6E2]/50">
                  <BrandLogo compact />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FDF4FD] text-[#780247] hover:bg-[#FDB6E2]/40 transition-colors"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5">
                  {navLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${
                            isActive
                              ? 'bg-gradient-to-r from-[#780247]/10 to-[#E90078]/10 text-[#780247] border border-[#E90078]/20'
                              : 'text-[#301024]/85 hover:bg-[#FDF4FD] hover:text-[#780247]'
                          }`
                        }
                      >
                        <Icon className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>
              </div>

          <div className="pt-6 border-t border-[#FDB6E2]/50 space-y-3">
            <Link
              to="/books"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-5 py-3 text-sm font-semibold text-white shadow-md"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Explore Books Gallery</span>
            </Link>
          </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom App Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-3 inset-x-3 z-40 md:hidden glass-panel rounded-2xl px-2 py-1.5 shadow-lg"
      >
        <ul className="grid grid-cols-5 gap-1">
          {mobileBottomLinks.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#780247]/10 text-[#780247]'
                        : 'text-[#654558] hover:text-[#780247]'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
