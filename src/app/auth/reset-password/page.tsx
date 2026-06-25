"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { PasswordInput, AuthButton, AlertBanner } from "@/components/auth/AuthComponents";

// ─── Validation Schema ─────────────────────────────────────────────────────────
const schema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[0-9]/, "Must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Must contain at least one special character"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
type FormValues = z.infer<typeof schema>;

// ─── Expired Token State ───────────────────────────────────────────────────────
// In production, parse the URL token and validate it on mount.
// For demo, we simulate a valid token.
const IS_TOKEN_EXPIRED = false;

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function ResetPasswordPage() {
  const router = useRouter();
  const [successState, setSuccessState] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const passwordValue = watch("password", "");

  const onSubmit = async (_data: FormValues) => {
    setServerError("");
    // Mock API call — replace with real token + password API
    await new Promise((r) => setTimeout(r, 1200));
    setSuccessState(true);
  };

  // Token expired screen
  if (IS_TOKEN_EXPIRED) {
    return (
      <AuthLayout
        badge="Link Expired"
        title="Reset Link Expired"
        subtitle="Your password reset link is no longer valid. Please request a new one."
      >
        <div className="space-y-6 text-center">
          <div className="w-20 h-20 rounded-full bg-crimson/10 border border-crimson/25 flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-crimson text-[40px]">link_off</span>
          </div>
          <AlertBanner
            type="error"
            message="This reset link has expired or has already been used. Reset links are valid for 15 minutes."
          />
          <AuthButton onClick={() => router.push("/auth/forgot-password")}>
            Request New Link
          </AuthButton>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      badge="New Password"
      title="Set New Password"
      subtitle="Create a strong new password to secure your Epicure account."
    >
      <AnimatePresence mode="wait">
        {successState ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-5 py-2"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="w-20 h-20 rounded-full bg-tertiary/15 border border-tertiary/30 flex items-center justify-center mx-auto"
            >
              <span className="material-symbols-outlined text-tertiary text-[44px]">
                lock_reset
              </span>
            </motion.div>
            <div className="space-y-2">
              <p className="font-display font-bold text-white text-lg">Password Updated!</p>
              <p className="text-[11px] text-on-surface-variant leading-relaxed max-w-xs mx-auto">
                Your password has been successfully reset. You can now sign in with your new credentials.
              </p>
            </div>
            <AuthButton onClick={() => router.push("/auth/reset-success")}>
              Continue to Sign In
            </AuthButton>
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

            <PasswordInput
              label="New Password"
              placeholder="Create a strong password"
              autoComplete="new-password"
              showStrength
              value={passwordValue}
              error={errors.password}
              {...register("password")}
            />

            <PasswordInput
              label="Confirm New Password"
              placeholder="Repeat your new password"
              autoComplete="new-password"
              error={errors.confirmPassword}
              {...register("confirmPassword")}
            />

            {/* Password requirements checklist */}
            {passwordValue && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="px-4 py-3 rounded-xl bg-surface-container-lowest border border-white/5 space-y-1.5"
              >
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                  Requirements
                </p>
                {[
                  { label: "At least 8 characters", test: passwordValue.length >= 8 },
                  { label: "One uppercase letter", test: /[A-Z]/.test(passwordValue) },
                  { label: "One number", test: /[0-9]/.test(passwordValue) },
                  { label: "One special character", test: /[^A-Za-z0-9]/.test(passwordValue) },
                ].map(({ label, test }) => (
                  <div key={label} className="flex items-center gap-2">
                    <span
                      className={`material-symbols-outlined text-[14px] ${
                        test ? "text-tertiary" : "text-on-surface-variant/40"
                      }`}
                    >
                      {test ? "check_circle" : "radio_button_unchecked"}
                    </span>
                    <span
                      className={`text-[11px] ${test ? "text-on-surface" : "text-on-surface-variant/60"}`}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}

            <AuthButton type="submit" loading={isSubmitting} loadingText="Resetting Password…">
              Reset Password
            </AuthButton>

            <div className="flex items-center justify-center">
              <Link
                href="/auth/forgot-password"
                className="flex items-center gap-1.5 text-[11px] text-on-surface-variant hover:text-primary font-bold uppercase tracking-widest transition-colors"
              >
                <span className="material-symbols-outlined text-[14px]">arrow_back</span>
                Back
              </Link>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
