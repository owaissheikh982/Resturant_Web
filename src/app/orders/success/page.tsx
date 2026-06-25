"use client";

import React, { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { motion } from "framer-motion";
import Link from "next/link";

function SuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id") || "EP-9482";

  return (
    <main className="flex-grow pt-32 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto w-full flex flex-col items-center justify-center text-center">
      <div className="max-w-md w-full glass-card p-8 md:p-12 rounded-3xl border border-white/10 space-y-8 relative overflow-hidden">
        {/* Glow behind checkmark */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-primary/10 rounded-full blur-[60px] -z-10" />

        {/* Animated Checkmark Circle */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 10 }}
          className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mx-auto"
        >
          <span className="material-symbols-outlined text-[48px] text-primary">verified</span>
        </motion.div>

        <div className="space-y-3">
          <span className="text-[10px] uppercase tracking-widest font-bold text-primary">Order Confirmed</span>
          <h1 className="font-display text-2xl font-bold text-white">Culinary Excellence Awaits</h1>
          <p className="font-body text-xs text-on-surface-variant leading-relaxed">
            Your order has been successfully dispatched to the kitchen. Chef is preheating the grill!
          </p>
        </div>

        {/* Order Details Panel */}
        <div className="bg-obsidian rounded-xl p-4 border border-white/5 space-y-2 text-left text-xs">
          <div className="flex justify-between">
            <span className="text-on-surface-variant font-semibold">Order Reference:</span>
            <span className="font-mono text-white font-bold">{orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-on-surface-variant font-semibold">Estimated Delivery:</span>
            <span className="text-white font-bold">25 - 35 Minutes</span>
          </div>
          <div className="flex justify-between">
            <span className="text-on-surface-variant font-semibold">Payment Status:</span>
            <span className="text-tertiary font-bold">Authorized</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Link
            href={`/orders/${orderId}/track`}
            className="w-full bg-crimson crimson-glow text-white py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">map</span>
            Track Live Courier
          </Link>
          <Link
            href="/"
            className="w-full bg-white/5 border border-white/10 text-white py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider hover:bg-white/10 active:scale-95 transition-all text-center"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <ShaderBackground />
      <Suspense fallback={
        <div className="flex-grow flex items-center justify-center pt-20">
          <span className="text-primary font-bold text-xs uppercase tracking-widest animate-pulse">Loading Success Details...</span>
        </div>
      }>
        <SuccessContent />
      </Suspense>
      <Footer />
    </div>
  );
}
