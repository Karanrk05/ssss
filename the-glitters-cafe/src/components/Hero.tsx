import React from 'react';
import { motion } from 'motion/react';
import { CAFE_INFO, CAFE_LOGO } from '../data/cafeData';
import { Sparkles, Star, MapPin, Clock, Phone, Utensils, Calendar, ChevronRight, CheckCircle2, Navigation, Coffee, Heart, Wifi, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onOpenReservation: () => void;
  onOpenMenuCards: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation, onOpenMenuCards }) => {
  const marqueeItems = [
    { icon: Coffee, text: "100% Arabica Artisanal Brews" },
    { icon: Sparkles, text: "Stone-Baked Crust Pizzas" },
    { icon: Heart, text: "Birthday & Party Celebration Corner" },
    { icon: Wifi, text: "High-Speed WiFi & Power Outlets" },
    { icon: Star, text: "Rated 4.5 ★ by 62+ Happy Pune Foodies" },
    { icon: ShieldCheck, text: "Pure & Fresh Ingredients Daily" },
  ];

  return (
    <section id="overview" className="relative min-h-[92vh] flex flex-col justify-between pt-8 pb-12 overflow-hidden">
      {/* Ambient background glows with subtle pulsing motion */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[550px] bg-gradient-to-tr from-[#d4af37]/18 via-[#8a6b18]/12 to-transparent blur-3xl -z-10 pointer-events-none rounded-full animate-pulse-subtle" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#c57d34]/12 blur-3xl -z-10 pointer-events-none rounded-full animate-float-slow" />
      <div className="absolute top-20 left-10 w-80 h-80 bg-[#422915]/25 blur-3xl -z-10 pointer-events-none rounded-full animate-float-reverse" />

      {/* Decorative radial overlay pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.05] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Brand & Copy */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
          >
            
            {/* Rating & Live Status Tag */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center flex-wrap gap-2.5 px-4 py-1.5 rounded-full bg-[#1e1711]/90 backdrop-blur-md border border-[#d4af37]/45 shadow-lg shadow-black/40"
            >
              <div className="w-5 h-5 rounded-full p-[1px] bg-gradient-to-br from-[#d4af37] to-[#8a6b18] shrink-0 overflow-hidden shadow-inner">
                <img
                  src={CAFE_LOGO}
                  alt="The Glitters Cafe Crest"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="flex items-center gap-1 text-[#d4af37] font-bold text-xs sm:text-sm">
                <Star className="w-4 h-4 fill-[#d4af37]" />
                {CAFE_INFO.rating}
              </span>
              <span className="text-[#a89582] text-xs">({CAFE_INFO.reviewCount}+ Google Reviews)</span>
              <span className="text-[#635345]">•</span>
              <span className="text-[#e8d8c8] text-xs font-medium">₹200–400/person</span>
              <span className="text-[#635345]">•</span>
              <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Open Now · 11:00 AM - 11:30 PM
              </span>
            </motion.div>

            {/* Main Heading with Luxury Typography */}
            <div className="space-y-2">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
              >
                The <span className="gold-gradient-text font-serif italic">Glitters</span> Cafe
              </motion.h1>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="flex items-center gap-3.5 pt-1"
              >
                <span className="text-2xl sm:text-3xl font-luxury text-[#ecd078] tracking-wide font-semibold italic">
                  थे ग्लिटर्स कैफे
                </span>
                <span className="h-5 w-[1.5px] bg-[#d4af37]/50"></span>
                <span className="text-xs sm:text-sm text-[#baa998] tracking-widest uppercase font-medium">
                  Mohammed Wadi · Pune
                </span>
              </motion.div>
            </div>

            {/* Tagline & Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="text-base sm:text-lg text-[#ded3c5] max-w-2xl leading-relaxed font-light"
            >
              Immerse yourself in handcrafted artisanal coffees, piping hot stone-baked pizzas, velvety pastas, and decadent desserts. An intimate boutique retreat with warm golden lighting and serene patio seating near <span className="text-white font-medium">Raheja Vistas Phase-3, Mohammed Wadi</span>.
            </motion.p>

            {/* Key Value Badges */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="flex flex-wrap gap-2.5 pt-1 text-xs sm:text-sm text-[#ded3c5]"
            >
              {["Dine-in", "Takeaway", "Home Delivery", "Free High-Speed WiFi"].map((badge, idx) => (
                <span 
                  key={idx} 
                  className="px-3.5 py-1.5 rounded-lg bg-[#1a130e]/80 backdrop-blur-sm border border-[#d4af37]/25 flex items-center gap-1.5 shadow-sm hover:border-[#d4af37]/60 transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37]" /> {badge}
                </span>
              ))}
            </motion.div>

            {/* Call to Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8 }}
              className="pt-3 flex flex-wrap gap-3.5 w-full sm:w-auto"
            >
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                id="hero-menu-cta"
                href="#menu"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b8860b] text-black font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xl shadow-[#d4af37]/20 hover:shadow-[#d4af37]/35 transition-all cursor-pointer"
              >
                <Utensils className="w-4 h-4" />
                <span>Explore Menu</span>
                <ChevronRight className="w-4 h-4" />
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                id="hero-reserve-cta"
                onClick={onOpenReservation}
                className="px-6 py-3.5 rounded-xl bg-[#1d1610] hover:bg-[#2a2018] text-[#f5efe6] font-semibold text-sm sm:text-base border border-[#d4af37]/45 hover:border-[#d4af37] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <Calendar className="w-4 h-4 text-[#d4af37]" />
                <span>Reserve a Table</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                id="hero-physical-cards-cta"
                onClick={onOpenMenuCards}
                className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#ded3c5] hover:text-white font-medium text-sm flex items-center justify-center gap-2 border border-white/15 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#d4af37]" />
                <span>Official Menu Cards (8)</span>
              </motion.button>
            </motion.div>

            {/* Micro Details Row */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#b8a796] w-full"
            >
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#f5efe6] block">Timings: 11:00 AM – 11:30 PM</span>
                  <span>Daily (Dine-in, Takeaway & Delivery)</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#f5efe6] block">Mohammed Wadi, Pune</span>
                  <span>Near Raheja Vistas Phase-3 (FWC6+PR)</span>
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Visual Showcase & Cafe Photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Glowing Ambient Ring */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#d4af37]/60 via-[#c57d34]/40 to-[#8a6b18]/50 rounded-3xl blur-xl opacity-60 animate-pulse-subtle"></div>

              {/* Main Photo Card */}
              <motion.div 
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-2xl overflow-hidden bg-[#16100c] border border-[#d4af37]/35 shadow-2xl"
              >
                <div className="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden group">
                  <img
                    src="https://lh3.googleusercontent.com/gps-cs-s/AHRPTWmwqYP3ogafwFdDSZBhR-n0Dj4OnYfio1T_RYAlaingUdzZIQ8SJ-j7f-JKJ5OuQyxKV7aw0jcYjRn-Xiggfw-tnd8NTpMvKaVZonlZx3twOc3xmKKewC_4MpCa8IBgelti2T_H39gpUtj3=w1200"
                    alt="The Glitters Cafe Ambience Mohammed Wadi Pune"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c08] via-black/20 to-black/30" />
                  
                  {/* Floating Overlay Badge */}
                  <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#d4af37]/50 text-xs font-semibold text-[#d4af37] flex items-center gap-1.5 shadow-xl">
                    <Sparkles className="w-3.5 h-3.5 animate-spin text-[#d4af37]" style={{ animationDuration: '6s' }} />
                    <span>Real Ambience</span>
                  </div>

                  {/* Top Left Coffee Aroma Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#d4af37]/40 text-xs text-white font-medium flex items-center gap-2 shadow-lg">
                    <div className="relative flex items-center justify-center">
                      <Coffee className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span className="absolute -top-1.5 w-1 h-2 bg-[#d4af37]/80 rounded-full animate-steam" />
                    </div>
                    <span>Fresh Arabica</span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="p-3.5 rounded-xl bg-black/85 backdrop-blur-md border border-[#d4af37]/25 shadow-xl">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full p-[1px] bg-gradient-to-br from-[#f3e5ab] to-[#d4af37] shrink-0 overflow-hidden shadow-md">
                            <img
                              src={CAFE_LOGO}
                              alt="The Glitters Cafe"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover rounded-full"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-white font-serif">The Glitters Cafe</p>
                            <p className="text-xs text-[#c4b5a5]">Near Raheja Vistas Phase-3, Pune</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-xs px-2.5 py-1 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/40 text-[#d4af37] font-bold shadow-inner">
                            4.5 ⭐
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom interactive shortcuts inside card */}
                <div className="p-4 bg-[#140e0a] grid grid-cols-2 gap-2.5 border-t border-[#d4af37]/20">
                  <a
                    id="hero-call-now-btn"
                    href={`tel:${CAFE_INFO.phone}`}
                    className="py-2.5 px-3 rounded-lg bg-[#1f1711] hover:bg-[#2a1f17] border border-[#d4af37]/25 text-xs text-[#ded3c5] hover:text-white flex items-center justify-center gap-1.5 transition-all font-medium hover:border-[#d4af37]/50"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Call 095795 40603</span>
                  </a>

                  <a
                    id="hero-directions-btn"
                    href={CAFE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-lg bg-[#d4af37]/15 hover:bg-[#d4af37]/25 border border-[#d4af37]/40 text-xs text-[#ecd078] flex items-center justify-center gap-1.5 transition-all font-semibold hover:text-white"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Get Directions</span>
                  </a>
                </div>

              </motion.div>

              {/* Floating review card */}
              <motion.div 
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:block absolute -bottom-6 -left-6 bg-[#1a120b]/95 backdrop-blur-md p-4 rounded-xl border border-[#d4af37]/45 shadow-2xl max-w-[250px]"
              >
                <div className="flex items-center gap-1 text-[#d4af37] text-xs mb-1">
                  {"★".repeat(5)}
                </div>
                <p className="text-[11px] text-[#ded3c5] line-clamp-2 italic font-luxury text-sm">
                  "Awesome cold coffee, delicious pasta & great vibe for chilling with friends!"
                </p>
                <span className="text-[10px] text-[#baa998] font-medium block mt-1">
                  — Verified Google Local Guide
                </span>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Infinite Animated Marquee Ribbon */}
      <div className="w-full mt-10 overflow-hidden border-y border-[#d4af37]/20 bg-[#120d09]/70 backdrop-blur-md py-3">
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm text-[#ded3c5] font-medium whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-2.5 px-3">
                <span className="w-6 h-6 rounded-full bg-[#1f1710] border border-[#d4af37]/35 flex items-center justify-center text-[#d4af37]">
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="tracking-wide text-[#e8d8c8]">{item.text}</span>
                <span className="text-[#d4af37]/40 pl-4">✦</span>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
};

