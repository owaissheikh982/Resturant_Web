"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/providers/AuthContext";
import { useCart } from "@/providers/CartContext";
import { CartDrawer } from "../cart/CartDrawer";
import { AnimatePresence, motion } from "framer-motion";

const HeaderContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, addresses, selectAddress, logout } = useAuth();
  const { cartItems } = useCart();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync search input with URL search params
  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setSearchQuery(q);
  }, [searchParams]);

  // Notifications Mock Data
  const mockNotifications = [
    {
      id: "n-1",
      icon: "shopping_bag",
      title: "Order Placed Successfully",
      desc: "Your order from L'Artiste Culinaire is now being prepared.",
      time: "Just now",
      unread: true,
    },
    {
      id: "n-2",
      icon: "verified",
      title: "Points Credited",
      desc: "You earned 120 loyalty points from your last order.",
      time: "2 hours ago",
      unread: false,
    },
    {
      id: "n-3",
      icon: "celebration",
      title: "Elite Exclusive: 50% Off",
      desc: "Apply coupon EPICURE50 for 50% discount on your next order.",
      time: "1 day ago",
      unread: false,
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/discovery?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/discovery");
    }
  };

  const activeAddress = addresses.find((a) => a.active) || addresses[0];
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <header className="fixed top-0 w-full z-50 glass-nav border-b border-white/10 shadow-xl">
        <div className="flex justify-between items-center h-20 px-4 md:px-8 max-w-[1440px] mx-auto">
          {/* Brand & Left Navigation */}
          <div className="flex items-center gap-8 md:gap-12">
            <Link href="/" className="font-display text-2xl font-bold tracking-tighter text-primary">
              EPICURE
            </Link>
            <nav className="hidden md:flex gap-6 lg:gap-8">
              <Link
                href="/discovery"
                className="font-body text-xs font-bold uppercase tracking-widest text-on-surface hover:text-primary transition-colors"
              >
                Discover
              </Link>
              <Link
                href="/loyalty"
                className="font-body text-xs font-bold uppercase tracking-widest text-on-surface hover:text-primary transition-colors"
              >
                Membership
              </Link>
              <Link
                href="/support"
                className="font-body text-xs font-bold uppercase tracking-widest text-on-surface hover:text-primary transition-colors"
              >
                Support
              </Link>
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-4">
            {/* Search Input (Desktop) */}
            <form onSubmit={handleSearch} className="relative hidden lg:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cuisine, dishes, kitchens..."
                className="bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary-container w-48 xl:w-72 transition-all text-on-surface"
              />
            </form>

            {/* Location Selector */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsLocationOpen(!isLocationOpen);
                  setIsProfileOpen(false);
                  setIsNotificationOpen(false);
                }}
                className="flex items-center gap-1 text-on-surface font-body text-xs font-bold uppercase tracking-widest px-3 py-2 rounded-lg hover:bg-white/5 transition-all"
              >
                <span className="material-symbols-outlined text-[18px] text-primary">location_on</span>
                <span className="hidden sm:inline truncate max-w-[120px]">
                  {activeAddress ? activeAddress.label : "Location"}
                </span>
              </button>

              <AnimatePresence>
                {isLocationOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-72 glass-card rounded-xl p-4 z-50 text-left shadow-2xl"
                  >
                    <h4 className="font-display font-semibold text-sm text-white mb-2">Saved Addresses</h4>
                    <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                      {addresses.map((addr) => (
                        <div
                          key={addr.id}
                          onClick={() => {
                            selectAddress(addr.id);
                            setIsLocationOpen(false);
                          }}
                          className={`p-3 rounded-lg cursor-pointer transition-all border text-left ${
                            addr.active
                              ? "bg-primary-container/20 border-primary-container"
                              : "border-white/5 hover:bg-white/5"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className={`text-xs font-bold ${addr.active ? "text-primary" : "text-white"}`}>
                                {addr.label}
                              </p>
                              <p className="text-xs text-on-surface mt-1">{addr.line1}</p>
                              <p className="text-[10px] text-on-surface-variant">{addr.line2}</p>
                            </div>
                            {addr.active && (
                              <span className="material-symbols-outlined text-primary text-[16px]">check_circle</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    <Link
                      href="/profile?tab=addresses"
                      onClick={() => setIsLocationOpen(false)}
                      className="block text-center text-xs text-primary font-bold mt-3 hover:underline"
                    >
                      Manage Addresses
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsNotificationOpen(!isNotificationOpen);
                  setIsProfileOpen(false);
                  setIsLocationOpen(false);
                }}
                className="relative p-2 rounded-lg text-on-surface hover:bg-white/5 transition-all"
              >
                <span className="material-symbols-outlined text-[22px]">notifications</span>
                {mockNotifications.some((n) => n.unread) && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-crimson rounded-full border-2 border-background" />
                )}
              </button>

              <AnimatePresence>
                {isNotificationOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 glass-card rounded-xl p-3 z-50 shadow-2xl text-left"
                  >
                    <div className="flex justify-between items-center mb-2 px-1">
                      <h4 className="font-display font-semibold text-sm text-white">Notifications</h4>
                      <button className="text-[10px] font-bold text-primary uppercase hover:underline">
                        Mark All Read
                      </button>
                    </div>
                    <div className="space-y-1.5 max-h-80 overflow-y-auto custom-scrollbar">
                      {mockNotifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-2.5 rounded-lg flex gap-3 transition-all ${
                            notif.unread ? "bg-white/5 border border-white/5" : "opacity-75 hover:opacity-100"
                          }`}
                        >
                          <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                            {notif.icon}
                          </span>
                          <div className="flex-grow">
                            <p className="text-xs font-semibold text-white leading-tight">{notif.title}</p>
                            <p className="text-[11px] text-on-surface-variant mt-1 leading-normal">{notif.desc}</p>
                            <span className="text-[9px] text-white/40 block mt-1">{notif.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Shopping Bag Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-lg text-on-surface hover:bg-white/5 transition-all"
            >
              <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary-container text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full scale-90 border border-background">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Dropdown */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => {
                    setIsProfileOpen(!isProfileOpen);
                    setIsLocationOpen(false);
                    setIsNotificationOpen(false);
                  }}
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/5 transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-gray border border-white/10 flex items-center justify-center font-bold text-primary text-xs tracking-tighter">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                </button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 glass-card rounded-xl py-2 z-50 shadow-2xl text-left"
                    >
                      <div className="px-4 py-2 border-b border-white/5">
                        <p className="text-xs font-bold text-white truncate">{user.name}</p>
                        <p className="text-[10px] text-on-surface-variant truncate">{user.email}</p>
                        <span className="bg-primary/20 text-primary text-[9px] font-bold px-2 py-0.5 rounded-full inline-block mt-1">
                          {user.tier} Member
                        </span>
                      </div>
                      <div className="py-1">
                        <Link
                          href="/profile"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-xs text-on-surface hover:text-primary hover:bg-white/5 transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]">person</span>
                          My Profile
                        </Link>
                        <Link
                          href="/profile?tab=orders"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-xs text-on-surface hover:text-primary hover:bg-white/5 transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]">history</span>
                          Order History
                        </Link>
                        <Link
                          href="/loyalty"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-xs text-on-surface hover:text-primary hover:bg-white/5 transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]">stars</span>
                          Loyalty Rewards
                        </Link>
                      </div>
                      <div className="border-t border-white/5 pt-1 mt-1">
                        <button
                          onClick={() => {
                            logout();
                            setIsProfileOpen(false);
                            router.push("/");
                          }}
                          className="flex items-center gap-2 w-full px-4 py-2 text-xs text-left text-crimson hover:bg-white/5 transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]">logout</span>
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link href="/auth/login" className="bg-primary-container text-white px-4 py-1.5 rounded-lg text-xs font-bold scale-95 hover:scale-100 transition-transform">
                Sign In
              </Link>
            )}

            {/* Mobile Menu Toggler */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-on-surface hover:bg-white/5 transition-all"
            >
              <span className="material-symbols-outlined text-[24px]">
                {isMobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-white/10 bg-background/95 backdrop-blur-xl px-6 py-4 space-y-4"
            >
              <form onSubmit={handleSearch} className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search cuisine, dishes, kitchens..."
                  className="bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-4 py-2 text-xs w-full text-on-surface"
                />
              </form>
              <div className="flex flex-col gap-4">
                <Link
                  href="/discovery"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-body text-xs font-bold uppercase tracking-widest text-on-surface hover:text-primary"
                >
                  Discover
                </Link>
                <Link
                  href="/loyalty"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-body text-xs font-bold uppercase tracking-widest text-on-surface hover:text-primary"
                >
                  Membership
                </Link>
                <Link
                  href="/support"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-body text-xs font-bold uppercase tracking-widest text-on-surface hover:text-primary"
                >
                  Support
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cart Slider Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export const Header: React.FC = () => {
  return (
    <Suspense fallback={
      <header className="fixed top-0 w-full z-50 glass-nav border-b border-white/10 shadow-xl">
        <div className="flex justify-between items-center h-20 px-4 md:px-8 max-w-[1440px] mx-auto">
          <Link href="/" className="font-display text-2xl font-bold tracking-tighter text-primary">
            EPICURE
          </Link>
          <div className="text-on-surface-variant text-[10px] font-bold uppercase tracking-wider animate-pulse">
            Connecting to Concierge...
          </div>
        </div>
      </header>
    }>
      <HeaderContent />
    </Suspense>
  );
};
