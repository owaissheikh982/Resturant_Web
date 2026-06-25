"use client";

import React, { useState } from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubmitted(true);
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="w-full py-16 bg-surface border-t border-outline-variant relative z-10 shrink-0">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4 md:px-8 max-w-[1440px] mx-auto">
        {/* Brand Column */}
        <div className="space-y-4">
          <Link href="/" className="font-display text-xl font-bold text-primary block">
            EPICURE
          </Link>
          <p className="font-body text-xs text-on-surface-variant leading-relaxed">
            Defining the future of luxury culinary logistics and high-performance dining ecosystems across the globe.
          </p>
        </div>

        {/* Platform Column */}
        <div className="space-y-4">
          <h4 className="font-body text-xs font-bold text-white uppercase tracking-widest">Platform</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/discovery" className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors">
                Browse Restaurants
              </Link>
            </li>
            <li>
              <Link href="/loyalty" className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors">
                Membership Perks
              </Link>
            </li>
            <li>
              <Link href="/support" className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors">
                Concierge Support
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Company Column */}
        <div className="space-y-4">
          <h4 className="font-body text-xs font-bold text-white uppercase tracking-widest">Company</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors">
                Sustainability
              </a>
            </li>
            <li>
              <a href="#" className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors">
                Partner Portal
              </a>
            </li>
            <li>
              <a href="#" className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors">
                Media Kit
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-4">
          <h4 className="font-body text-xs font-bold text-white uppercase tracking-widest">Newsletter</h4>
          {newsletterSubmitted ? (
            <p className="font-body text-xs text-tertiary">Thank you for subscribing to Epicure updates.</p>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex border-b border-white/20 pb-1.5 mt-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email address"
                className="bg-transparent border-none focus:ring-0 w-full text-xs text-on-surface py-1 focus:outline-none"
              />
              <button type="submit" className="text-primary hover:text-primary-container transition-colors">
                <span className="material-symbols-outlined text-[20px] align-middle">east</span>
              </button>
            </form>
          )}
          <p className="font-body text-[10px] text-on-surface-variant leading-relaxed pt-2">
            Subscribe to receive notifications about invite-only restaurant launches and culinary experiences.
          </p>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-white/5 px-4 md:px-8 max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="font-body text-[10px] text-on-surface-variant tracking-wider uppercase opacity-85">
          © 2026 EPICURE ECOSYSTEM. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[18px]">public</span>
          </a>
          <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[18px]">star</span>
          </a>
          <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[18px]">restaurant</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
