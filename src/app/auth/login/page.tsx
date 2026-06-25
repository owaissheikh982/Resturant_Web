"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { AuthLayout } from "@/components/auth/AuthLayout";
import {
  FormInput,
  PasswordInput,
  AuthButton,
  AuthDivider,
  SocialLoginGroup,
  AlertBanner,
  AuthCheckbox,
} from "@/components/auth/AuthComponents";
import { useAuth } from "@/providers/AuthContext";

// ─── Validation Schema ─────────────────────────────────────────────────────────
const schema = z.object({
  identifier: z
    .string()
    .min(1, "Email or phone is required")
    .refine(
      (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
        /^\+?[\d\s\-().]{7,20}$/.test(v),
      "Enter a valid email address or phone number"
    ),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});
type FormValues = z.infer<typeof schema>;

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [serverError, setServerError] = useState("");
  const [successState, setSuccessState] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    setServerError("");
    try {
      const ok = await login(data.identifier);
      if (ok) {
        setSuccessState(true);
        setTimeout(() => router.push("/"), 1200);
      } else {
        setServerError(
          "The credentials you entered don't match our records. Please try again."
        );
      }
    } catch {
      setServerError("A system error occurred. Please try again in a moment.");
    }
  };

  return (
    <AuthLayout
      badge="Sign In"
      title="Welcome Back"
      subtitle="Enter your credentials to access your exclusive culinary concierge."
    >
      <AnimatePresence mode="wait">
        {successState ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-4 py-6"
          >
            <div className="w-16 h-16 rounded-full bg-tertiary/15 border border-tertiary/30 flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-tertiary text-[36px]">
                check_circle
              </span>
            </div>
            <div className="space-y-1">
              <p className="font-display font-bold text-white text-base">Authentication Successful</p>
              <p className="text-[11px] text-on-surface-variant">Redirecting to your dashboard…</p>
            </div>
            <div className="h-1 w-full rounded-full bg-surface-container-highest overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.2, ease: "linear" }}
                className="h-full bg-primary-container rounded-full"
              />
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            {serverError && <AlertBanner type="error" message={serverError} />}

            <FormInput
              label="Email or Phone"
              type="text"
              placeholder="you@example.com  or  +1 555 000 0000"
              autoComplete="email"
              error={errors.identifier}
              {...register("identifier")}
            />

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Password
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-[10px] text-primary hover:underline font-bold uppercase tracking-wider"
                >
                  Forgot Password
                </Link>
              </div>
              <PasswordInput
                label=""
                placeholder="••••••••"
                autoComplete="current-password"
                error={errors.password}
                {...register("password")}
              />
            </div>

            <AuthCheckbox
              id="remember-me"
              label="Keep me signed in on this device"
              checked={rememberMe}
              onChange={setRememberMe}
            />

            <AuthButton type="submit" loading={isSubmitting} loadingText="Authenticating…">
              Sign In
            </AuthButton>

            <AuthDivider />

            <SocialLoginGroup />

            <p className="text-[11px] text-on-surface-variant text-center pt-1">
              Don&apos;t have an account?{" "}
              <Link
                href="/auth/signup"
                className="text-primary font-bold hover:underline"
              >
                Create Account
              </Link>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
