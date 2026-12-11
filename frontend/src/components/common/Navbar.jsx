import React, { useState, useEffect, useRef } from 'react';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ShieldCheck, Phone, UserRound } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Vehicle', path: '/fleet' },
  { name: 'Booking', path: '/booking' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { customer } = useCustomerAuth();
  const location = useLocation();

  const toggleButtonRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Keyboard accessibility: Escape key to close mobile drawer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        if (toggleButtonRef.current) {
          toggleButtonRef.current.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Focus trap inside open mobile drawer
  useEffect(() => {
    if (mobileMenuOpen && drawerRef.current) {
      const focusable = drawerRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) {
        focusable[0].focus();
      }

      const handleTab = (e) => {
        if (e.key !== 'Tab') return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', handleTab);
      return () => window.removeEventListener('keydown', handleTab);
    }
  }, [mobileMenuOpen]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <div
          className={`transition-all duration-300 ${
            isScrolled
              ? 'bg-[#0B0B0C]/95 backdrop-blur-md border-b border-[#242428] py-3.5 shadow-2xl'
              : 'bg-gradient-to-b from-black/95 via-black/50 to-transparent py-4'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {/* Everest Executive Limo LLC Brand Logo */}
              <Link to="/" className="flex items-center gap-3 group focus:outline-none">
                <img
                  src="/images/home/limologo.png"
                  alt="Everest Executive Limo LLC"
                  className="h-12 sm:h-14 md:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <div className="flex flex-col">
                  <span className="font-serif text-base sm:text-lg font-bold tracking-[0.16em] text-white uppercase leading-tight group-hover:text-[#C5A46D] transition-colors">
                    EVEREST
                  </span>
                  <span className="text-[9px] tracking-[0.22em] uppercase text-[#C5A46D] font-medium leading-none mt-0.5">
                    EXECUTIVE LIMOUSINE
                  </span>
                </div>
              </Link>

              {/* Desktop Navigation Links */}
              <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
                {navLinks.map((link) => {
                  const active = isActive(link.path);
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`relative text-xs tracking-wider font-medium transition-colors py-1.5 ${
                        active
                          ? 'text-white font-semibold'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {link.name}
                      {active && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C5A46D] rounded-full" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Header Right Action: Account, Direct Phone & Instant Quote CTA */}
              <div className="hidden sm:flex items-center gap-5">
                <Link
                  to={customer ? '/account' : '/login'}
                  className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-zinc-200 hover:text-[#C5A46D] transition-colors"
                >
                  <UserRound className="w-3.5 h-3.5 text-[#C5A46D]" strokeWidth={1.6} />
                  <span>{customer ? 'My Account' : 'Sign In'}</span>
                </Link>
                <a
                  href="tel:+19294037867"
                  className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-zinc-200 hover:text-[#C5A46D] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A46D]" strokeWidth={1.6} />
                  <span>(929) 403-7867</span>
                </a>
                <Link
                  to="/quote"
                  className="relative overflow-hidden group inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-semibold text-xs tracking-wider transition-all duration-300 shadow-luxury-gold active:scale-95"
                >
                  <span className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-shimmer pointer-events-none" />
                  <span className="relative z-10">Instant Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 relative z-10 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              {/* Mobile Menu Toggle Button */}
              <div className="flex items-center lg:hidden">
                <button
                  ref={toggleButtonRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-navigation-drawer"
                  className="p-2 text-zinc-300 hover:text-[#C5A46D] focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6 text-[#C5A46D]" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer with Full Keyboard Accessibility */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Drawer"
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />

        <div
          ref={drawerRef}
          className={`absolute top-0 right-0 bottom-0 w-[85%] max-w-sm bg-[#0B0B0C] border-l border-[#242428] p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#242428] mb-6">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/home/limologo.png"
                  alt="Everest Executive Limo LLC"
                  className="h-12 w-auto object-contain"
                />
                <div className="flex flex-col">
                  <span className="font-serif text-sm font-bold text-white tracking-wider">
                    EVEREST
                  </span>
                  <span className="text-[9px] text-[#C5A46D] tracking-widest uppercase">
                    EXECUTIVE LIMOUSINE
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-zinc-400 hover:text-[#C5A46D] min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#C5A46D]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium tracking-wide transition-colors ${
                    isActive(link.path)
                      ? 'text-[#C5A46D] bg-[#C5A46D]/10 font-semibold border-l-2 border-[#C5A46D]'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#242428] space-y-3">
            <Link
              to="/quote"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs uppercase tracking-wider shadow-luxury-gold"
            >
              <span>Instant Fare Calculator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              to={customer ? '/account' : '/login'}
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-zinc-800 text-xs text-zinc-300 hover:text-[#C5A46D] transition-colors"
            >
              <UserRound className="w-3.5 h-3.5 text-[#C5A46D]" />
              <span>{customer ? 'My Account' : 'Sign In / Create Account'}</span>
            </Link>

            <a
              href="tel:+19294037867"
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-zinc-800 text-xs text-zinc-300 hover:text-[#C5A46D] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A46D]" />
              <span>Reservations: (929) 403-7867</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
