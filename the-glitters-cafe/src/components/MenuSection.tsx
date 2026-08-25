import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem } from '../types';
import { MENU_CATEGORIES } from '../data/cafeData';
import { Search, Sparkles, Flame, Plus, Check, BookOpen, Utensils, Shield, KeyRound, Ban } from 'lucide-react';

interface MenuSectionProps {
  menuItems: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
  cartItemsMap: Record<string, number>;
  onOpenMenuCards: () => void;
  onOpenOwnerPortal: () => void;
  isOwnerAuthenticated?: boolean;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  menuItems,
  onAddToCart,
  cartItemsMap,
  onOpenMenuCards,
  onOpenOwnerPortal,
  isOwnerAuthenticated = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg' | 'bestsellers' | 'special'>('all');
  const [addedItemEffect, setAddedItemEffect] = useState<string | null>(null);

  const handleAddWithFeedback = (item: MenuItem) => {
    if (item.isAvailable === false) return;
    onAddToCart(item);
    setAddedItemEffect(item.id);
    setTimeout(() => {
      setAddedItemEffect(null);
    }, 1200);
  };

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      // Category filter
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

      // Dietary & special filter
      let matchesDietary = true;
      if (dietaryFilter === 'veg') matchesDietary = item.isVeg;
      if (dietaryFilter === 'non-veg') matchesDietary = !item.isVeg;
      if (dietaryFilter === 'bestsellers') matchesDietary = !!item.isBestseller;
      if (dietaryFilter === 'special') matchesDietary = !!item.isChefSpecial;

