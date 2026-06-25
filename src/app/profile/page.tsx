"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { useAuth } from "@/providers/AuthContext";
import { useCart } from "@/providers/CartContext";
import { motion } from "framer-motion";
import Link from "next/link";

function ProfileContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, addresses, orders, updateProfile, addAddress, selectAddress } = useAuth();
  const { addToCart } = useCart();

  const [activeTab, setActiveTab] = useState("profile");
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");

  const [addressLabel, setAddressLabel] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [addressSuccess, setAddressSuccess] = useState("");

  const [passwordOld, setPasswordOld] = useState("");
  const [passwordNew, setPasswordNew] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // Sync state from query parameters
  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  // Load user data into form
  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfileEmail(user.email);
      setProfilePhone(user.phone);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="py-20 text-center text-xs text-on-surface-variant">
        Please sign in to view your profile dashboard.
      </div>
    );
  }

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profileName, profileEmail, profilePhone);
    setProfileSuccess("Profile details updated successfully.");
    setTimeout(() => setProfileSuccess(""), 4000);
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (addressLabel && addressLine1 && addressLine2) {
      addAddress(addressLabel, addressLine1, addressLine2);
      setAddressLabel("");
      setAddressLine1("");
      setAddressLine2("");
      setAddressSuccess("New address added to book.");
      setTimeout(() => setAddressSuccess(""), 4000);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordOld && passwordNew) {
      setPasswordOld("");
      setPasswordNew("");
      setPasswordSuccess("Account credentials updated.");
      setTimeout(() => setPasswordSuccess(""), 4000);
    }
  };

  const handleReorder = (order: any) => {
    // Add all items in the order back to cart
    order.items.forEach((item: any) => {
      addToCart(
        {
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        },
        {
          id: "artiste-culinaire", // Mock reorder mapping to primary restaurant
          name: order.restaurantName,
          fee: 4.5,
        }
      );
    });
    router.push("/checkout");
  };

  const tabItems = [
    { id: "profile", label: "My Profile", icon: "person" },
    { id: "addresses", label: "Saved Locations", icon: "location_on" },
    { id: "orders", label: "Order History", icon: "history" },
    { id: "security", label: "Change Password", icon: "lock" },
  ];

  return (
    <main className="flex-grow pt-32 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto w-full">
      <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-8">Customer Dashboard</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side: Sidebar Tabs */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="glass-card rounded-2xl p-4 border border-white/5 space-y-4">
            <div className="px-4 py-2 border-b border-white/5">
              <div className="w-12 h-12 rounded-full bg-slate-gray border border-white/10 flex items-center justify-center font-bold text-primary text-sm tracking-tighter mb-2">
                {user.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <p className="text-xs font-bold text-white">{user.name}</p>
              <span className="text-[9px] bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold uppercase tracking-wider inline-block mt-1">
                {user.tier} Member
              </span>
            </div>
            <nav className="flex flex-col gap-1">
              {tabItems.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 py-2.5 px-4 rounded-xl font-body text-xs font-bold transition-all text-left ${
                    activeTab === tab.id
                      ? "text-primary bg-white/5 border border-white/5"
                      : "text-on-surface-variant hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Right Side: Tab Panel Content */}
        <div className="flex-grow">
          <div className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 min-h-[400px]">
            {/* My Profile */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">Account details</h2>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">Manage your personal profile details.</p>
                </div>

                <form onSubmit={handleProfileSubmit} className="space-y-4 max-w-md">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={profileEmail}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  {profileSuccess && (
                    <p className="text-xs text-tertiary font-semibold">{profileSuccess}</p>
                  )}

                  <button
                    type="submit"
                    className="bg-primary-container text-white px-6 py-2.5 rounded-lg font-body text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all mt-4"
                  >
                    Save Profile
                  </button>
                </form>
              </div>
            )}

            {/* Saved Locations */}
            {activeTab === "addresses" && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">Address Book</h2>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">Manage your saved locations for quick deliveries.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      onClick={() => selectAddress(addr.id)}
                      className={`p-4 rounded-xl border flex justify-between items-start cursor-pointer transition-all ${
                        addr.active
                          ? "bg-primary-container/20 border-primary-container text-white"
                          : "border-white/5 bg-white/5 text-on-surface-variant hover:border-white/10"
                      }`}
                    >
                      <div>
                        <p className={`text-[10px] font-bold uppercase tracking-wider ${
                          addr.active ? "text-primary" : "text-on-surface-variant"
                        }`}>
                          {addr.label}
                        </p>
                        <p className="text-xs text-white mt-1.5">{addr.line1}</p>
                        <p className="text-[10px] text-on-surface-variant mt-0.5">{addr.line2}</p>
                      </div>
                      <span className={`material-symbols-outlined text-[16px] ${
                        addr.active ? "text-primary" : "text-white/20"
                      }`}>
                        {addr.active ? "check_circle" : "circle"}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/5 pt-6 max-w-md space-y-4">
                  <h3 className="font-display text-sm font-semibold text-white">Add New Location</h3>
                  <form onSubmit={handleAddressSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Location Label
                      </label>
                      <input
                        type="text"
                        required
                        value={addressLabel}
                        onChange={(e) => setAddressLabel(e.target.value)}
                        placeholder="E.g., SUMMER HOME"
                        className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Street Address
                      </label>
                      <input
                        type="text"
                        required
                        value={addressLine1}
                        onChange={(e) => setAddressLine1(e.target.value)}
                        placeholder="E.g., 22 Ocean Drive"
                        className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Apt, City, Zip
                      </label>
                      <input
                        type="text"
                        required
                        value={addressLine2}
                        onChange={(e) => setAddressLine2(e.target.value)}
                        placeholder="E.g., Suite 12, Miami Beach"
                        className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none"
                      />
                    </div>
                    {addressSuccess && (
                      <p className="text-xs text-tertiary font-semibold">{addressSuccess}</p>
                    )}
                    <button
                      type="submit"
                      className="bg-primary-container text-white px-6 py-2.5 rounded-lg font-body text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all"
                    >
                      Save Location
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* Order History */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">Order History</h2>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">List of your previous orders and receipts.</p>
                </div>

                <div className="space-y-4">
                  {orders.length === 0 ? (
                    <p className="text-xs text-on-surface-variant">No orders found.</p>
                  ) : (
                    orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="p-5 rounded-xl border border-white/5 bg-white/[0.01] flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-white/10 transition-all"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-white">{ord.id}</span>
                            <span className="w-1 h-1 bg-white/20 rounded-full" />
                            <span className="text-[10px] text-on-surface-variant">{ord.date}</span>
                            <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
                            <span className="text-[10px] bg-tertiary/20 text-tertiary px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                              {ord.status}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-white">{ord.restaurantName}</p>
                          <div className="text-[10px] text-on-surface-variant space-y-0.5">
                            {ord.items.map((item, idx) => (
                              <p key={idx}>
                                {item.quantity}x {item.name} (${item.price.toFixed(2)} ea)
                              </p>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-row sm:flex-col justify-between items-center sm:items-end gap-3 border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0 shrink-0">
                          <div className="text-left sm:text-right">
                            <span className="text-[9px] uppercase tracking-wider text-on-surface-variant block">Receipt Total</span>
                            <span className="font-mono text-primary font-bold text-sm">${ord.total.toFixed(2)}</span>
                          </div>
                          <div className="flex gap-2">
                            <Link
                              href={`/orders/${ord.id}/track`}
                              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-body text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded"
                            >
                              Track
                            </Link>
                            <button
                              onClick={() => handleReorder(ord)}
                              className="bg-primary-container text-white font-body text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded hover:brightness-110"
                            >
                              Reorder
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Change Password */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">Password Settings</h2>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">Update your account authentication password.</p>
                </div>

                <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                      Current Password
                    </label>
                    <input
                      type="password"
                      required
                      value={passwordOld}
                      onChange={(e) => setPasswordOld(e.target.value)}
                      className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                      New Password
                    </label>
                    <input
                      type="password"
                      required
                      value={passwordNew}
                      onChange={(e) => setPasswordNew(e.target.value)}
                      className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none"
                    />
                  </div>

                  {passwordSuccess && (
                    <p className="text-xs text-tertiary font-semibold">{passwordSuccess}</p>
                  )}

                  <button
                    type="submit"
                    className="bg-primary-container text-white px-6 py-2.5 rounded-lg font-body text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all mt-4"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <ShaderBackground />
      <Suspense fallback={
        <div className="flex-grow flex items-center justify-center pt-20">
          <span className="text-primary font-bold text-xs uppercase tracking-widest animate-pulse">Loading Profile...</span>
        </div>
      }>
        <ProfileContent />
      </Suspense>
      <Footer />
    </div>
  );
}
