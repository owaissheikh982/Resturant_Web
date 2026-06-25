"use client";

import React, { forwardRef } from "react";
import { FieldError } from "react-hook-form";

// ─── Base Input ────────────────────────────────────────────────────────────────
interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: FieldError | { message?: string };
  rightElement?: React.ReactNode;
  hint?: string;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, rightElement, hint, className = "", id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");
    const hasError = !!error?.message;

    return (
      <div className="space-y-1.5">
        <label
          htmlFor={inputId}
          className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider"
        >
          {label}
        </label>
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
            className={`
              w-full bg-surface-container-lowest border rounded-xl px-4 py-3 text-sm text-white
              placeholder:text-white/20 transition-all duration-200
              focus:outline-none focus:ring-1
              ${hasError
                ? "border-crimson/60 focus:ring-crimson/40 focus:border-crimson/60"
                : "border-outline-variant hover:border-outline focus:ring-primary/40 focus:border-primary/60"
              }
              ${rightElement ? "pr-12" : ""}
              ${className}
            `}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightElement}</div>
          )}
        </div>
        {hasError && (
          <p id={`${inputId}-error`} className="text-[11px] text-crimson font-medium flex items-center gap-1">
            <span className="material-symbols-outlined text-[13px]">error</span>
            {error!.message}
          </p>
        )}
        {hint && !hasError && (
          <p id={`${inputId}-hint`} className="text-[10px] text-on-surface-variant">
            {hint}
          </p>
        )}
      </div>
    );
  }
);
FormInput.displayName = "FormInput";

