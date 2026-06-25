"use client";

import React from "react";
import Link from "next/link";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { motion } from "framer-motion";

interface AuthLayoutProps {
  children: React.ReactNode;
  badge?: string;
  title: string;
  subtitle: string;
  wide?: boolean;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  badge,
  title,
  subtitle,
  wide = false,
}) => {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-hidden">
      <ShaderBackground />

      {/* Ambient orbs */}
      <div className="fixed top-1/4 -left-32 w-96 h-96 rounded-full bg-crimson/5 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-1/4 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      {/* Top Brand Bar */}
      <header className="relative z-20 flex items-center justify-between px-6 md:px-12 py-6">
        <Link
          href="/"
          className="font-display text-2xl font-bold tracking-tighter text-primary hover:brightness-110 transition-all"
        >
          EPICURE
        </Link>
        <Link
          href="/"
          className="flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors text-[11px] font-bold uppercase tracking-widest"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          Back to Home
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center px-4 pb-12 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full ${wide ? "max-w-lg" : "max-w-md"}`}
        >
          {/* Card */}
          <div className="relative glass-card rounded-3xl border border-white/8 overflow-hidden shadow-[0_32px_64px_rgba(0,0,0,0.5)]">
            {/* Card glow accents */}
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-primary/8 blur-[60px] pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-crimson/6 blur-[60px] pointer-events-none" />

            {/* Card inner border shimmer */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/4 via-transparent to-transparent pointer-events-none" />

            <div className="relative z-10 p-8 md:p-10 space-y-7">
              {/* Header */}
              <div className="text-center space-y-2.5">
                {badge && (
                  <span className="inline-flex items-center gap-1.5 text-primary font-body text-[10px] font-bold uppercase tracking-widest">
                    <span className="w-4 h-px bg-primary/50" />
                    {badge}
                    <span className="w-4 h-px bg-primary/50" />
                  </span>
                )}
                <h1 className="font-display text-[1.6rem] font-bold text-white leading-tight">
                  {title}
                </h1>
                <p className="text-[11px] text-on-surface-variant leading-relaxed max-w-xs mx-auto">
                  {subtitle}
                </p>
              </div>

              {children}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
