"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthButton } from "@/components/auth/AuthComponents";

// ─── Particle / confetti-style dots for success celebration ───────────────────
const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: Math.random() * 200 - 100,
  y: Math.random() * -120 - 40,
  scale: 0.4 + Math.random() * 0.8,
  color: i % 3 === 0 ? "#ff535b" : i % 3 === 1 ? "#6fd8cc" : "#ffb3b1",
  delay: Math.random() * 0.4,
}));

export default function ResetSuccessPage() {
  const router = useRouter();
  const [autoRedirect, setAutoRedirect] = useState(8);

  // Auto-redirect countdown
  useEffect(() => {
    if (autoRedirect <= 0) {
      router.push("/auth/login");
      return;
    }
    const t = setTimeout(() => setAutoRedirect((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [autoRedirect, router]);

  return (
    <AuthLayout
      badge="Success"
      title="Password Reset Complete"
      subtitle="Your account password has been successfully updated. You can now sign in with your new credentials."
    >
      <div className="space-y-8">
        {/* Central success illustration */}
        <div className="relative flex items-center justify-center h-32">
          {/* Glow ring */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-28 h-28 rounded-full bg-tertiary/10 border border-tertiary/20"
          />
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-20 h-20 rounded-full bg-tertiary/15 border border-tertiary/30"
          />

          {/* Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 18 }}
            className="relative z-10 w-16 h-16 rounded-full bg-tertiary/20 border-2 border-tertiary/50 flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-tertiary text-[38px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              lock_open
            </span>
          </motion.div>

          {/* Particles */}
          {PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], x: p.x, y: p.y, scale: p.scale }}
              transition={{ delay: 0.3 + p.delay, duration: 0.9, ease: "easeOut" }}
              className="absolute w-2 h-2 rounded-full pointer-events-none"
              style={{ backgroundColor: p.color }}
            />
          ))}
        </div>

        {/* Info rows */}
        <div className="space-y-2.5">
          {[
            { icon: "shield_locked", label: "Account Secured", desc: "Your new password is active and encrypted" },
            { icon: "devices", label: "Sessions Reset", desc: "All previous sessions have been signed out" },
            { icon: "notifications_active", label: "Confirmation Sent", desc: "A security alert was dispatched to your email" },
          ].map(({ icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-container-lowest border border-white/5"
            >
              <div className="w-8 h-8 rounded-lg bg-tertiary/10 border border-tertiary/20 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-tertiary text-[16px]">{icon}</span>
              </div>
              <div>
                <p className="text-xs font-bold text-white">{label}</p>
                <p className="text-[10px] text-on-surface-variant mt-0.5">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.4 }}
          className="space-y-3"
        >
          <AuthButton onClick={() => router.push("/auth/login")}>
            <span className="material-symbols-outlined text-[16px]">login</span>
            Continue to Sign In
          </AuthButton>

          {/* Auto-redirect indicator */}
          <div className="space-y-1.5">
            <div className="h-0.5 w-full rounded-full bg-surface-container-highest overflow-hidden">
              <motion.div
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 8, ease: "linear" }}
                className="h-full bg-primary/50 rounded-full"
              />
            </div>
            <p className="text-center text-[10px] text-on-surface-variant">
              Auto-redirecting in{" "}
              <span className="text-primary font-bold font-display">{autoRedirect}s</span>
            </p>
          </div>
        </motion.div>

        {/* Footer link */}
        <p className="text-center text-[11px] text-on-surface-variant">
          Need help?{" "}
          <Link href="/support" className="text-primary font-bold hover:underline">
            Contact Support
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
