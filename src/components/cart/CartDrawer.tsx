"use client";

import React, { useState } from "react";
import { useCart } from "@/providers/CartContext";
import { useAuth } from "@/providers/AuthContext";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const {
    cartItems,
    activeRestaurant,
    couponCode,
    discount,
    subtotal,
    deliveryFee,
    total,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const { user } = useAuth();

  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError("");
    const success = applyCoupon(promoInput);
    if (success) {
      setPromoInput("");
    } else {
      setPromoError("Invalid promo code. Try WELCOME10 or EPICURE50.");
    }
  };

  // Elite tier waives delivery fee
  const isEliteUser = user?.tier === "Elite";
  const adjustedDeliveryFee = isEliteUser ? 0 : deliveryFee;
  const adjustedTotal = Math.max(0, subtotal + adjustedDeliveryFee - discount);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />

          {/* Drawer Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] bg-background border-l border-white/10 z-50 flex flex-col shadow-2xl h-full"
          >
            {/* Header */}
            <div className="p-6 bg-white/5 border-b border-white/10 flex justify-between items-center shrink-0">
              <h3 className="font-display font-semibold text-lg text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">shopping_bag</span>
                Your Shopping Bag
              </h3>
              <div className="flex items-center gap-4">
                <span className="bg-primary-container text-white px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                  {cartItems.reduce((acc, i) => acc + i.quantity, 0)} Items
                </span>
                <button onClick={onClose} className="text-on-surface-variant hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <span className="material-symbols-outlined text-[64px] text-white/10">shopping_cart</span>
                  <div>
                    <h4 className="font-display font-semibold text-white">Your bag is empty</h4>
                    <p className="text-xs text-on-surface-variant max-w-xs mt-1">
                      Explore the city's finest restaurants and add items to your menu to begin.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="bg-white/5 border border-white/10 text-white font-body text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-lg hover:bg-white/10 transition-all mt-4"
                  >
                    Start Exploring
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-[10px] text-white/50 uppercase tracking-widest font-semibold border-b border-white/5 pb-2">
                    Ordering from {activeRestaurant?.name}
                  </p>
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="glass-card p-4 rounded-xl flex gap-4 border border-white/5 hover:border-white/10 transition-all"
                    >
                      {item.image && (
                        <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-surface-container-low border border-white/5">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h5 className="font-display text-xs font-semibold text-white leading-normal">
                              {item.name}
                            </h5>
                            <span className="font-mono text-xs text-primary font-bold">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                          {item.customizations && (
                            <p className="text-[10px] text-on-surface-variant mt-1 leading-normal">
                              Size: {item.customizations.size} • Spice: {item.customizations.spice}
                              {item.customizations.addons.length > 0 &&
                                ` • Add-ons: ${item.customizations.addons.join(", ")}`}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 border border-white/15 rounded-lg px-2 py-0.5 bg-obsidian">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="text-on-surface-variant hover:text-primary transition-colors leading-none"
                            >
                              <span className="material-symbols-outlined text-[16px] align-middle">remove</span>
                            </button>
                            <span className="font-mono text-xs font-bold text-white align-middle px-1">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="text-on-surface-variant hover:text-primary transition-colors leading-none"
                            >
                              <span className="material-symbols-outlined text-[16px] align-middle">add</span>
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-[10px] text-crimson font-bold uppercase hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Calculations & Checkout */}
            {cartItems.length > 0 && (
              <div className="shrink-0 bg-surface-container-low border-t border-white/10 p-6 space-y-4">
                {/* Promo Code Input */}
                {couponCode ? (
                  <div className="bg-primary-container/10 border border-primary-container/20 rounded-xl p-3 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-bold text-primary uppercase">PROMO APPLIED</p>
                      <p className="text-xs text-white mt-0.5">
                        {couponCode === "EPICURE50" ? "50% Gourmet Discount" : "10% Welcome Discount"}
                      </p>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-white/40 hover:text-crimson transition-colors font-bold text-[10px] uppercase border border-white/15 px-2 py-1 rounded"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="ENTER PROMO CODE"
                        className="bg-obsidian border border-outline-variant rounded-lg px-3 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-primary w-full uppercase tracking-wider"
                      />
                      <button
                        type="submit"
                        className="bg-white/5 border border-white/10 text-white hover:bg-white/10 px-4 py-2 rounded-lg font-body text-[11px] font-bold uppercase tracking-wider transition-all"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-[10px] text-crimson font-semibold leading-normal">{promoError}</p>}
                  </form>
                )}

                {/* Subtotals & Calculations */}
                <div className="space-y-2 border-b border-white/5 pb-3">
                  <div className="flex justify-between text-on-surface-variant text-xs">
                    <span>Subtotal</span>
                    <span className="font-mono text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-primary text-xs">
                      <span>Discount</span>
                      <span className="font-mono">-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-on-surface-variant text-xs">
                    <div className="flex items-center gap-1">
                      <span>Delivery Fee</span>
                      {isEliteUser && (
                        <span className="text-[9px] bg-tertiary/20 text-tertiary px-1 rounded uppercase font-bold">
                          Waived
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-white">
                      {isEliteUser ? "$0.00" : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between text-white font-bold items-center py-1">
                  <span className="font-display text-sm font-semibold uppercase tracking-wider">Total</span>
                  <span className="font-display text-lg text-primary">${adjustedTotal.toFixed(2)}</span>
                </div>

                {/* Elite Membership Waiver Callout */}
                {isEliteUser && (
                  <div className="glass-card p-3 rounded-xl flex items-center gap-3 border border-tertiary/20 bg-tertiary/5">
                    <span className="material-symbols-outlined text-tertiary text-[20px]">verified</span>
                    <div>
                      <p className="font-display font-semibold text-[10px] text-white uppercase tracking-wider">
                        Elite Member Perk
                      </p>
                      <p className="text-[10px] text-on-surface-variant leading-tight">
                        Concierge delivery fee waived for Bruce Wayne.
                      </p>
                    </div>
                  </div>
                )}

                {/* Checkout Button */}
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="w-full bg-primary-container text-white py-4 rounded-xl font-display font-semibold text-sm flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-primary-container/20 text-center uppercase tracking-wider"
                >
                  Checkout Now
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
