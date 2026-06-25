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
const schema = z
  .object({
    name: z
      .string()
      .min(2, "Full name must be at least 2 characters")
      .max(60, "Full name is too long"),
    email: z.string().email("Please enter a valid email address"),
    phone: z
      .string()
      .min(7, "Phone number is too short")
      .regex(/^\+?[\d\s\-().]{7,20}$/, "Enter a valid phone number"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[0-9]/, "Must contain at least one number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    terms: z.literal(true, {
      error: "You must accept the Terms & Conditions to continue",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();

  const [serverError, setServerError] = useState("");
  const [successState, setSuccessState] = useState(false);
  const [terms, setTerms] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const passwordValue = watch("password", "");

  const onSubmit = async (data: FormValues) => {
    setServerError("");
    try {
      const ok = await signup(data.name, data.email, data.phone);
      if (ok) {
        setSuccessState(true);
        setTimeout(() => router.push("/auth/verify-otp"), 1200);
      } else {
        setServerError("Registration failed. This email may already be in use.");
      }
    } catch {
      setServerError("A system error occurred. Please try again in a moment.");
    }
  };

  return (
    <AuthLayout
      badge="Create Account"
      title="Join Epicure"
      subtitle="Create your membership to unlock exclusive dining experiences and loyalty rewards."
      wide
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
                verified_user
              </span>
            </div>
            <div className="space-y-1">
              <p className="font-display font-bold text-white text-base">Account Created!</p>
              <p className="text-[11px] text-on-surface-variant">
                Redirecting to verify your identity…
              </p>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                label="Full Name"
                type="text"
                placeholder="Bruce Wayne"
                autoComplete="name"
                error={errors.name}
                {...register("name")}
              />
              <FormInput
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 019-3946"
                autoComplete="tel"
                error={errors.phone}
                {...register("phone")}
              />
            </div>

            <FormInput
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              error={errors.email}
              {...register("email")}
            />

            <PasswordInput
              label="Password"
              placeholder="Create a strong password"
              autoComplete="new-password"
              showStrength
              value={passwordValue}
              error={errors.password}
              {...register("password")}
            />

            <PasswordInput
              label="Confirm Password"
              placeholder="Repeat your password"
              autoComplete="new-password"
              error={errors.confirmPassword}
              {...register("confirmPassword")}
            />

            <AuthCheckbox
              id="terms"
              label={
                <>
                  I agree to the{" "}
                  <Link href="#" className="text-primary hover:underline font-bold">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="#" className="text-primary hover:underline font-bold">
                    Privacy Policy
                  </Link>
                </>
              }
              checked={terms}
              onChange={(v) => {
                setTerms(v);
                setValue("terms", v as true, { shouldValidate: true });
              }}
              error={errors.terms?.message}
            />

            <AuthButton type="submit" loading={isSubmitting} loadingText="Creating Account…">
              Create Account
            </AuthButton>

            <AuthDivider label="or sign up with" />

            <SocialLoginGroup />

            <p className="text-[11px] text-on-surface-variant text-center pt-1">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-primary font-bold hover:underline">
                Sign In
              </Link>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
