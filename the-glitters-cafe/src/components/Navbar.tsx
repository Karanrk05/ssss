import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CAFE_INFO } from '../data/cafeData';
import { BrandLogo } from './BrandLogo';
import { Phone, MapPin, Clock, ShoppingBag, Calendar, Menu, X, Sparkles, Navigation, KeyRound, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
  onOpenMenuCards: () => void;
  onOpenOwnerPortal: () => void;
  isOwnerAuthenticated?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenReservation,
  onOpenMenuCards,
  onOpenOwnerPortal,
  isOwnerAuthenticated = false,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Overview', href: '#overview' },
    { name: 'Menu', href: '#menu' },
    { name: 'Original Menu Cards', href: '#menu-cards', onClick: onOpenMenuCards },
    { name: 'About & Vibe', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div id="top-announcement-bar" className="bg-[#140f0b] border-b border-[#d4af37]/20 text-xs text-[#c4b5a5] py-2 px-4 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Open Today: 11:00 AM – 11:30 PM
            </span>
            <span className="hidden sm:inline-block text-[#6e5d4f]">|</span>
            <span className="hidden sm:flex items-center gap-1 text-[#d4af37]">
              <Sparkles className="w-3.5 h-3.5" />
              Rating 4.5 ⭐ (62+ Google Reviews)
            </span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            {/* Owner Portal Discrete Trigger */}
            <button
              id="topbar-owner-btn"
              onClick={onOpenOwnerPortal}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-full transition-colors cursor-pointer text-[11px] ${
                isOwnerAuthenticated
                  ? 'bg-[#d4af37] text-black font-bold'
                  : 'text-[#baa998] hover:text-[#d4af37] hover:bg-white/5'
              }`}
              title="Cafe Owner / Staff Portal"
            >
              <KeyRound className="w-3 h-3" />
              <span>{isOwnerAuthenticated ? '👑 Owner Mode Active' : 'Owner Portal'}</span>
            </button>
            <span className="text-[#6e5d4f]">|</span>

            <a
              id="topbar-call-btn"
              href={`tel:${CAFE_INFO.phone}`}
              className="flex items-center gap-1 text-[#f5efe6] hover:text-[#d4af37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
              <span className="font-semibold">{CAFE_INFO.phone}</span>
            </a>
            <span className="text-[#6e5d4f]">|</span>
            <a
              id="topbar-directions-link"
              href={CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#c4b5a5] hover:text-[#d4af37] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
              <span className="hidden md:inline">Near Raheja Vistas Phase-3, Mohammed Wadi</span>
              <span className="md:hidden">Pune</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        id="main-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0f0c08]/95 backdrop-blur-md shadow-2xl border-b border-[#d4af37]/20 py-3'
            : 'bg-[#0f0c08]/80 backdrop-blur-sm border-b border-white/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <motion.a
            id="brand-logo"
            href="#overview"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center group focus:outline-none"
          >
            <BrandLogo size="md" />
          </motion.a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                whileHover={{ y: -2 }}
                onClick={(e) => {
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
                className="px-3 py-2 text-sm font-medium text-[#ded3c5] hover:text-[#d4af37] rounded-xl hover:bg-white/5 transition-all font-serif"
              >
                {link.name}
              </motion.a>
            ))}
          </nav>

          {/* Action CTAs & Cart */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Cart Button */}
            <motion.button
              id="navbar-cart-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-[#1d1611] border border-[#d4af37]/30 text-[#f5efe6] hover:border-[#d4af37] hover:bg-[#281e17] transition-all cursor-pointer shadow-md"
              title="View Cart / Order"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
              {cartCount > 0 && (
                <span
                  id="cart-badge-count"
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#d4af37] text-black font-bold text-xs rounded-full flex items-center justify-center animate-bounce shadow-md font-serif"
                >
                  {cartCount}
                </span>
              )}
            </motion.button>

            {/* Table Reservation Button */}
            <motion.button
              id="navbar-reserve-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenReservation}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b8860b] text-black font-bold text-sm hover:brightness-110 shadow-lg shadow-[#d4af37]/20 transition-all cursor-pointer font-serif"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve Table</span>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-[#1d1611] text-[#ded3c5] hover:text-white hover:bg-[#281e17] transition-all border border-white/10"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-dropdown"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-[#120d09]/95 backdrop-blur-xl border-b border-[#d4af37]/20 px-4 pt-3 pb-6 mt-3 space-y-3 shadow-2xl overflow-hidden"
            >
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      if (link.onClick) {
                        e.preventDefault();
                        link.onClick();
                      }
                    }}
                    className="px-3 py-2.5 text-base font-medium text-[#ded3c5] hover:text-[#d4af37] hover:bg-white/5 rounded-lg transition-colors flex items-center justify-between font-serif"
                  >
                    <span>{link.name}</span>
                    <span className="text-[#d4af37]/50 text-xs">→</span>
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenReservation();
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b8860b] text-black font-bold text-sm flex items-center justify-center gap-2 shadow-lg font-serif"
                >
                  <Calendar className="w-4 h-4" />
                  Reserve a Table
                </button>

                <a
                  href={`tel:${CAFE_INFO.phone}`}
                  className="w-full py-2.5 rounded-xl bg-[#1f1712] border border-[#d4af37]/30 text-[#f5efe6] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#2a1f18]"
                >
                  <Phone className="w-4 h-4 text-[#d4af37]" />
                  Call {CAFE_INFO.phone}
                </a>

                <button
                  id="mobile-owner-portal-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenOwnerPortal();
                  }}
                  className={`w-full py-2.5 rounded-xl border text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                    isOwnerAuthenticated
                      ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#ecd078]'
                      : 'bg-[#18110b] border-white/10 text-[#baa998] hover:text-[#d4af37]'
                  }`}
                >
                  <KeyRound className="w-4 h-4 text-[#d4af37]" />
                  <span>{isOwnerAuthenticated ? '👑 Owner Mode (Edit Menu & Prices)' : 'Owner / Manager Portal'}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

