import React from 'react';
import { motion } from 'motion/react';
import { CAFE_REVIEWS, CAFE_INFO } from '../data/cafeData';
import { Star, Sparkles, ThumbsUp, ExternalLink, ShieldCheck, Quote } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-transparent via-[#110d09]/80 to-transparent relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#d4af37]/7 blur-3xl -z-10 rounded-full pointer-events-none animate-pulse-subtle" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Google Score Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1e1711] border border-[#d4af37]/35 text-xs font-semibold text-[#d4af37] shadow-inner">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verified Customer Feedback</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-serif mt-2">
              Loved by <span className="gold-gradient-text italic">Pune's Cafe Enthusiasts</span>
            </h2>
            <p className="text-sm sm:text-base text-[#baa998] max-w-xl mt-2 font-light">
              See what students, remote workers, couples, and foodies near Mohammed Wadi and Handewadi have to say about their visits.
            </p>
          </motion.div>

          {/* Google Rating Showcase Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="p-6 sm:p-7 rounded-3xl bg-[#18110b]/90 backdrop-blur-md border border-[#d4af37]/45 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-[#d4af37]/75 transition-all">
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-1 text-[#d4af37] mb-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#d4af37]" />
                  ))}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-white font-serif">{CAFE_INFO.rating}</span>
                  <span className="text-xs text-[#baa998]">out of 5.0</span>
                </div>
                <p className="text-xs text-[#ded3c5] mt-1 font-light">
                  Based on <strong className="text-white font-semibold">{CAFE_INFO.reviewCount}+ Google Reviews</strong>
                </p>
              </div>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                id="google-reviews-external-btn"
                href={CAFE_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-[#241a12] hover:bg-[#322318] border border-[#d4af37]/40 hover:border-[#d4af37] text-xs font-semibold text-[#d4af37] flex items-center gap-2 transition-all cursor-pointer shrink-0 shadow-lg"
              >
                <span>View on Google</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </motion.a>
            </div>
          </motion.div>

        </div>

        {/* Rating Category Breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-12">
          {[
            { label: 'Coffee & Brews', score: '4.8 ★', desc: '100% Arabica Roast' },
            { label: 'Food & Pasta', score: '4.7 ★', desc: 'Authentic Italian sauces' },
            { label: 'Ambience & Lighting', score: '4.9 ★', desc: 'Aesthetic neon vibe' },
            { label: 'Value for Money', score: '4.8 ★', desc: '₹200–400 average' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="p-4 rounded-2xl bg-[#150f0a]/90 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/50 text-center h-full transition-colors"
            >
              <span className="text-sm font-bold text-[#d4af37] block font-serif">{item.score}</span>
              <span className="text-xs font-semibold text-white block mt-0.5">{item.label}</span>
              <span className="text-[10px] text-[#baa998]">{item.desc}</span>
            </motion.div>
          ))}
        </div>

        {/* Real Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAFE_REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              className="p-6 rounded-2xl bg-[#16100c]/90 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/65 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:shadow-2xl hover:shadow-[#d4af37]/15 h-full"
            >
              <div>
                {/* Header with Avatar & Stars */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${review.avatarBg} text-white font-bold text-sm flex items-center justify-center border border-white/20 shadow-md`}>
                      {review.author[0]}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#ecd078] transition-colors font-serif">
                        {review.author}
                      </h4>
                      <span className="text-[11px] text-[#baa998]">{review.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-[#d4af37]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#d4af37]" />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-[#ded3c5] leading-relaxed font-light italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Bottom Tag */}
              {review.tag && (
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#221810] text-[#d4af37] border border-[#d4af37]/30 font-medium">
                    {review.tag}
                  </span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Verified Dine-in
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};


