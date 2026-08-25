import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CAFE_INFO } from '../data/cafeData';
import { MapPin, Phone, Clock, MessageCircle, Navigation, Copy, Check, ExternalLink, Sparkles, Car, Compass } from 'lucide-react';

export const LocationAndContact: React.FC = () => {
  const [copiedPlusCode, setCopiedPlusCode] = useState(false);

  const handleCopyPlusCode = () => {
    navigator.clipboard.writeText(CAFE_INFO.plusCode);
    setCopiedPlusCode(true);
    setTimeout(() => setCopiedPlusCode(false), 2000);
  };

  return (
    <section id="location" className="py-24 bg-gradient-to-b from-transparent via-[#120d09]/80 to-transparent relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-[#d4af37]/7 blur-3xl -z-10 rounded-full pointer-events-none animate-pulse-subtle" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1e1711] border border-[#d4af37]/35 text-xs font-semibold text-[#d4af37] mb-3 shadow-inner">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Visit Us in Pune</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-serif">
              Location & <span className="gold-gradient-text italic">Directions</span>
            </h2>
            <p className="text-sm sm:text-base text-[#baa998] mt-2 font-light">
              Located right near Raheja Vistas Phase-3 in Mohammed Wadi, easily accessible from Hadapsar, Undri, and NIBM.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Address, Phone, Plus Code & Landmark Guides */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* Main Info Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#18110b]/90 backdrop-blur-md border border-[#d4af37]/35 shadow-2xl space-y-5">
              
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#2a1f16] text-[#d4af37] border border-[#d4af37]/35 shrink-0 mt-0.5 shadow-md">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                    Address
                  </span>
                  <p className="text-sm font-semibold text-white leading-snug font-serif">
                    {CAFE_INFO.address}
                  </p>
                  <p className="text-xs text-[#baa998] font-light">
                    Landmark: {CAFE_INFO.landmark}
                  </p>
                </div>
              </div>

              {/* Plus Code with Copy */}
              <div className="p-3.5 rounded-2xl bg-[#120d09] border border-white/5 flex items-center justify-between shadow-inner">
                <div className="flex items-center gap-2.5">
                  <Compass className="w-4 h-4 text-[#d4af37]" />
                  <div>
                    <span className="text-[10px] text-[#7d6f61] block uppercase tracking-wider">Google Plus Code</span>
                    <span className="text-xs font-mono font-bold text-white tracking-wide">{CAFE_INFO.plusCode}</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  id="copy-plus-code-btn"
                  onClick={handleCopyPlusCode}
                  className="px-3.5 py-1.5 rounded-xl bg-[#221810] hover:bg-[#322318] text-xs text-[#ded3c5] border border-white/10 hover:border-[#d4af37] flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                >
                  {copiedPlusCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>Copy Code</span>
                    </>
                  )}
                </motion.button>
              </div>

              {/* Timings */}
              <div className="flex items-start gap-3.5 pt-2 border-t border-white/5">
                <div className="p-2.5 rounded-xl bg-[#2a1f16] text-[#d4af37] border border-[#d4af37]/35 shrink-0 mt-0.5 shadow-md">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                    Operating Hours
                  </span>
                  <p className="text-sm font-semibold text-white font-serif">
                    {CAFE_INFO.openingHours.days}
                  </p>
                  <p className="text-xs text-emerald-400 font-medium mt-0.5 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    {CAFE_INFO.openingHours.time} (Open Now)
                  </p>
                </div>
              </div>

              {/* Phone & Contact */}
              <div className="flex items-start gap-3.5 pt-2 border-t border-white/5">
                <div className="p-2.5 rounded-xl bg-[#2a1f16] text-[#d4af37] border border-[#d4af37]/35 shrink-0 mt-0.5 shadow-md">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                    Direct Phone / WhatsApp
                  </span>
                  <p className="text-sm font-bold text-white font-serif">
                    <a href={`tel:${CAFE_INFO.phone}`} className="hover:text-[#d4af37] transition-colors">
                      {CAFE_INFO.phoneFormatted}
                    </a>
                  </p>
                  <p className="text-xs text-[#baa998] font-light">
                    Available for takeaway, table booking & enquiries
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3 pt-3">
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  id="location-call-btn"
                  href={`tel:${CAFE_INFO.phone}`}
                  className="py-3 px-4 rounded-xl bg-[#221810] hover:bg-[#302117] border border-[#d4af37]/35 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
                >
                  <Phone className="w-4 h-4 text-[#d4af37]" />
                  <span>Call Us</span>
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  id="location-whatsapp-btn"
                  href={`https://wa.me/${CAFE_INFO.whatsapp}?text=Hi%20The%20Glitters%20Cafe,%20I%20have%20an%20enquiry.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </motion.a>
              </div>

            </div>

            {/* Travel Time Guide from Nearby Areas */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#16100c]/90 backdrop-blur-md border border-white/10 space-y-3">
              <h4 className="text-xs font-bold text-[#d4af37] uppercase tracking-wider flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5" />
                <span>Nearby Driving Times</span>
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs text-[#baa998]">
                <div className="p-2.5 rounded-xl bg-[#110c08] border border-white/5">
                  <span className="font-semibold text-white block">Raheja Vistas Phase-3</span>
                  <span className="text-[11px] text-[#d4af37] font-medium">1 min walk</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#110c08] border border-white/5">
                  <span className="font-semibold text-white block">Handewadi Chowk</span>
                  <span className="text-[11px] text-[#d4af37] font-medium">2-3 mins</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#110c08] border border-white/5">
                  <span className="font-semibold text-white block">Undri / NIBM Road</span>
                  <span className="text-[11px] text-[#d4af37] font-medium">5-8 mins</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#110c08] border border-white/5">
                  <span className="font-semibold text-white block">Hadapsar / Magarpatta</span>
                  <span className="text-[11px] text-[#d4af37] font-medium">10-12 mins</span>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Google Maps Embed & Direction CTA */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <div className="relative rounded-3xl overflow-hidden bg-[#18110b] border border-[#d4af37]/40 shadow-2xl h-[440px] sm:h-[500px]">
              
              {/* Responsive Google Maps iFrame */}
              <iframe
                title="The Glitters Cafe Google Map Location"
                src="https://maps.google.com/maps?q=The+Glitters+Cafe+near+RAHEJA+VISTAS+PHASE-3+Autadwadi+Handewadi+Mohammed+Wadi+Pune+Maharashtra+411060&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(90%) brightness(95%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />

              {/* Floating Google Maps Directions Overlay */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-black/90 backdrop-blur-md border border-[#d4af37]/35 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xl">
                <div className="text-center sm:text-left">
                  <p className="text-sm font-bold text-white font-serif">Open in Google Maps Navigation</p>
                  <p className="text-xs text-[#baa998]">Get turn-by-turn live traffic directions</p>
                </div>

                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  id="open-google-maps-cta"
                  href={CAFE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b8860b] text-black font-bold text-xs flex items-center gap-2 hover:brightness-110 shadow-xl shadow-[#d4af37]/25 cursor-pointer transition-all shrink-0"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Start Navigation</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </motion.a>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};


