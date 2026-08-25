import React from 'react';
import { motion } from 'motion/react';
import { CAFE_INFO } from '../data/cafeData';
import { BrandLogo } from './BrandLogo';
import { Coffee, MapPin, Phone, Clock, MessageCircle, Heart, Star, Sparkles, Navigation, KeyRound } from 'lucide-react';

interface FooterProps {
  onOpenMenuCards: () => void;
  onOpenReservation: () => void;
  onOpenOwnerPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenMenuCards, onOpenReservation, onOpenOwnerPortal }) => {
  return (
    <footer className="bg-[#0b0805]/95 backdrop-blur-md text-[#ded3c5] border-t border-[#d4af37]/25 pt-16 pb-24 sm:pb-12 relative overflow-hidden">
      {/* Footer ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#d4af37]/5 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10"
        >
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="lg" />

            <p className="text-xs sm:text-sm text-[#baa998] leading-relaxed font-light">
              Your favorite neighborhood coffee destination in Mohammed Wadi, Pune. Freshly brewed 100% Arabica coffees, stone-baked pizzas, artisanal pastas, and glittering celebrations.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#d4af37] pt-1">
              <Star className="w-4 h-4 fill-[#d4af37]" />
              <span className="font-bold font-serif">4.5 Rating</span>
              <span className="text-[#6e5d4f]">•</span>
              <span className="text-[#ded3c5]">{CAFE_INFO.reviewCount}+ Google Reviews</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">
              Explore
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#overview" className="hover:text-[#d4af37] transition-colors">
                  Cafe Overview
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#d4af37] transition-colors">
                  Digital Menu
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenMenuCards}
                  className="hover:text-[#d4af37] transition-colors text-left cursor-pointer text-[#ded3c5]"
                >
                  Original Menu Cards (8)
                </button>
              </li>
              <li>
                <a href="#about" className="hover:text-[#d4af37] transition-colors">
                  About & Ambience
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#d4af37] transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#d4af37] transition-colors">
                  Verified Reviews
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenReservation}
                  className="hover:text-[#d4af37] transition-colors text-left cursor-pointer text-[#d4af37] font-semibold"
                >
                  Reserve Table →
                </button>
              </li>
              <li className="pt-2 border-t border-white/5">
                <button
                  id="footer-owner-portal-btn"
                  onClick={onOpenOwnerPortal}
                  className="text-[#ecd078] hover:text-[#d4af37] transition-colors text-left flex items-center gap-1.5 font-medium cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Owner Portal (Edit Prices)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Timings & Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">
              Hours & Services
            </h4>
            <div className="space-y-2 text-xs text-[#baa998]">
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block font-serif">Monday – Sunday</span>
                  <span>11:00 AM – 11:30 PM</span>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-[11px] text-[#7d6f61] block mb-1 uppercase font-semibold">Available for:</span>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-[#18110b] border border-white/5 text-[11px] text-white">Dine-in</span>
                  <span className="px-2 py-0.5 rounded bg-[#18110b] border border-white/5 text-[11px] text-white">Takeaway</span>
                  <span className="px-2 py-0.5 rounded bg-[#18110b] border border-white/5 text-[11px] text-white">Home Delivery</span>
                  <span className="px-2 py-0.5 rounded bg-[#18110b] border border-white/5 text-[11px] text-white">Birthday Setup</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Contact & Directions */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">
              Contact & Address
            </h4>
            <div className="space-y-2 text-xs text-[#baa998]">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                <span className="font-light">
                  {CAFE_INFO.address}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <a href={`tel:${CAFE_INFO.phone}`} className="text-white hover:text-[#d4af37] font-semibold font-serif">
                  {CAFE_INFO.phoneFormatted}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Navigation className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span className="font-mono text-white text-[11px]">{CAFE_INFO.plusCode}</span>
              </p>
            </div>
          </div>

        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7d6f61]">
          <p>© {new Date().getFullYear()} The Glitters Cafe (थे ग्लिटर्स कैफे). All rights reserved.</p>
          <div className="flex items-center gap-1 text-[#baa998]">
            <span>Crafted for Pune Foodies with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
            <span>& Fresh Espresso</span>
          </div>
        </div>

      </div>
    </footer>
  );
};