// ─── Password Input ────────────────────────────────────────────────────────────
interface PasswordInputProps extends Omit<FormInputProps, "type" | "rightElement"> {
  showStrength?: boolean;
  value?: string;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ showStrength = false, value = "", ...props }, ref) => {
    const [visible, setVisible] = React.useState(false);

    const getStrength = (pwd: string): { score: number; label: string; color: string } => {
      let score = 0;
      if (pwd.length >= 8) score++;
      if (pwd.length >= 12) score++;
      if (/[A-Z]/.test(pwd)) score++;
      if (/[0-9]/.test(pwd)) score++;
      if (/[^A-Za-z0-9]/.test(pwd)) score++;

      if (score <= 1) return { score, label: "Weak", color: "bg-crimson" };
      if (score <= 2) return { score, label: "Fair", color: "bg-orange-400" };
      if (score <= 3) return { score, label: "Good", color: "bg-yellow-400" };
      if (score <= 4) return { score, label: "Strong", color: "bg-tertiary" };
      return { score: 5, label: "Very Strong", color: "bg-tertiary" };
    };

    const strength = showStrength && value ? getStrength(value) : null;

    return (
      <div className="space-y-1">
        <FormInput
          ref={ref}
          type={visible ? "text" : "password"}
          value={value}
          rightElement={
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              className="text-on-surface-variant hover:text-primary transition-colors"
              aria-label={visible ? "Hide password" : "Show password"}
            >
              <span className="material-symbols-outlined text-[18px]">
                {visible ? "visibility_off" : "visibility"}
              </span>
            </button>
          }
          {...props}
        />
        {showStrength && value && strength && (
          <div className="space-y-1 pt-0.5">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    i <= strength.score ? strength.color : "bg-surface-container-highest"
                  }`}
                />
              ))}
            </div>
            <p className="text-[10px] text-on-surface-variant">
              Password strength:{" "}
              <span className={`font-bold ${
                strength.score <= 1 ? "text-crimson" :
                strength.score <= 2 ? "text-orange-400" :
                strength.score <= 3 ? "text-yellow-400" : "text-tertiary"
              }`}>
                {strength.label}
              </span>
            </p>
          </div>
        )}
      </div>
    );
  }
);
PasswordInput.displayName = "PasswordInput";

// ─── Primary Button ────────────────────────────────────────────────────────────
interface AuthButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingText?: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
}

export const AuthButton: React.FC<AuthButtonProps> = ({
  loading = false,
  loadingText = "Please wait...",
  children,
  variant = "primary",
  className = "",
  disabled,
  ...props
}) => {
  const base =
    "w-full py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-widest flex justify-center items-center gap-2 transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-primary-container text-white hover:brightness-110 crimson-glow hover:shadow-[0_8px_32px_rgba(255,83,91,0.4)]",
    outline:
      "border border-outline-variant text-on-surface hover:border-primary/50 hover:text-primary hover:bg-white/3",
    ghost: "text-primary hover:bg-primary/5",
  };

  return (
    <button
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <span className="material-symbols-outlined animate-spin text-[16px]">sync</span>
          {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
};

// ─── Divider ──────────────────────────────────────────────────────────────────
export const AuthDivider: React.FC<{ label?: string }> = ({ label = "or continue with" }) => (
  <div className="flex items-center gap-3">
    <div className="flex-1 h-px bg-white/8" />
    <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest whitespace-nowrap">
      {label}
    </span>
    <div className="flex-1 h-px bg-white/8" />
  </div>
);

// ─── Social Login Buttons ──────────────────────────────────────────────────────
interface SocialButtonProps {
  provider: "google" | "apple" | "facebook";
  onClick?: () => void;
}

const SOCIAL_CONFIG = {
  google: {
    label: "Google",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
    ),
  },
  apple: {
    label: "Apple",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.36c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.55-1.31 3.09-2.53 4.03zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
      </svg>
    ),
  },
  facebook: {
    label: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <path
          fill="#1877F2"
          d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
        />
      </svg>
    ),
  },
};

export const SocialButton: React.FC<SocialButtonProps> = ({ provider, onClick }) => {
  const config = SOCIAL_CONFIG[provider];
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center gap-2.5 flex-1 py-3 px-4 rounded-xl border border-white/8 bg-surface-container-lowest hover:bg-surface-container hover:border-white/15 transition-all duration-200 active:scale-[0.97] group"
      aria-label={`Continue with ${config.label}`}
    >
      {config.icon}
      <span className="text-[11px] font-bold text-on-surface group-hover:text-white transition-colors">
        {config.label}
      </span>
    </button>
  );
};

export const SocialLoginGroup: React.FC<{ onSocial?: (provider: string) => void }> = ({
  onSocial,
}) => (
  <div className="flex gap-2">
    {(["google", "apple", "facebook"] as const).map((p) => (
      <SocialButton key={p} provider={p} onClick={() => onSocial?.(p)} />
    ))}
  </div>
);

// ─── Alert Banner ─────────────────────────────────────────────────────────────
interface AlertBannerProps {
  type: "error" | "success" | "info";
  message: string;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({ type, message }) => {
  const config = {
    error: {
      bg: "bg-crimson/10 border-crimson/30",
      icon: "error",
      text: "text-crimson",
    },
    success: {
      bg: "bg-tertiary/10 border-tertiary/30",
      icon: "check_circle",
      text: "text-tertiary",
    },
    info: {
      bg: "bg-primary/10 border-primary/30",
      icon: "info",
      text: "text-primary",
    },
  }[type];

  return (
    <div
      className={`flex items-start gap-2.5 px-4 py-3 rounded-xl border text-xs ${config.bg}`}
      role="alert"
    >
      <span className={`material-symbols-outlined text-[16px] shrink-0 mt-0.5 ${config.text}`}>
        {config.icon}
      </span>
      <p className={`${config.text} font-medium leading-relaxed`}>{message}</p>
    </div>
  );
};

// ─── Checkbox ─────────────────────────────────────────────────────────────────
interface AuthCheckboxProps {
  id: string;
  label: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

export const AuthCheckbox: React.FC<AuthCheckboxProps> = ({
  id,
  label,
  checked,
  onChange,
  error,
}) => (
  <div className="space-y-1">
    <label htmlFor={id} className="flex items-start gap-2.5 cursor-pointer group">
      <div className="relative mt-0.5 shrink-0">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div
          className={`w-4 h-4 rounded border transition-all duration-200 flex items-center justify-center ${
            checked
              ? "bg-primary-container border-primary-container"
              : "bg-surface-container-lowest border-outline-variant group-hover:border-outline"
          }`}
        >
          {checked && (
            <span className="material-symbols-outlined text-white text-[12px]">check</span>
          )}
        </div>
      </div>
      <span className="text-[11px] text-on-surface-variant leading-relaxed">{label}</span>
    </label>
    {error && (
      <p className="text-[11px] text-crimson font-medium flex items-center gap-1 pl-6.5">
        <span className="material-symbols-outlined text-[13px]">error</span>
        {error}
      </p>
    )}
  </div>
);

// ─── OTP Input ─────────────────────────────────────────────────────────────────
interface OtpInputProps {
  length?: number;
  value: string[];
  onChange: (val: string[]) => void;
  onComplete?: (code: string) => void;
  error?: boolean;
}

export const OtpInput: React.FC<OtpInputProps> = ({
  length = 6,
  value,
  onChange,
  onComplete,
  error = false,
}) => {
  const inputsRef = React.useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (val: string, idx: number) => {
    const updated = [...value];
    // Handle paste
    if (val.length > 1) {
      const chars = val.replace(/\D/g, "").slice(0, length).split("");
      const filled = [...Array(length)].map((_, i) => chars[i] || "");
      onChange(filled);
      const nextIdx = Math.min(chars.length, length - 1);
      inputsRef.current[nextIdx]?.focus();
      if (chars.length === length) onComplete?.(filled.join(""));
      return;
    }
    updated[idx] = val.replace(/\D/g, "").slice(-1);
    onChange(updated);
    if (val && idx < length - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
    if (updated.every(Boolean) && updated.length === length) {
      onComplete?.(updated.join(""));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
    if (e.key === "Backspace" && !value[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && idx > 0) inputsRef.current[idx - 1]?.focus();
    if (e.key === "ArrowRight" && idx < length - 1) inputsRef.current[idx + 1]?.focus();
  };

  return (
    <div className="flex justify-center gap-2.5" role="group" aria-label="OTP input">
      {value.map((digit, idx) => (
        <input
          key={idx}
          ref={(el) => {
            inputsRef.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={length}
          value={digit}
          onChange={(e) => handleChange(e.target.value, idx)}
          onKeyDown={(e) => handleKeyDown(e, idx)}
          onFocus={(e) => e.target.select()}
          aria-label={`Digit ${idx + 1}`}
          className={`
            w-12 h-14 md:w-14 md:h-16 bg-surface-container-lowest border rounded-xl text-center
            text-xl font-bold text-white font-display tracking-widest
            focus:outline-none focus:ring-2 transition-all duration-200
            ${error
              ? "border-crimson/60 focus:ring-crimson/40 focus:border-crimson"
              : digit
              ? "border-primary/60 focus:ring-primary/40"
              : "border-outline-variant hover:border-outline focus:ring-primary/40 focus:border-primary/60"
            }
          `}
        />
      ))}
    </div>
  );
};
