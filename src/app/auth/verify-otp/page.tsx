"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthButton, AlertBanner, OtpInput } from "@/components/auth/AuthComponents";

// ─── Constants ────────────────────────────────────────────────────────────────
const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;
const MOCK_VALID_OTP = "123456"; // In production, replace with server validation

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function VerifyOtpPage() {
  const router = useRouter();

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpStatus, setOtpStatus] = useState<"idle" | "invalid" | "expired" | "success">("idle");
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const [canResend, setCanResend] = useState(false);
  const [resendMsg, setResendMsg] = useState("");

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const formatTime = (secs: number) =>
    `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;

  const handleComplete = useCallback(
    (code: string) => {
      if (code.length === OTP_LENGTH && !isSubmitting) {
        verifyOtp(code);
      }
    },
    [isSubmitting]
  );

  const verifyOtp = (code: string) => {
    setIsSubmitting(true);
    setOtpStatus("idle");
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      if (code === MOCK_VALID_OTP) {
        setOtpStatus("success");
        setTimeout(() => router.push("/"), 1500);
      } else {
        setOtpStatus("invalid");
        setDigits(Array(OTP_LENGTH).fill(""));
      }
    }, 1200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length < OTP_LENGTH) return;
    verifyOtp(code);
  };

  const handleResend = () => {
    if (!canResend) return;
    setDigits(Array(OTP_LENGTH).fill(""));
    setOtpStatus("idle");
    setCountdown(RESEND_SECONDS);
    setCanResend(false);
    setResendMsg("A new verification code has been dispatched to your device.");
    setTimeout(() => setResendMsg(""), 5000);
  };

  const statusMessage = {
    invalid: "The code you entered is incorrect. Please check and try again.",
    expired: "Your verification code has expired. Please request a new one.",
    success: "Identity verified successfully! Redirecting you now…",
    idle: "",
  }[otpStatus];

  const statusType = otpStatus === "success" ? "success" : otpStatus === "idle" ? "info" : "error";

  return (
    <AuthLayout
      badge="Verify Account"
      title="Enter OTP Code"
      subtitle="We've dispatched a 6-digit verification code to your registered device."
    >
      <AnimatePresence mode="wait">
        {otpStatus === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-5 py-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 20 }}
              className="w-20 h-20 rounded-full bg-tertiary/15 border border-tertiary/30 flex items-center justify-center mx-auto"
            >
              <span className="material-symbols-outlined text-tertiary text-[44px]">
                verified
              </span>
            </motion.div>
            <div className="space-y-1.5">
              <p className="font-display font-bold text-white text-lg">Verification Complete!</p>
              <p className="text-[11px] text-on-surface-variant">Redirecting to your account…</p>
            </div>
            <div className="h-1 w-full rounded-full bg-surface-container-highest overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "linear" }}
                className="h-full bg-tertiary rounded-full"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Status Alerts */}
            <AnimatePresence>
              {(statusMessage || resendMsg) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <AlertBanner
                    type={resendMsg ? "success" : (statusType as "error" | "success" | "info")}
                    message={resendMsg || statusMessage}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* OTP boxes */}
              <div className="space-y-3">
                <OtpInput
                  length={OTP_LENGTH}
                  value={digits}
                  onChange={setDigits}
                  onComplete={handleComplete}
                  error={otpStatus === "invalid" || otpStatus === "expired"}
                />
                {/* Demo hint */}
                <p className="text-center text-[10px] text-on-surface-variant/50">
                  Demo: enter <span className="text-primary font-bold">123456</span> to verify
                </p>
              </div>

              <AuthButton
                type="submit"
                loading={isSubmitting}
                loadingText="Verifying…"
                disabled={digits.some((d) => !d)}
              >
                Verify Code
              </AuthButton>
            </form>

            {/* Resend section */}
            <div className="text-center space-y-1.5">
              <p className="text-[11px] text-on-surface-variant">
                Didn&apos;t receive the code?
              </p>
              {canResend ? (
                <button
                  onClick={handleResend}
                  className="text-[11px] text-primary font-bold hover:underline transition-colors"
                >
                  Resend Code
                </button>
              ) : (
                <p className="text-[11px] text-on-surface-variant">
                  Resend available in{" "}
                  <span className="text-primary font-bold font-display">{formatTime(countdown)}</span>
                </p>
              )}
            </div>

            <div className="pt-1 border-t border-white/5 text-center">
              <Link
                href="/auth/signup"
                className="text-[10px] text-on-surface-variant hover:text-primary font-bold uppercase tracking-widest transition-colors"
              >
                Change Email / Phone
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
