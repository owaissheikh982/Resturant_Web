"use client";

import React, { useState, useEffect, use } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { useAuth } from "@/providers/AuthContext";
import { motion } from "framer-motion";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function OrderTrackingPage({ params }: PageProps) {
  const { id: orderId } = use(params);
  const { orders } = useAuth();

  const [order, setOrder] = useState<any>(null);
  const [simStatusIndex, setSimStatusIndex] = useState(0);

  const statuses = [
    { label: "Order Placed", desc: "Sent to the kitchen", icon: "receipt" },
    { label: "Preparing", desc: "Chef is crafting your dish", icon: "restaurant" },
    { label: "Out for Delivery", desc: "Courier is en route", icon: "motorcycle" },
    { label: "Arrived", desc: "Courier is at your door", icon: "sports_motorsports" },
  ];

  useEffect(() => {
    const existingOrder = orders.find((o) => o.id === orderId);
    if (existingOrder) {
      setOrder(existingOrder);
    } else {
      // Fallback fallback order
      setOrder({
        id: orderId,
        restaurantName: "L'Artiste Culinaire",
        total: 84.5,
        items: [
          { name: "Truffle Wagyu Tartare", quantity: 1, price: 38 },
          { name: "Saffron Hokkaido Scallops", quantity: 1, price: 42 },
        ],
      });
    }
  }, [orderId, orders]);

  // Simulate progress over time
  useEffect(() => {
    const interval = setInterval(() => {
      setSimStatusIndex((prev) => (prev < statuses.length - 1 ? prev + 1 : prev));
    }, 15000); // Progress stage every 15s

    return () => clearInterval(interval);
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <span className="text-primary font-body text-xs font-bold uppercase tracking-widest animate-pulse">
          Opening tracking details...
        </span>
      </div>
    );
  }

  // Interactive controls to speed up simulation
  const handleNextStep = () => {
    if (simStatusIndex < statuses.length - 1) {
      setSimStatusIndex(simStatusIndex + 1);
    }
  };

  const handlePrevStep = () => {
    if (simStatusIndex > 0) {
      setSimStatusIndex(simStatusIndex - 1);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <ShaderBackground />

      <main className="flex-grow pt-32 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-primary font-mono font-bold uppercase">{order.id}</span>
              <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
              <span className="text-xs text-on-surface-variant">{order.restaurantName}</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-white mt-1">Live Order Status</h1>
          </div>

          {/* Simulation Controls */}
          <div className="flex items-center gap-2 bg-white/5 border border-white/15 px-3 py-1.5 rounded-xl">
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-wide mr-1">SIMULATOR:</span>
            <button
              onClick={handlePrevStep}
              disabled={simStatusIndex === 0}
              className="p-1 rounded bg-black/40 hover:bg-white/5 disabled:opacity-30 text-white"
            >
              <span className="material-symbols-outlined text-[16px] align-middle">chevron_left</span>
            </button>
            <span className="text-[10px] font-bold text-primary px-1">{simStatusIndex + 1}/{statuses.length}</span>
            <button
              onClick={handleNextStep}
              disabled={simStatusIndex === statuses.length - 1}
              className="p-1 rounded bg-black/40 hover:bg-white/5 disabled:opacity-30 text-white"
            >
              <span className="material-symbols-outlined text-[16px] align-middle">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Visual Map Courier Route */}
          <div className="flex-grow space-y-6 lg:w-3/5">
            <div className="glass-card rounded-2xl h-80 md:h-[450px] border border-white/10 relative overflow-hidden flex items-center justify-center bg-obsidian">
              {/* Map grid overlay */}
              <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "20px 20px"
              }} />

              {/* Courier Scooter SVG Glide */}
              <div className="absolute w-full h-full p-8 flex items-center justify-center">
                <svg viewBox="0 0 400 300" className="w-full h-full max-w-md">
                  {/* Path route line */}
                  <motion.path
                    d="M 50,220 Q 180,100 220,180 T 350,80"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  {/* Active completed route path */}
                  <path
                    d="M 50,220 Q 180,100 220,180 T 350,80"
                    fill="none"
                    stroke="#E63946"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="400"
                    strokeDashoffset={400 - (simStatusIndex / 3) * 400}
                    className="transition-all duration-[1000ms] ease-out"
                  />

                  {/* Node 1: Restaurant */}
                  <circle cx="50" cy="220" r="8" fill="#131313" stroke="#ab8987" strokeWidth="2" />
                  <text x="35" y="245" fill="#e4bebc" fontSize="9" fontFamily="Inter" fontWeight="bold">KITCHEN</text>

                  {/* Node 2: Destination */}
                  <circle cx="350" cy="80" r="8" fill="#131313" stroke="#ffb3b1" strokeWidth="2" />
                  <text x="330" y="60" fill="#ffb3b1" fontSize="9" fontFamily="Inter" fontWeight="bold">HOME</text>

                  {/* Courier position based on index */}
                  {simStatusIndex > 0 && (
                    <g className="transition-all duration-[1000ms]" style={{
                      transform: `translate(${
                        simStatusIndex === 1 ? "120px, 40px" : simStatusIndex === 2 ? "190px, 60px" : "300px, -110px"
                      })`
                    }}>
                      <circle cx="50" cy="220" r="16" fill="rgba(230, 57, 70, 0.2)" className="animate-ping" />
                      <circle cx="50" cy="220" r="12" fill="#E63946" />
                      <text x="44" y="224" fill="#ffffff" fontSize="12" className="material-symbols-outlined select-none" style={{
                        fontFamily: "'Material Symbols Outlined'"
                      }}>
                        motorcycle
                      </text>
                    </g>
                  )}
                </svg>
              </div>

              {/* Live Card Overlay */}
              <div className="absolute bottom-6 left-6 right-6 glass-card p-4 rounded-xl flex items-center justify-between border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-gray flex items-center justify-center font-bold text-primary">
                    JD
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">John Doe</p>
                    <p className="text-[10px] text-on-surface-variant">Epicure Courier • ID #294</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-primary">phone</span>
                  <span className="text-[10px] text-white font-bold tracking-wider uppercase">Contact Courier</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Status Tracker & Items */}
          <div className="w-full lg:w-2/5 space-y-6">
            {/* Status Timeline */}
            <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6">
              <h3 className="font-display font-semibold text-sm text-white">Delivery Timeline</h3>

              <div className="space-y-6 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
                {statuses.map((st, idx) => {
                  const isDone = idx < simStatusIndex;
                  const isCurrent = idx === simStatusIndex;
                  const isPending = idx > simStatusIndex;

                  return (
                    <div key={st.label} className="flex gap-4 items-start relative z-10">
                      <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                        isDone
                          ? "bg-primary border-primary text-white"
                          : isCurrent
                          ? "bg-obsidian border-primary text-primary shadow-lg shadow-primary/10"
                          : "bg-obsidian border-white/10 text-white/30"
                      }`}>
                        <span className="material-symbols-outlined text-[16px]">{st.icon}</span>
                      </div>
                      <div>
                        <p className={`text-xs font-bold ${isCurrent ? "text-primary" : "text-white"}`}>
                          {st.label}
                        </p>
                        <p className="text-[10px] text-on-surface-variant mt-0.5">{st.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dishes Summary */}
            <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
              <h3 className="font-display font-semibold text-sm text-white">Ordered Items</h3>
              <div className="space-y-3">
                {order.items.map((item: any) => (
                  <div key={item.name} className="flex justify-between items-center text-xs">
                    <span className="text-on-surface-variant font-medium">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-mono text-white/80">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t border-white/5 pt-3 flex justify-between items-center text-xs font-bold text-white">
                  <span>Grand Total</span>
                  <span className="font-mono text-primary">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Back to Discovery */}
            <Link
              href="/discovery"
              className="w-full bg-white/5 border border-white/10 text-white py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider hover:bg-white/10 active:scale-95 transition-all text-center block"
            >
              Back to Discovery
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
