import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ORIGINAL_MENU_CARDS, CAFE_LOGO } from '../data/cafeData';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw, Download, Sparkles, BookOpen } from 'lucide-react';

interface MenuCardLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
}

export const MenuCardLightbox: React.FC<MenuCardLightboxProps> = ({
  isOpen,
  onClose,
  initialIndex = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setZoomLevel(1);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex]);

  const currentCard = ORIGINAL_MENU_CARDS[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % ORIGINAL_MENU_CARDS.length);
    setZoomLevel(1);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + ORIGINAL_MENU_CARDS.length) % ORIGINAL_MENU_CARDS.length);
    setZoomLevel(1);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.3, 2.5));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.3, 0.8));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="menu-cards-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xl flex flex-col justify-between p-3 sm:p-6 overflow-hidden"
        >
          {/* Top Controls Bar */}
          <div className="flex items-center justify-between text-white pb-3 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full p-[1px] bg-gradient-to-br from-[#f3e5ab] via-[#d4af37] to-[#8a6b18] shrink-0 overflow-hidden shadow-md">
                <img
                  src={CAFE_LOGO}
                  alt="The Glitters Cafe"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2 font-serif">
                  <span>{currentCard.title}</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#2a2016] text-[#d4af37] border border-[#d4af37]/30 font-mono">
                    Page {currentIndex + 1} of {ORIGINAL_MENU_CARDS.length}
                  </span>
                </h3>
                <p className="text-xs text-[#a89582] hidden sm:block font-light">
                  {currentCard.description}
                </p>
              </div>
            </div>

            {/* Action icons */}
            <div className="flex items-center space-x-2">
              {/* Zoom controls */}
              <div className="hidden sm:flex items-center bg-[#1c140e] border border-white/10 rounded-xl p-1 text-xs">
                <button
                  onClick={handleZoomOut}
                  className="p-1.5 hover:text-[#d4af37] transition-colors rounded-lg hover:bg-white/5 cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="px-2 font-mono text-[#baa998]">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  onClick={handleZoomIn}
                  className="p-1.5 hover:text-[#d4af37] transition-colors rounded-lg hover:bg-white/5 cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleResetZoom}
                  className="p-1.5 hover:text-[#d4af37] transition-colors rounded-lg hover:bg-white/5 cursor-pointer ml-1 text-[11px]"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <a
                href={currentCard.url}
                target="_blank"
                rel="noopener noreferrer"
                download={`the-glitters-cafe-menu-${currentIndex + 1}.jpg`}
                className="p-2.5 rounded-xl bg-[#1c140e] hover:bg-[#281e15] border border-white/10 text-[#baa998] hover:text-white transition-colors cursor-pointer"
                title="Open Full Image in New Tab"
              >
                <Download className="w-4 h-4" />
              </a>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                id="close-menu-cards-lightbox-btn"
                onClick={onClose}
                className="p-2.5 rounded-xl bg-[#2b1f16] hover:bg-rose-900/60 border border-[#d4af37]/40 text-white hover:text-rose-200 transition-colors cursor-pointer"
                title="Close viewer (ESC)"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Main Image Display Viewport */}
          <div className="relative flex-1 flex items-center justify-center overflow-hidden my-3">
            {/* Previous Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              id="prev-menu-card-btn"
              onClick={handlePrev}
              className="absolute left-2 sm:left-4 z-20 p-3 rounded-full bg-black/70 hover:bg-[#d4af37] hover:text-black text-white border border-white/20 transition-all cursor-pointer shadow-2xl"
              aria-label="Previous menu card"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            {/* Card Image Container with Zoom and Motion */}
            <motion.div
              key={currentCard.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-full max-w-full flex items-center justify-center transition-transform duration-200 cursor-grab active:cursor-grabbing"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <img
                src={currentCard.url}
                alt={`${currentCard.title} - The Glitters Cafe Menu Page ${currentIndex + 1}`}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] sm:max-h-[76vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl border border-[#d4af37]/30"
              />
            </motion.div>

            {/* Next Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              id="next-menu-card-btn"
              onClick={handleNext}
              className="absolute right-2 sm:right-4 z-20 p-3 rounded-full bg-black/70 hover:bg-[#d4af37] hover:text-black text-white border border-white/20 transition-all cursor-pointer shadow-2xl"
              aria-label="Next menu card"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div className="shrink-0 pt-2 border-t border-white/10 overflow-x-auto scrollbar-none">
            <div className="flex items-center justify-center gap-2 sm:gap-3 min-w-max mx-auto px-2">
              {ORIGINAL_MENU_CARDS.map((card, idx) => (
                <button
                  key={card.id}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setZoomLevel(1);
                  }}
                  className={`relative rounded-xl overflow-hidden border-2 transition-all cursor-pointer w-12 sm:w-16 h-16 sm:h-20 shrink-0 ${
                    currentIndex === idx
                      ? 'border-[#d4af37] ring-2 ring-[#d4af37]/50 scale-105 opacity-100'
                      : 'border-white/20 opacity-60 hover:opacity-90'
                  }`}
                >
                  <img
                    src={card.url}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-black/80 text-[10px] text-white text-center py-0.5 font-bold font-serif">
                    {idx + 1}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

