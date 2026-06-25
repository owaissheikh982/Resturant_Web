"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { FormInput, AuthButton, AlertBanner } from "@/components/auth/AuthComponents";

// ─── Validation Schema ─────────────────────────────────────────────────────────
const schema = z.object({
  identifier: z
    .string()
    .min(1, "Email or phone number is required")
    .refine(
      (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
        /^\+?[\d\s\-().]{7,20}$/.test(v),
      "Enter a valid email address or phone number"
    ),
});
type FormValues = z.infer<typeof schema>;

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function ForgotPasswordPage() {
  const router = useRouter();
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submittedValue, setSubmittedValue] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    setServerError("");
    // Mock API call
    await new Promise((r) => setTimeout(r, 1200));
    // Simulate a rare server error (10% chance for demo) — in production, connect to real API
    if (Math.random() < 0.1) {
      setServerError("We couldn't find an account with that email or phone. Please try another.");
      return;
    }
    setSubmittedValue(data.identifier);
    setSubmitSuccess(true);
  };

  return (
    <AuthLayout
      badge="Recovery"
      title="Reset Password"
      subtitle="We'll send a secure reset link to your email or a code to your phone."
    >
      <AnimatePresence mode="wait">
        {submitSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Success illustration */}
            <div className="text-center space-y-4">
              <div className="relative w-20 h-20 mx-auto">
                <div className="w-20 h-20 rounded-full bg-tertiary/10 border border-tertiary/25 flex items-center justify-center">
                  <span className="material-symbols-outlined text-tertiary text-[40px]">
                    mark_email_read
                  </span>
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-tertiary border-2 border-background flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-background text-[14px]">check</span>
                </motion.div>
              </div>
              <div className="space-y-2">
                <p className="font-display font-bold text-white text-base">Check Your Inbox</p>
                <p className="text-[11px] text-on-surface-variant leading-relaxed max-w-xs mx-auto">
                  Recovery instructions have been dispatched to{" "}
                  <span className="text-primary font-semibold">{submittedValue}</span>. It may
                  take a moment to arrive.
                </p>
              </div>
            </div>

            {/* Tip box */}
            <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-surface-container-lowest border border-white/5 text-[11px] text-on-surface-variant">
              <span className="material-symbols-outlined text-[15px] shrink-0 mt-0.5 text-primary/70">
                lightbulb
              </span>
              <p>Check your spam or junk folder if you don&apos;t see it within a few minutes.</p>
            </div>

            <div className="space-y-2.5">
              <AuthButton onClick={() => router.push("/auth/reset-password")}>
                Enter Reset Code
              </AuthButton>
              <AuthButton variant="ghost" onClick={() => setSubmitSuccess(false)}>
                Try Another Address
              </AuthButton>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
            noValidate
          >
            {serverError && <AlertBanner type="error" message={serverError} />}

            <FormInput
              label="Email or Phone Number"
              type="text"
              placeholder="you@example.com  or  +1 555 000 0000"
              autoComplete="email"
              error={errors.identifier}
              hint="We'll send a reset link to your email, or a code to your phone."
              {...register("identifier")}
            />

            <AuthButton type="submit" loading={isSubmitting} loadingText="Sending Reset Link…">
              Send Recovery Link
            </AuthButton>

            <div className="flex items-center justify-center pt-1">
              <Link
                href="/auth/login"
                className="flex items-center gap-1.5 text-[11px] text-on-surface-variant hover:text-primary font-bold uppercase tracking-widest transition-colors"
              >
                <span className="material-symbols-outlined text-[14px]">arrow_back</span>
                Back to Sign In
              </Link>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
