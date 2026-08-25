import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data/cafeData';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Eye, Camera } from 'lucide-react';

interface GallerySectionProps {
  onOpenMenuCards: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenMenuCards }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ambience' | 'coffee' | 'food' | 'menu-cards'>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-[#100b07]/70 via-transparent to-[#100b07]/70 relative">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/4 w-[550px] h-[550px] bg-[#d4af37]/7 blur-3xl -z-10 rounded-full pointer-events-none animate-pulse-subtle" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1e1711] border border-[#d4af37]/35 text-xs font-semibold text-[#d4af37] mb-3 shadow-inner">
              <Camera className="w-3.5 h-3.5" />
              <span>Visual Atmosphere & Gallery</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-serif">
              The <span className="gold-gradient-text italic">Glitters</span> Experience
            </h2>
            <p className="text-sm sm:text-base text-[#baa998] mt-2 font-light">
              Take a glance into our warm aesthetics, freshly plated gourmet dishes, signature artisanal coffees, and printed menu pages.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-wrap items-center justify-center gap-2.5 mt-8"
          >
            {[
              { id: 'all', label: 'All Photos' },
              { id: 'ambience', label: 'Cafe Ambience' },
              { id: 'coffee', label: 'Artisanal Coffee & Drinks' },
              { id: 'food', label: 'Gourmet Food' },
              { id: 'menu-cards', label: 'Official Menu Cards' },
            ].map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b8860b] text-black font-bold shadow-lg shadow-[#d4af37]/25 scale-105'
                      : 'bg-[#1a130e]/90 backdrop-blur-md text-[#ded3c5] hover:text-white hover:bg-[#281e16] border border-[#d4af37]/20 hover:border-[#d4af37]/50'
                  }`}
                >
                  {tab.label}
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* Photos Grid with AnimatePresence */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                key={item.id}
                onClick={() => {
                  if (item.category === 'menu-cards') {
                    onOpenMenuCards();
                  } else {
                    setSelectedPhoto(item);
                  }
                }}
                className="group relative rounded-2xl overflow-hidden bg-[#16100b]/90 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/65 shadow-xl cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-[#d4af37]/15 h-full"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#1f1712]">
                  <img
                    src={item.url}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-112 transition-transform duration-700"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <div className="self-end p-2 rounded-full bg-black/60 backdrop-blur-md text-[#d4af37] border border-[#d4af37]/35 shadow-lg">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  <div>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-md bg-[#d4af37] text-black font-bold uppercase tracking-wider shadow-sm">
                      {item.category.replace('-', ' ')}
                    </span>
                    <h4 className="text-sm font-bold text-white mt-1.5 line-clamp-1 font-serif">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#baa998] line-clamp-1 mt-0.5 font-light">
                      {item.caption}
                    </p>
                  </div>
                </div>

                {/* Bottom Caption for mobile or default */}
                <div className="p-3.5 bg-[#140e0a] border-t border-white/5 group-hover:bg-[#1f1610] transition-colors">
                  <p className="text-xs font-semibold text-white truncate font-serif">{item.title}</p>
                  <p className="text-[11px] text-[#8e7e70] truncate mt-0.5">{item.caption}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox for Individual Non-Menu Photos */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 p-3 rounded-full bg-[#241a12] text-white hover:bg-rose-900 border border-white/20 transition-colors z-50 cursor-pointer shadow-xl"
            >
              <X className="w-6 h-6" />
            </motion.button>

            <motion.div
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="max-w-4xl max-h-[90vh] bg-[#16100c] rounded-2xl overflow-hidden border border-[#d4af37]/40 shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="p-5 bg-[#140e09] border-t border-white/10 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white font-serif">{selectedPhoto.title}</h3>
                  <p className="text-xs text-[#baa998] mt-0.5">{selectedPhoto.caption}</p>
                </div>
                <span className="text-xs px-3.5 py-1 rounded-full bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/35 font-medium shadow-inner">
                  The Glitters Cafe
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};


