import React from 'react';
import { motion } from 'motion/react';
import { CAFE_INFO } from '../data/cafeData';
import { Phone, Calendar, Utensils, MessageCircle, ShoppingBag } from 'lucide-react';

interface MobileQuickBarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({
  cartCount,
  onOpenCart,
  onOpenReservation,
}) => {
  return (
    <>
      {/* Floating WhatsApp Action on Desktop / Tablet */}
      <motion.a
        id="floating-whatsapp-btn"
        href={`https://wa.me/${CAFE_INFO.whatsapp}?text=Hi%20The%20Glitters%20Cafe,%20I%20would%20like%20to%20place%20an%20order%20or%20make%20an%20enquiry.`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="hidden sm:flex fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl transition-all border border-emerald-400/40 items-center gap-2 group"
        title="Chat on WhatsApp"
        aria-label="Chat with The Glitters Cafe on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-bold pr-1">
          Chat with Cafe
        </span>
      </motion.a>

      {/* Fixed Bottom Bar on Mobile */}
      <div
        id="mobile-bottom-bar"
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#120d09]/95 backdrop-blur-lg border-t border-[#d4af37]/30 px-3 py-2 flex items-center justify-around shadow-2xl"
      >
        <a
          id="mobile-bar-call"
          href={`tel:${CAFE_INFO.phone}`}
          className="flex flex-col items-center gap-1 text-[#ded3c5] hover:text-[#d4af37] py-1 px-2 transition-colors"
        >
          <Phone className="w-4 h-4 text-[#d4af37]" />
          <span className="text-[10px] font-semibold">Call</span>
        </a>

        <a
          id="mobile-bar-menu"
          href="#menu"
          className="flex flex-col items-center gap-1 text-[#ded3c5] hover:text-[#d4af37] py-1 px-2 transition-colors"
        >
          <Utensils className="w-4 h-4 text-[#d4af37]" />
          <span className="text-[10px] font-semibold">Menu</span>
        </a>

        <button
          id="mobile-bar-reserve"
          onClick={onOpenReservation}
          className="flex flex-col items-center gap-1 text-[#ded3c5] hover:text-[#d4af37] py-1 px-2 cursor-pointer transition-colors"
        >
          <Calendar className="w-4 h-4 text-[#d4af37]" />
          <span className="text-[10px] font-semibold">Book Table</span>
        </button>

        <button
          id="mobile-bar-cart"
          onClick={onOpenCart}
          className="relative flex flex-col items-center gap-1 text-[#ded3c5] hover:text-[#d4af37] py-1 px-2 cursor-pointer transition-colors"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4 text-[#d4af37]" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#d4af37] text-black font-bold text-[9px] rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold">Order ({cartCount})</span>
        </button>
      </div>
    </>
  );
};