      // Search query
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        (item.marathiName && item.marathiName.toLowerCase().includes(query)) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesDietary && matchesSearch;
    });
  }, [menuItems, selectedCategory, dietaryFilter, searchQuery]);

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-transparent via-[#0e0a07]/70 to-transparent relative">
      {/* Decorative radial amber light for menu */}
      <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-[#d4af37]/6 blur-3xl -z-10 rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-[#c57d34]/6 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1e1711] border border-[#d4af37]/35 text-xs font-semibold text-[#d4af37] mb-3 shadow-inner">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Artisanal & Freshly Prepared</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-serif">
              Our Signature <span className="gold-gradient-text italic">Menu</span>
            </h2>
            <p className="text-sm sm:text-base text-[#baa998] mt-2 max-w-xl font-light">
              From freshly ground Arabica espresso to stone-baked pizzas and creamy pasta bowls, crafted with passionate culinary precision.
            </p>
          </div>

          {/* Right Header Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Owner Quick Access Button */}
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              id="menu-owner-portal-btn"
              onClick={onOpenOwnerPortal}
              className={`px-4 py-3 rounded-xl border text-sm font-medium flex items-center gap-2.5 transition-all shadow-lg cursor-pointer ${
                isOwnerAuthenticated
                  ? 'bg-[#2a1e15] border-[#d4af37] text-[#d4af37] shadow-[#d4af37]/15'
                  : 'bg-[#18110b] hover:bg-[#221811] border-[#d4af37]/30 text-[#ded3c5] hover:text-white'
              }`}
            >
              <div className="w-8 h-8 rounded-lg bg-[#140e0a] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                <KeyRound className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-[#baa998]">
                  {isOwnerAuthenticated ? 'Live Editor Active' : 'Cafe Staff / Admin'}
                </span>
                <span className="font-semibold text-xs sm:text-sm font-serif">
                  {isOwnerAuthenticated ? 'Edit Menu & Prices ⚡' : 'Owner Portal →'}
                </span>
              </div>
            </motion.button>

            {/* Quick Trigger to Physical Scanned Menu Cards */}
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              id="view-original-menu-cards-btn"
              onClick={onOpenMenuCards}
              className="px-5 py-3 rounded-xl bg-[#1f1712] hover:bg-[#2c2017] border border-[#d4af37]/40 hover:border-[#d4af37] text-sm text-[#f5efe6] font-medium flex items-center gap-3 transition-all shadow-xl shadow-black/40 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-[#2a1e15] border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform">
                <BookOpen className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-[#a89582]">Authentic Printed Edition</span>
                <span className="font-semibold text-white group-hover:text-[#ecd078] transition-colors text-xs sm:text-sm">
                  8 Original Cards (HD) →
                </span>
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* Search & Dietary Filters Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10 space-y-4"
        >
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a89582]" />
              <input
                id="menu-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coffee, pizza, pasta, fries..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#18110b]/90 backdrop-blur-md border border-white/10 text-sm text-white placeholder-[#7d6f61] focus:outline-none focus:border-[#d4af37] transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#a89582] hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Dietary Tags */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <button
                onClick={() => setDietaryFilter('all')}
                className={`px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                  dietaryFilter === 'all'
                    ? 'bg-[#d4af37] text-black border-[#d4af37] font-bold shadow-md shadow-[#d4af37]/20 scale-105'
                    : 'bg-[#18110b] text-[#ded3c5] border-white/10 hover:border-white/20'
                }`}
              >
                All Items
              </button>

              <button
                onClick={() => setDietaryFilter('veg')}
                className={`px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                  dietaryFilter === 'veg'
                    ? 'bg-emerald-600 text-white border-emerald-500 font-bold shadow-md shadow-emerald-500/20 scale-105'
                    : 'bg-[#18110b] text-emerald-400 border-white/10 hover:border-emerald-500/40'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Pure Veg Only
              </button>

              <button
                onClick={() => setDietaryFilter('non-veg')}
                className={`px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                  dietaryFilter === 'non-veg'
                    ? 'bg-rose-700 text-white border-rose-600 font-bold shadow-md shadow-rose-600/20 scale-105'
                    : 'bg-[#18110b] text-rose-400 border-white/10 hover:border-rose-500/40'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                Non-Veg
              </button>

              <button
                onClick={() => setDietaryFilter('bestsellers')}
                className={`px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                  dietaryFilter === 'bestsellers'
                    ? 'bg-amber-600 text-white border-amber-500 font-bold shadow-md shadow-amber-500/20 scale-105'
                    : 'bg-[#18110b] text-amber-300 border-white/10 hover:border-amber-400/40'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-amber-300" />
                Bestsellers
              </button>

              <button
                onClick={() => setDietaryFilter('special')}
                className={`px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                  dietaryFilter === 'special'
                    ? 'bg-purple-700 text-white border-purple-500 font-bold shadow-md shadow-purple-600/20 scale-105'
                    : 'bg-[#18110b] text-purple-300 border-white/10 hover:border-purple-400/40'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                Chef's Special
              </button>
            </div>
          </div>

          {/* Category Tabs Scrollable */}
          <div className="overflow-x-auto pb-2 scrollbar-none">
            <div className="flex items-center gap-2.5 min-w-max">
              {MENU_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <motion.button
                    key={cat.id}
                    id={`cat-btn-${cat.id}`}
                    onClick={() => setSelectedCategory(cat.id)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center gap-2 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b8860b] text-black font-bold shadow-lg shadow-[#d4af37]/25'
                        : 'bg-[#18110b]/90 backdrop-blur-md text-[#ded3c5] hover:text-white hover:bg-[#241a12] border border-[#d4af37]/20 hover:border-[#d4af37]/50'
                    }`}
                  >
                    <span>{cat.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Menu Items Grid with AnimatePresence */}
        {filteredItems.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-[#150f0b]/80 backdrop-blur-md rounded-2xl border border-white/10 p-8"
          >
            <Utensils className="w-12 h-12 text-[#6e5d4f] mx-auto mb-3" />
            <p className="text-base font-semibold text-white">No menu items found</p>
            <p className="text-xs text-[#a89582] mt-1">Try clearing your search query or dietary filters.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('all');
                setSelectedCategory('all');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#d4af37] text-black font-semibold text-xs cursor-pointer hover:bg-[#e5c158] transition-colors"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => {
                const countInCart = cartItemsMap[item.id] || 0;
                const isJustAdded = addedItemEffect === item.id;

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    key={item.id}
                    id={`menu-item-${item.id}`}
                    className="rounded-2xl bg-[#16100b]/85 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/65 transition-all duration-300 overflow-hidden flex flex-col group hover:shadow-2xl hover:shadow-[#d4af37]/15 h-full relative"
                  >
                    {/* Item Image Header */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#1f1712]">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#16100b] via-transparent to-black/40" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex items-center gap-2 flex-wrap">
                        {/* Veg / Non-Veg Indicator */}
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center border bg-black/80 backdrop-blur-sm shadow-md ${
                            item.isVeg ? 'border-emerald-500' : 'border-rose-500'
                          }`}
                          title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                        >
                          <span
                            className={`w-2.5 h-2.5 rounded-full ${
                              item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          />
                        </span>

                        {item.isAvailable === false && (
                          <span className="px-2.5 py-0.5 rounded-full bg-rose-900/90 backdrop-blur-sm text-white text-[10px] font-bold flex items-center gap-1 shadow-md border border-rose-500/40">
                            <Ban className="w-3 h-3" /> Sold Out
                          </span>
                        )}

                        {item.isBestseller && (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/90 backdrop-blur-sm text-black text-[10px] font-bold flex items-center gap-1 shadow-md">
                            <Flame className="w-3 h-3" /> Bestseller
                          </span>
                        )}

                        {item.isChefSpecial && (
                          <span className="px-2.5 py-0.5 rounded-full bg-purple-600/90 backdrop-blur-sm text-white text-[10px] font-bold flex items-center gap-1 shadow-md">
                            <Sparkles className="w-3 h-3" /> Chef's Special
                          </span>
                        )}
                      </div>

                      {/* Spicy indicator & Owner Quick Edit */}
                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        {isOwnerAuthenticated && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenOwnerPortal();
                            }}
                            className="px-2 py-0.5 rounded-full bg-[#d4af37] text-black text-[10px] font-bold shadow-md hover:bg-[#e5c158] transition-colors cursor-pointer"
                            title="Edit this item in Owner Portal"
                          >
                            Edit ⚡
                          </button>
                        )}
                        {item.spicyLevel && item.spicyLevel > 0 ? (
                          <span className="px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-sm text-[10px] text-rose-400 border border-rose-500/30">
                            {'🌶️'.repeat(item.spicyLevel)}
                          </span>
                        ) : null}
                      </div>

                      {/* Price Tag Overlay */}
                      <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-black/85 backdrop-blur-md border border-[#d4af37]/45 text-[#d4af37] font-bold text-sm shadow-lg">
                        ₹{item.price}
                      </div>
                    </div>

                    {/* Content Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-base font-bold text-white group-hover:text-[#ecd078] transition-colors leading-snug font-serif">
                            {item.name}
                          </h3>
                        </div>
                        {item.marathiName && (
                          <p className="text-xs text-[#baa998] font-luxury italic mt-0.5 font-medium">
                            {item.marathiName}
                          </p>
                        )}
                        <p className="text-xs text-[#c4b5a5] mt-2 line-clamp-2 leading-relaxed font-light">
                          {item.description}
                        </p>
                      </div>

                      {/* Bottom Action Footer */}
                      <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                        <div className="text-xs text-[#a89582]">
                          {item.isAvailable === false ? (
                            <span className="text-rose-400 font-medium">Temporarily unavailable</span>
                          ) : countInCart > 0 ? (
                            <span className="text-emerald-400 font-semibold flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" />
                              {countInCart} in order
                            </span>
                          ) : (
                            <span className="text-[#a89582]">Freshly prepared</span>
                          )}
                        </div>

                        {item.isAvailable === false ? (
                          <span className="px-3 py-1.5 rounded-xl bg-rose-950/40 border border-rose-700/30 text-rose-300 text-xs font-medium cursor-not-allowed">
                            Sold Out
                          </span>
                        ) : (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.94 }}
                            id={`add-to-cart-${item.id}`}
                            onClick={() => handleAddWithFeedback(item)}
                            className={`px-3.5 py-1.5 rounded-xl font-semibold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md ${
                              isJustAdded
                                ? 'bg-emerald-500 text-black shadow-emerald-500/25 scale-105'
                                : countInCart > 0
                                ? 'bg-[#d4af37] text-black hover:bg-[#e5c158]'
                                : 'bg-[#221811] text-[#ded3c5] hover:text-black hover:bg-[#d4af37] border border-[#d4af37]/35'
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Added!
                              </>
                            ) : countInCart > 0 ? (
                              <>
                                <Plus className="w-3.5 h-3.5" /> Add More
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" /> Add to Order
                              </>
                            )}
                          </motion.button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Bottom Callout for Full Physical Menu Cards */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#1c140d]/90 via-[#241a12]/95 to-[#1a120c]/90 backdrop-blur-md border border-[#d4af37]/35 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-serif">
              Prefer the Authentic Printed Cafe Menu?
            </h3>
            <p className="text-xs sm:text-sm text-[#baa998] max-w-xl font-light">
              We have all 8 scanned original printed menu card pages uploaded directly from our cafe in Mohammed Wadi. View high resolution images with full dish details and combo pricing.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenMenuCards}
            className="shrink-0 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b8860b] text-black font-bold text-sm hover:brightness-110 shadow-xl shadow-[#d4af37]/25 transition-all cursor-pointer flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Open 8 Menu Cards Viewer</span>
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
};


