import React from 'react';
import { motion } from 'motion/react';
import { CAFE_INFO } from '../data/cafeData';
import { Star, IndianRupee, MapPin, Clock, Wifi, Sparkles } from 'lucide-react';

export const QuickHighlights: React.FC = () => {
  const highlights = [
    {
      id: "stat-rating",
      icon: Star,
      iconColor: "text-[#d4af37]",
      title: "4.5 / 5.0 Google Rating",
      subtitle: "62+ verified local reviews",
      description: "Loved for warm ambiance, signature brews & delicious Italian pastas."
    },
    {
      id: "stat-pricing",
      icon: IndianRupee,
      iconColor: "text-amber-400",
      title: "₹200–400 Per Person",
      subtitle: "Reported by 32+ visitors",
      description: "Gourmet cafe quality at student & family friendly budget pricing."
    },
    {
      id: "stat-hours",
      icon: Clock,
      iconColor: "text-emerald-400",
      title: "Open Daily till 11:30 PM",
      subtitle: "11:00 AM – 11:30 PM",
      description: "Late night coffee runs, evening hangouts & cozy dinner dates."
    },
    {
      id: "stat-location",
      icon: MapPin,
      iconColor: "text-rose-400",
      title: "Raheja Vistas Phase-3",
      subtitle: "Mohammed Wadi, Pune",
      description: "Conveniently located with easy parking & breezy outdoor patio."
    }
  ];

  return (
    <section className="py-12 bg-[#120d09]/60 backdrop-blur-md relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.02 }}
                id={item.id}
                className="h-full p-5 sm:p-6 rounded-2xl bg-[#18110b]/85 backdrop-blur-md border border-[#d4af37]/25 hover:border-[#d4af37]/70 transition-all duration-300 group hover:shadow-2xl hover:shadow-[#d4af37]/15 relative overflow-hidden"
              >
                {/* Micro accent corner shine */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#d4af37]/10 via-transparent to-transparent rounded-bl-full pointer-events-none" />

                <div className="flex items-center gap-3.5 mb-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#251a11] border border-[#d4af37]/35 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#2e2014] transition-all shadow-md">
                    <Icon className={`w-5 h-5 ${item.iconColor}`} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white group-hover:text-[#ecd078] transition-colors font-serif">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#d4af37]/90 font-medium">{item.subtitle}</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#c4b5a5] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};


