import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CAFE_INFO, CAFE_LOGO } from '../data/cafeData';
import { ReservationDetails } from '../types';
import { Calendar, Clock, Users, Sparkles, CheckCircle2, MessageCircle, Phone, X, HeartHandshake } from 'lucide-react';

interface TableReservationProps {
  isOpen?: boolean;
  onClose?: () => void;
  isModal?: boolean;
}

export const TableReservation: React.FC<TableReservationProps> = ({
  isOpen = false,
  onClose,
  isModal = false,
}) => {
  const [formData, setFormData] = useState<ReservationDetails>({
    fullName: '',
    phone: '',
    email: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 2,
    seatingArea: 'indoor-cozy',
    specialOccasion: 'Casual Coffee & Bites',
    notes: '',
  });

  const [bookingConfirmed, setBookingConfirmed] = useState<string | null>(null);

  if (isModal && !isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;

    const refId = `GLITTER-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingConfirmed(refId);
  };

  const handleSendWhatsApp = () => {
    const text = `*New Table Reservation Request* 🛎️\n` +
      `*Reference:* ${bookingConfirmed || 'GLITTER-RES'}\n` +
      `*Name:* ${formData.fullName}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Date:* ${formData.date}\n` +
      `*Time:* ${formData.time}\n` +
      `*Guests:* ${formData.guests} person(s)\n` +
      `*Seating Area:* ${formData.seatingArea}\n` +
      `*Occasion:* ${formData.specialOccasion}\n` +
      (formData.notes ? `*Special Notes:* ${formData.notes}\n` : '') +
      `\nSent via The Glitters Cafe Website`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${CAFE_INFO.whatsapp}?text=${encoded}`, '_blank');
  };

  const resetForm = () => {
    setBookingConfirmed(null);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      date: new Date().toISOString().split('T')[0],
      time: '19:00',
      guests: 2,
      seatingArea: 'indoor-cozy',
      specialOccasion: 'Casual Coffee & Bites',
      notes: '',
    });
    if (onClose) onClose();
  };

  const content = (
    <div className="w-full">
      {bookingConfirmed ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="text-center py-8 px-4 space-y-5"
        >
          <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs px-3 py-1 rounded-full bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 font-mono font-bold">
              ID: {bookingConfirmed}
            </span>
            <h3 className="text-2xl font-bold text-white mt-3 font-serif">
              Table Reservation Requested!
            </h3>
            <p className="text-sm text-[#ded3c5] max-w-md mx-auto mt-2 font-light">
              Thank you, <strong className="text-white">{formData.fullName}</strong>. We have received your booking for <strong className="text-white">{formData.guests} guests</strong> on <strong className="text-white">{formData.date} at {formData.time}</strong>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#18110b] border border-white/10 max-w-md mx-auto text-left text-xs space-y-2 text-[#baa998]">
            <p><strong className="text-[#f5efe6]">Location:</strong> {CAFE_INFO.shortAddress}</p>
            <p><strong className="text-[#f5efe6]">Seating Choice:</strong> {formData.seatingArea.replace('-', ' ')}</p>
            <p><strong className="text-[#f5efe6]">Occasion:</strong> {formData.specialOccasion}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2 max-w-md mx-auto">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleSendWhatsApp}
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm on WhatsApp</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={resetForm}
              className="px-5 py-3 rounded-xl bg-[#241a12] hover:bg-[#322318] text-[#ded3c5] font-semibold text-sm border border-white/10 cursor-pointer transition-all"
            >
              Done / Book Another
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-[#ded3c5] mb-1.5">
                Full Name *
              </label>
              <input
                id="res-name-input"
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#140f0a] border border-white/10 text-white placeholder-[#7d6f61] text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-semibold text-[#ded3c5] mb-1.5">
                Phone Number (WhatsApp) *
              </label>
              <input
                id="res-phone-input"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. 0987654321"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#140f0a] border border-white/10 text-white placeholder-[#7d6f61] text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Date */}
            <div>
              <label className="block text-xs font-semibold text-[#ded3c5] mb-1.5">
                Date *
              </label>
              <input
                id="res-date-input"
                type="date"
                required
                min={new Date().toISOString().split('T')[0]}
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#140f0a] border border-white/10 text-white text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
              />
            </div>

            {/* Time Slot */}
            <div>
              <label className="block text-xs font-semibold text-[#ded3c5] mb-1.5">
                Time Slot *
              </label>
              <select
                id="res-time-select"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#140f0a] border border-white/10 text-white text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
              >
                <option value="11:30">11:30 AM (Brunch)</option>
                <option value="13:00">01:00 PM (Lunch)</option>
                <option value="15:30">03:30 PM (Afternoon Coffee)</option>
                <option value="17:00">05:00 PM (Sunset / Work)</option>
                <option value="18:30">06:30 PM (Evening Hangout)</option>
                <option value="19:30">07:30 PM (Dinner Rush)</option>
                <option value="20:30">08:30 PM (Dinner & Dessert)</option>
                <option value="21:30">09:30 PM (Late Night Chill)</option>
                <option value="22:30">10:30 PM (Late Evening)</option>
              </select>
            </div>

            {/* Guests */}
            <div>
              <label className="block text-xs font-semibold text-[#ded3c5] mb-1.5">
                Guests *
              </label>
              <select
                id="res-guests-select"
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#140f0a] border border-white/10 text-white text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
              >
                <option value={1}>1 Person (Solo / Work)</option>
                <option value={2}>2 Persons (Cozy Date)</option>
                <option value={3}>3 - 4 Persons (Friends & Family)</option>
                <option value={6}>5 - 6 Persons (Group Hangout)</option>
                <option value={8}>7 - 8 Persons (Celebration)</option>
                <option value={12}>9 - 15 Persons (Party)</option>
                <option value={20}>15+ Persons (Private Booking)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Seating Area */}
            <div>
              <label className="block text-xs font-semibold text-[#ded3c5] mb-1.5">
                Seating Preference
              </label>
              <select
                id="res-seating-select"
                value={formData.seatingArea}
                onChange={(e) => setFormData({ ...formData, seatingArea: e.target.value as any })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#140f0a] border border-white/10 text-white text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
              >
                <option value="indoor-cozy">Cozy Indoor Neon Lounge</option>
                <option value="outdoor-patio">Breezy Outdoor Patio</option>
                <option value="work-corner">Quiet Work Corner (Near Power Sockets)</option>
                <option value="celebration-special">Birthday / Anniversary Special Table</option>
              </select>
            </div>

            {/* Occasion */}
            <div>
              <label className="block text-xs font-semibold text-[#ded3c5] mb-1.5">
                Occasion
              </label>
              <select
                id="res-occasion-select"
                value={formData.specialOccasion}
                onChange={(e) => setFormData({ ...formData, specialOccasion: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#140f0a] border border-white/10 text-white text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
              >
                <option value="Casual Coffee & Bites">Casual Coffee & Bites</option>
                <option value="Date Night">Date Night</option>
                <option value="Birthday Celebration">Birthday Celebration</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Remote Work / Study">Remote Work / Study Session</option>
                <option value="Friends Reunion">Friends Reunion</option>
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-[#ded3c5] mb-1.5">
              Special Requests / Dietary Notes (Optional)
            </label>
            <textarea
              id="res-notes-input"
              rows={2}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="e.g. Birthday cake arrangement, extra cozy corner, Jain food preference..."
              className="w-full px-3.5 py-2 rounded-xl bg-[#140f0a] border border-white/10 text-white placeholder-[#7d6f61] text-sm focus:outline-none focus:border-[#d4af37] transition-colors resize-none"
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            id="submit-reservation-btn"
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b8860b] text-black font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:brightness-110 shadow-lg shadow-[#d4af37]/20 transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Confirm Instant Reservation</span>
          </motion.button>
        </form>
      )}
    </div>
  );

  if (isModal) {
    return (
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg bg-[#18110b] border border-[#d4af37]/40 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full p-[1.5px] bg-gradient-to-br from-[#f3e5ab] via-[#d4af37] to-[#8a6b18] shrink-0 overflow-hidden shadow-md">
                    <img
                      src={CAFE_LOGO}
                      alt="The Glitters Cafe"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-serif">Reserve a Table</h3>
                    <p className="text-xs text-[#a89582]">The Glitters Cafe · Mohammed Wadi</p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#baa998] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {content}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    );
  }

  // In-page section view
  return (
    <section id="reservations" className="py-20 bg-gradient-to-b from-transparent via-[#120d09]/75 to-transparent relative">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#d4af37]/6 blur-3xl -z-10 rounded-full pointer-events-none animate-pulse-subtle" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#18110b]/90 backdrop-blur-md border border-[#d4af37]/40 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-black/50"
        >
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1f1610] border border-[#d4af37]/30 text-xs font-semibold text-[#d4af37] mb-2.5 shadow-inner">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Book in Advance</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-serif">
              Reserve Your Table at <span className="gold-gradient-text italic">The Glitters Cafe</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#baa998] mt-1.5 font-light">
              Skip the queue for date nights, work sessions, group hangouts, or birthday parties.
            </p>
          </div>

          {content}
        </motion.div>
      </div>
    </section>
  );
};

