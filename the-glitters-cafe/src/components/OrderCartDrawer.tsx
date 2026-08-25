import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CAFE_INFO, CAFE_LOGO } from '../data/cafeData';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, ArrowRight, Utensils, Bike, PackageCheck, Sparkles } from 'lucide-react';

interface OrderCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onClearCart: () => void;
}

export const OrderCartDrawer: React.FC<OrderCartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onClearCart,
}) => {
  const [orderType, setOrderType] = useState<'takeaway' | 'delivery' | 'dinein'>('takeaway');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const packagingFee = orderType === 'takeaway' || orderType === 'delivery' ? 15 : 0;
  const deliveryFee = orderType === 'delivery' ? (subtotal > 499 ? 0 : 30) : 0;
  const grandTotal = subtotal + packagingFee + deliveryFee;

  const handleSendWhatsAppOrder = () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      alert('Please enter your Name and Phone Number to complete the order.');
      return;
    }

    let itemsList = cart
      .map(
        (c, idx) =>
          `${idx + 1}. *${c.item.name}* x ${c.quantity} = ₹${c.item.price * c.quantity}`
      )
      .join('\n');

    let text = `*New Order for The Glitters Cafe* ☕🍕\n\n` +
      `*Order Type:* ${orderType.toUpperCase()}\n` +
      `*Customer Name:* ${customerName}\n` +
      `*Phone:* ${customerPhone}\n`;

    if (orderType === 'dinein' && tableNumber) {
      text += `*Table Number:* ${tableNumber}\n`;
    }
    if (orderType === 'delivery' && deliveryAddress) {
      text += `*Delivery Address:* ${deliveryAddress}\n`;
    }
    if (specialNotes) {
      text += `*Special Instructions:* ${specialNotes}\n`;
    }

    text += `\n*--- ORDER ITEMS ---*\n${itemsList}\n\n` +
      `*Subtotal:* ₹${subtotal}\n` +
      (packagingFee > 0 ? `*Packaging:* ₹${packagingFee}\n` : '') +
      (deliveryFee > 0 ? `*Delivery Fee:* ₹${deliveryFee}\n` : '') +
      `*Grand Total:* ₹${grandTotal}\n\n` +
      `📍 *The Glitters Cafe, Mohammed Wadi, Pune* (+91 95795 40603)`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${CAFE_INFO.whatsapp}?text=${encoded}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="order-cart-drawer-overlay"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          />

          <motion.div
            id="order-cart-drawer-container"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="relative w-full max-w-md bg-[#16100c] border-l border-[#d4af37]/35 h-full flex flex-col justify-between shadow-2xl z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#120d09]">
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
                  <h3 className="text-lg font-bold text-white font-serif">Your Order</h3>
                  <p className="text-xs text-[#a89582]">
                    {cart.length} item{cart.length !== 1 ? 's' : ''} in cart · The Glitters Cafe
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={onClearCart}
                    className="text-xs text-rose-400 hover:text-rose-300 px-2 py-1 rounded-lg bg-rose-950/40 border border-rose-900/40 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#baa998] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Drawer Body */}
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#221810] border border-white/10 flex items-center justify-center text-[#6e5d4f] mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white font-serif">Your cart is empty</h4>
                <p className="text-xs text-[#baa998] mt-1 max-w-xs font-light">
                  Explore our artisanal coffees, pizzas, burgers, pastas, and desserts to add items.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="mt-6 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b8860b] text-black font-bold text-xs shadow-lg cursor-pointer"
                >
                  Explore Menu
                </motion.button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                
                {/* Order Mode Selection */}
                <div>
                  <label className="block text-xs font-semibold text-[#ded3c5] mb-2">
                    Select Order Type:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setOrderType('takeaway')}
                      className={`py-2.5 px-2 rounded-xl text-xs font-medium border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        orderType === 'takeaway'
                          ? 'bg-[#d4af37] text-black border-[#d4af37] font-bold shadow-md'
                          : 'bg-[#1e1610] text-[#ded3c5] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <PackageCheck className="w-4 h-4" />
                      <span>Takeaway</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setOrderType('delivery')}
                      className={`py-2.5 px-2 rounded-xl text-xs font-medium border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        orderType === 'delivery'
                          ? 'bg-[#d4af37] text-black border-[#d4af37] font-bold shadow-md'
                          : 'bg-[#1e1610] text-[#ded3c5] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <Bike className="w-4 h-4" />
                      <span>Delivery</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setOrderType('dinein')}
                      className={`py-2.5 px-2 rounded-xl text-xs font-medium border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        orderType === 'dinein'
                          ? 'bg-[#d4af37] text-black border-[#d4af37] font-bold shadow-md'
                          : 'bg-[#1e1610] text-[#ded3c5] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <Utensils className="w-4 h-4" />
                      <span>At Table</span>
                    </button>
                  </div>
                </div>

                {/* Cart Items List */}
                <div className="space-y-3">
                  {cart.map((cartItem) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={cartItem.item.id}
                      className="p-3 rounded-2xl bg-[#1c140e] border border-white/5 flex items-center justify-between gap-3 shadow-md"
                    >
                      <img
                        src={cartItem.item.image}
                        alt={cartItem.item.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-xl object-cover bg-[#2a1f16]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white truncate font-serif">
                          {cartItem.item.name}
                        </p>
                        <p className="text-[11px] text-[#d4af37] font-semibold">
                          ₹{cartItem.item.price} each
                        </p>
                      </div>

                      <div className="flex items-center gap-2 bg-[#120d09] border border-white/10 rounded-xl p-1">
                        <button
                          onClick={() =>
                            onUpdateQuantity(cartItem.item.id, cartItem.quantity - 1)
                          }
                          className="p-1 hover:text-rose-400 transition-colors cursor-pointer"
                          title="Decrease"
                        >
                          <Minus className="w-3 h-3 text-[#ded3c5]" />
                        </button>
                        <span className="text-xs font-bold text-white px-1 font-serif">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() =>
                            onUpdateQuantity(cartItem.item.id, cartItem.quantity + 1)
                          }
                          className="p-1 hover:text-[#d4af37] transition-colors cursor-pointer"
                          title="Increase"
                        >
                          <Plus className="w-3 h-3 text-[#ded3c5]" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-white min-w-[45px] text-right font-serif">
                        ₹{cartItem.item.price * cartItem.quantity}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Customer Details Form */}
                <div className="p-4 rounded-2xl bg-[#1a120b] border border-white/10 space-y-3">
                  <p className="text-xs font-bold text-[#d4af37] uppercase tracking-wider font-serif">
                    Customer Details
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your Name *"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#120d09] border border-white/10 text-xs text-white placeholder-[#7d6f61] focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        required
                        placeholder="Phone / WhatsApp *"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#120d09] border border-white/10 text-xs text-white placeholder-[#7d6f61] focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>
                  </div>

                  {orderType === 'dinein' && (
                    <div>
                      <input
                        type="text"
                        placeholder="Table Number (e.g. Table 4 / Outdoor 2)"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#120d09] border border-white/10 text-xs text-white placeholder-[#7d6f61] focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>
                  )}

                  {orderType === 'delivery' && (
                    <div>
                      <textarea
                        rows={2}
                        placeholder="Delivery Address near Mohammed Wadi / Raheja Vistas / Handewadi..."
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#120d09] border border-white/10 text-xs text-white placeholder-[#7d6f61] focus:outline-none focus:border-[#d4af37] resize-none"
                      />
                    </div>
                  )}

                  <div>
                    <input
                      type="text"
                      placeholder="Special instructions (e.g. less sugar, extra ketchup)"
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#120d09] border border-white/10 text-xs text-white placeholder-[#7d6f61] focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>
                </div>

              </div>
            )}

            {/* Drawer Footer & Bill Total */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-white/10 bg-[#120d09] space-y-3">
                <div className="space-y-1.5 text-xs text-[#baa998]">
                  <div className="flex justify-between">
                    <span>Items Subtotal:</span>
                    <span className="font-semibold text-white font-serif">₹{subtotal}</span>
                  </div>
                  {packagingFee > 0 && (
                    <div className="flex justify-between">
                      <span>Takeaway / Eco Packaging:</span>
                      <span className="text-white font-serif">₹{packagingFee}</span>
                    </div>
                  )}
                  {deliveryFee > 0 && (
                    <div className="flex justify-between">
                      <span>Delivery Fee:</span>
                      <span className="text-white font-serif">₹{deliveryFee}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-white/10 flex justify-between text-sm font-bold text-white">
                    <span>Grand Total:</span>
                    <span className="text-[#d4af37] text-base font-serif">₹{grandTotal}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  id="send-whatsapp-order-btn"
                  onClick={handleSendWhatsAppOrder}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 cursor-pointer transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Order to WhatsApp</span>
                </motion.button>
                <p className="text-[11px] text-center text-[#7d6f61]">
                  Instant direct connection with The Glitters Cafe kitchen!
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

