"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { useAuth } from "@/providers/AuthContext";
import { useCart } from "@/providers/CartContext";
import { AnimatePresence, motion } from "framer-motion";

export default function CheckoutPage() {
  const router = useRouter();
  const { user, addresses, selectAddress, addAddress, createOrder } = useAuth();
  const { cartItems, activeRestaurant, subtotal, deliveryFee, discount, total, clearCart, isCartReady } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [instructions, setInstructions] = useState("");
  const [isNewAddressOpen, setIsNewAddressOpen] = useState(false);
  const [newLabel, setNewLabel] = useState("");
  const [newLine1, setNewLine1] = useState("");
  const [newLine2, setNewLine2] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Only redirect AFTER cart is hydrated from localStorage — prevents false empty-cart redirect
  useEffect(() => {
    if (isCartReady && cartItems.length === 0 && !isPlacingOrder) {
      router.push("/discovery");
    }
  }, [isCartReady, cartItems, router, isPlacingOrder]);

  // Show loading spinner while cart is hydrating
  if (!isCartReady) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-3">
          <span className="material-symbols-outlined text-primary text-[40px] animate-spin">sync</span>
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Preparing Your Order...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0 && !isPlacingOrder) {
    return null;
  }

  const activeAddress = addresses.find((a) => a.active) || addresses[0];
  const isEliteUser = user?.tier === "Elite";
  const adjustedDeliveryFee = isEliteUser ? 0 : deliveryFee;
  const adjustedTotal = Math.max(0, subtotal + adjustedDeliveryFee - discount);

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLabel && newLine1 && newLine2) {
      addAddress(newLabel, newLine1, newLine2);
      setNewLabel("");
      setNewLine1("");
      setNewLine2("");
      setIsNewAddressOpen(false);
    }
  };

  const handlePlaceOrder = () => {
    if (!activeRestaurant) return;
    setIsPlacingOrder(true);

    setTimeout(() => {
      // Map cart items to order items
      const orderItems = cartItems.map((item) => ({
        name: item.name + (item.customizations ? ` (${item.customizations.size})` : ""),
        quantity: item.quantity,
        price: item.price,
      }));

      // Create order
      const orderObj = createOrder(activeRestaurant.name, orderItems, adjustedTotal);

      // Clear Cart
      clearCart();

      // Navigate to success
      router.push(`/orders/success?id=${orderObj.id}`);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <ShaderBackground />

      <main className="flex-grow pt-32 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto w-full">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-8">Secure Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Address, Payment, Instructions */}
          <div className="flex-grow space-y-12">
            {/* Delivery Address */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">location_on</span>
                  Delivery Address
                </h2>
                <button
                  onClick={() => setIsNewAddressOpen(true)}
                  className="text-primary font-body text-xs font-bold uppercase tracking-wider hover:underline"
                >
                  Add New
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    onClick={() => selectAddress(addr.id)}
                    className={`glass-card p-5 rounded-xl cursor-pointer border transition-all ${
                      addr.active
                        ? "border-primary-container/40 bg-surface-container-high/40 shadow-lg shadow-primary/5"
                        : "border-white/5 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className={`font-body text-xs font-bold uppercase tracking-wider ${
                          addr.active ? "text-primary" : "text-on-surface-variant"
                        }`}>
                          {addr.label}
                        </p>
                        <p className="font-body text-sm text-white mt-1.5">{addr.line1}</p>
                        <p className="font-body text-xs text-on-surface-variant mt-0.5">{addr.line2}</p>
                      </div>
                      <span className={`material-symbols-outlined text-[20px] ${
                        addr.active ? "text-primary" : "text-white/20"
                      }`}>
                        {addr.active ? "check_circle" : "circle"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Payment Method */}
            <section className="space-y-4">
              <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">payments</span>
                Payment Method
              </h2>

              <div className="space-y-3">
                {/* Credit Card */}
                <div
                  onClick={() => setPaymentMethod("card")}
                  className={`glass-card p-4 rounded-xl cursor-pointer border flex justify-between items-center transition-all ${
                    paymentMethod === "card"
                      ? "border-primary-container/40 bg-surface-container-high/40"
                      : "border-white/5 hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-[22px]">credit_card</span>
                    <div>
                      <p className="text-xs font-semibold text-white">Credit / Debit Card</p>
                      <p className="text-[10px] text-on-surface-variant mt-0.5">•••• •••• •••• 1989 • Exp 12/28</p>
                    </div>
                  </div>
                  <span className={`material-symbols-outlined text-[18px] ${
                    paymentMethod === "card" ? "text-primary" : "text-white/20"
                  }`}>
                    {paymentMethod === "card" ? "radio_button_checked" : "radio_button_unchecked"}
                  </span>
                </div>

                {/* Apple Pay */}
                <div
                  onClick={() => setPaymentMethod("apple")}
                  className={`glass-card p-4 rounded-xl cursor-pointer border flex justify-between items-center transition-all ${
                    paymentMethod === "apple"
                      ? "border-primary-container/40 bg-surface-container-high/40"
                      : "border-white/5 hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-[22px]">phone_iphone</span>
                    <div>
                      <p className="text-xs font-semibold text-white">Apple Pay</p>
                      <p className="text-[10px] text-on-surface-variant mt-0.5">Express checkout via Apple Wallet</p>
                    </div>
                  </div>
                  <span className={`material-symbols-outlined text-[18px] ${
                    paymentMethod === "apple" ? "text-primary" : "text-white/20"
                  }`}>
                    {paymentMethod === "apple" ? "radio_button_checked" : "radio_button_unchecked"}
                  </span>
                </div>

                {/* Loyalty Points */}
                {user && (
                  <div
                    onClick={() => setPaymentMethod("points")}
                    className={`glass-card p-4 rounded-xl cursor-pointer border flex justify-between items-center transition-all ${
                      paymentMethod === "points"
                        ? "border-primary-container/40 bg-surface-container-high/40"
                        : "border-white/5 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-[22px]">stars</span>
                      <div>
                        <p className="text-xs font-semibold text-white">Crimson Rewards Points</p>
                        <p className="text-[10px] text-on-surface-variant mt-0.5">
                          Use {user.points} points to waive ${(user.points / 100).toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <span className={`material-symbols-outlined text-[18px] ${
                      paymentMethod === "points" ? "text-primary" : "text-white/20"
                    }`}>
                      {paymentMethod === "points" ? "radio_button_checked" : "radio_button_unchecked"}
                    </span>
                  </div>
                )}
              </div>
            </section>

            {/* Delivery Instructions */}
            <section className="space-y-4">
              <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">assignment</span>
                Delivery Instructions
              </h2>
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                rows={3}
                placeholder="E.g., Leave at the door, call upon arrival, penthouse gate code is #483..."
                className="bg-surface-container border border-outline-variant rounded-xl p-4 text-xs text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-primary w-full resize-none"
              />
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="w-full lg:w-96 shrink-0">
            <div className="sticky top-28 space-y-4">
              <div className="glass-card rounded-2xl overflow-hidden border border-white/5">
                <div className="p-5 bg-white/[0.02] border-b border-white/5">
                  <h3 className="font-display font-semibold text-sm text-white">Order Summary</h3>
                </div>

                {/* Items Summary */}
                <div className="p-5 space-y-3 max-h-60 overflow-y-auto custom-scrollbar border-b border-white/5">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-start text-xs">
                      <div>
                        <span className="text-white font-semibold">
                          {item.quantity}x {item.name}
                        </span>
                        {item.customizations && (
                          <p className="text-[9px] text-on-surface-variant mt-0.5">
                            {item.customizations.size} • {item.customizations.spice}
                          </p>
                        )}
                      </div>
                      <span className="font-mono text-white/80">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing Details */}
                <div className="p-5 bg-white/[0.01] space-y-3">
                  <div className="flex justify-between text-on-surface-variant text-[11px]">
                    <span>Subtotal</span>
                    <span className="font-mono text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-primary text-[11px]">
                      <span>Discount</span>
                      <span className="font-mono">-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  {paymentMethod === "points" && user && (
                    <div className="flex justify-between text-tertiary text-[11px]">
                      <span>Loyalty Credit</span>
                      <span className="font-mono">-${Math.min(adjustedTotal, user.points / 100).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-on-surface-variant text-[11px]">
                    <span>Delivery Fee</span>
                    <span className="font-mono text-white">
                      {isEliteUser ? "$0.00" : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-xs pt-2 border-t border-white/5">
                    <span>Total</span>
                    <span className="font-mono text-primary">
                      $
                      {paymentMethod === "points" && user
                        ? Math.max(0, adjustedTotal - user.points / 100).toFixed(2)
                        : adjustedTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isPlacingOrder}
                    className="w-full bg-crimson crimson-glow text-white py-4 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
                  >
                    {isPlacingOrder ? (
                      <>
                        <span className="material-symbols-outlined animate-spin text-[16px]">sync</span>
                        Processing...
                      </>
                    ) : (
                      <>
                        Place Order
                        <span className="material-symbols-outlined text-[16px]">lock</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />

      {/* Add New Address Modal */}
      <AnimatePresence>
        {isNewAddressOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNewAddressOpen(false)}
              className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm flex items-center justify-center p-4"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-card rounded-2xl p-6 w-full max-w-md z-50 border border-white/10"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-display font-bold text-base text-white">Add Delivery Address</h3>
                <button
                  onClick={() => setIsNewAddressOpen(false)}
                  className="text-on-surface-variant hover:text-white transition-colors"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form onSubmit={handleAddAddressSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                    Label (e.g., Beach House, Gym)
                  </label>
                  <input
                    type="text"
                    required
                    value={newLabel}
                    onChange={(e) => setNewLabel(e.target.value)}
                    placeholder="E.g., BEACH HOUSE"
                    className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    required
                    value={newLine1}
                    onChange={(e) => setNewLine1(e.target.value)}
                    placeholder="E.g., 102 Marina Drive"
                    className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                    City, State, Zip
                  </label>
                  <input
                    type="text"
                    required
                    value={newLine2}
                    onChange={(e) => setNewLine2(e.target.value)}
                    placeholder="E.g., Apt 304, Gotham City"
                    className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-container text-white py-3 rounded-lg font-body text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all"
                >
                  Save Location
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
