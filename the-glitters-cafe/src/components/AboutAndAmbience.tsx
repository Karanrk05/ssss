import React from 'react';
import { motion } from 'motion/react';
import { CAFE_INFO, CAFE_LOGO } from '../data/cafeData';
import { Sparkles, Wifi, Zap, Coffee, Gamepad2, Heart, Flame, Car, CheckCircle, Award } from 'lucide-react';

export const AboutAndAmbience: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Wifi,
    Zap,
    Coffee,
    Gamepad2,
    Sparkles,
    Heart,
    Flame,
    Car
  };

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#120d09]/80 via-black/50 to-[#120d09]/80 backdrop-blur-sm relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-0 w-[550px] h-[550px] bg-[#d4af37]/8 blur-3xl -z-10 rounded-full pointer-events-none animate-pulse-subtle" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-[#c57d34]/8 blur-3xl -z-10 rounded-full pointer-events-none animate-float-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center mb-20">
          
          {/* Left Column: Cafe Philosophy */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1f1610] border border-[#d4af37]/35 text-xs font-semibold text-[#d4af37] shadow-inner">
              <div className="w-5 h-5 rounded-full p-[1px] bg-gradient-to-br from-[#f3e5ab] to-[#d4af37] shrink-0 overflow-hidden">
                <img
                  src={CAFE_LOGO}
                  alt="The Glitters Cafe"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span>About The Glitters Cafe · Our Story</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.18] font-serif">
              Where Cozy Coffee Vibes Meet <span className="gold-gradient-text italic">Gourmet Italian Bites</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#ded3c5] leading-relaxed font-light">
              <p>
                Nestled near <strong className="text-white font-semibold">Raheja Vistas Phase-3</strong> on Autadwadi Handewadi Road, <strong className="text-[#ecd078] font-semibold">The Glitters Cafe (थे ग्लिटर्स कैफे)</strong> was born with a passionate vision: to craft an ambient sanctuary where every cup of coffee sparkles and every meal creates a cherished memory.
              </p>
              <p>
                Whether you're catching up with friends under ambient neon lighting, finding a quiet corner to work remotely with high-speed WiFi, or celebrating birthdays with our sizzling brownie platters, we welcome you with warmth and unmatched taste.
              </p>
            </div>

            {/* Feature Checkpoints */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {[
                "100% Arabica Fresh Dark Roast",
                "Stone-Baked Handcrafted Pizzas",
                "Pocket Friendly ₹200–400 Spend",
                "Open till 11:30 PM Late Night"
              ].map((text, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx, duration: 0.5 }}
                  className="flex items-center gap-2.5 text-xs sm:text-sm text-[#ded3c5]"
                >
                  <CheckCircle className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>{text}</span>
                </motion.div>
              ))}
            </div>

            {/* Micro Stats Row */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#d4af37]/20">
              <div className="text-center sm:text-left">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#d4af37] font-serif block">4.5★</span>
                <span className="text-[11px] text-[#baa998]">Google Rating</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="text-2xl sm:text-3xl font-extrabold text-white font-serif block">60+</span>
                <span className="text-[11px] text-[#baa998]">Menu Delights</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#ecd078] font-serif block">11:30 PM</span>
                <span className="text-[11px] text-[#baa998]">Open Till Late</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Composite Card */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden border border-[#d4af37]/35 shadow-2xl bg-[#1a130e] group"
              >
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80"
                  alt="Aesthetic Cafe Seating"
                  referrerPolicy="no-referrer"
                  className="w-full h-48 sm:h-56 object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="p-3.5 bg-[#17100b]/90 backdrop-blur-md">
                  <p className="text-xs font-semibold text-white font-serif">Aesthetic Neon Corners</p>
                  <p className="text-[11px] text-[#baa998]">Cozy Instagram-worthy seating</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden border border-white/15 shadow-xl bg-[#1a130e] group"
              >
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80"
                  alt="Barista Coffee Pour"
                  referrerPolicy="no-referrer"
                  className="w-full h-40 object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="p-3.5 bg-[#17100b]/90 backdrop-blur-md">
                  <p className="text-xs font-semibold text-white font-serif">Barista Craft</p>
                  <p className="text-[11px] text-[#baa998]">Fresh espresso & latte art</p>
                </div>
              </motion.div>
            </div>

            <div className="space-y-4 pt-6">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden border border-white/15 shadow-xl bg-[#1a130e] group"
              >
                <img
                  src="https://lh3.googleusercontent.com/gps-cs-s/AHRPTWmwqYP3ogafwFdDSZBhR-n0Dj4OnYfio1T_RYAlaingUdzZIQ8SJ-j7f-JKJ5OuQyxKV7aw0jcYjRn-Xiggfw-tnd8NTpMvKaVZonlZx3twOc3xmKKewC_4MpCa8IBgelti2T_H39gpUtj3=w800"
                  alt="The Glitters Cafe Exterior"
                  referrerPolicy="no-referrer"
                  className="w-full h-40 object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="p-3.5 bg-[#17100b]/90 backdrop-blur-md">
                  <p className="text-xs font-semibold text-white font-serif">Outdoor Patio</p>
                  <p className="text-[11px] text-[#baa998]">Breezy open-air dining</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden border border-[#d4af37]/35 shadow-2xl bg-[#1a130e] group"
              >
                <img
                  src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80"
                  alt="Sizzling Brownie Dessert"
                  referrerPolicy="no-referrer"
                  className="w-full h-48 sm:h-56 object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="p-3.5 bg-[#17100b]/90 backdrop-blur-md">
                  <p className="text-xs font-semibold text-white font-serif">Sizzling Desserts</p>
                  <p className="text-[11px] text-[#baa998]">Hot fudge brownie sizzlers</p>
                </div>
              </motion.div>
            </div>
          </div>

        </div>

        {/* Cafe Amenities Grid */}
        <div className="pt-12 border-t border-[#d4af37]/20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white font-serif">
              Tailored for <span className="gold-gradient-text italic">Every Cafe Moment</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#baa998] mt-2 font-light">
              Enjoy all modern boutique amenities whether you're working, socializing, or celebrating.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CAFE_INFO.amenities.map((amenity, idx) => {
              const IconComponent = iconMap[amenity.icon] || Coffee;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="h-full p-4 sm:p-5 rounded-2xl bg-[#18110b]/85 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/60 transition-all duration-300 group hover:shadow-xl hover:shadow-[#d4af37]/10"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#231810] border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] mb-3.5 group-hover:scale-110 group-hover:bg-[#2c1e14] transition-all shadow-md">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#ecd078] transition-colors font-serif">
                    {amenity.name}
                  </h4>
                  <p className="text-xs text-[#baa998] mt-1 leading-relaxed font-light">
                    {amenity.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};


