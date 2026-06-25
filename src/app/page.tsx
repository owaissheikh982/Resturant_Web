"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { motion } from "framer-motion";

export default function LandingPage() {
  const router = useRouter();
  const [addressInput, setAddressInput] = useState("");

  const handleExplore = (e: React.FormEvent) => {
    e.preventDefault();
    if (addressInput.trim()) {
      router.push(`/discovery?addr=${encodeURIComponent(addressInput.trim())}`);
    } else {
      router.push("/discovery");
    }
  };

  const categories = [
    {
      name: "French Gastronomy",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWTfVPY_2kJAWwGu781fFyr-3LO21BiALBbrtyYZhV7tDVMXpB1ZmZwstvoWlXML16ihnhrNr-7C5aezCoqaUZrnXJhEkuXYYg6EaAAXXQ_NAm3oaEmBCy4-Rbm4--uKyRwWWPojawZySIr0b5ICWS0LPiu1JRTfbMyhaqhC3r0CiCT86Qk7YvZJFvm-Fx5HCgSaOTeYr-p2YIiMmPNq2aVJ5bf770MUdfq19uewlbZid9_fBCQuIqbfYlFcDxXZEBW4H31niBRvTw",
      tag: "French",
    },
    {
      name: "Modern Japanese",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWD59I5-JxznjNM21xRHaxLAJdRUYvW-l9JvuL8pckRc60ILXC72w3115e5MMwc1uXqwZ-AdIrYwAWuOT5Yatu9tnCHY5fCQ9k5Ke3q_UrHbGMgphGEtaPz-etU7jO43izT5BjH1py_deg2Ug1aFBJIRZAonOGsyVmIYsrT3QBZ15_4lEQeX6zKlSDegK7CRMVfc6i0rypiEdd_WT3yRREp0wOICzdFuC0WXclSHLa1Idrb4sc-81MSdgTQqCumL6nIHlEY0lyyROZ",
      tag: "Japanese",
    },
    {
      name: "Artisanal Steakhouses",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2EbVj4GI3pGyxq0uprc70WWGOdk7hfeqnzOzICMXJj2Y5HUJedUa85k3LS-Sa13M1V_FfZYJgNa62BKEUcKwW_kQSkNoMYOJfRaF9V3eqyngBs7S2JFWVbz4lLJw9EkUTgkkSaH_hlNswf2tBMNUYoWE2sP9L0Hr12--lCYH90QWBBE15hlwj3yey7GLIINdlSZgfiFuQ_mKLPCAc1GC__ZmjN4S579NsEQO170EbV4byXx9outQ1XaGbcKE0Uwh5yeBoExofLXr8",
      tag: "Steakhouse",
    },
    {
      name: "European Fusion",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIflbCpAD0tch5pbXjjqcV-gMFw9Q9D_bVrYzx2NpA4JZCulRoA3K8PgK493MoPR2beb1mVsHfb1VrGHRpWq2Ffh2Swx17SKOlH2Pgrea_eQy3LFoRKzFHVdumAkso8SyNsbVdgnUoPNn3beulO5U0sUjGMaLcpB7FlhV1nYvG0jJEvtlDY-gmKkf3OUvcl2bnoqYQcNxlhWnwhRZoyXukvkhoWZgTPA-9WxUIl1q1UVg0U1QnEn9_UD0_ce9e8hcsSRLocEXKNaOy",
      tag: "European",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <ShaderBackground />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative h-[870px] min-h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div
              className="w-full h-full bg-cover bg-center bg-no-repeat scale-105"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCcz46ENsAxhJkbLHNyMi1H1uKBePVbN3K49yUZ-yje-rdu6nQ76Ub5NTiQAdVBn4-eyWWcAOUvelJ-vOb862lbsGRs_M82VLqfVdiQ3eaUAJdu8qrkp1OXK35_xDc34ZVHyMqrhelYexizeKW9aWb5M8BV-YMkIDXvKWxAQdpYQXQKI2a03nmZbPpOqIPaW4A4jQ4CRRj07tNFbByzsE6-Ml_dHIcU_xufl7eX7cN7Q9VezUcXbL7OxUnUQGlu62fVphfEEFfJE3Ni')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/70 to-transparent" />
          </div>

          <div className="relative z-10 px-4 md:px-8 max-w-[1440px] mx-auto w-full">
            <div className="max-w-2xl">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-5xl md:text-6xl font-bold mb-6 leading-none text-white"
              >
                CULINARY <br />
                <span className="text-gradient-crimson">EXCELLENCE,</span> <br />
                DELIVERED.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-base md:text-lg text-on-surface-variant mb-10 max-w-lg leading-relaxed"
              >
                Experience the finest dining from the city's most exclusive kitchens, delivered with precision and
                sophistication to your doorstep.
              </motion.p>

              <motion.form
                onSubmit={handleExplore}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card p-2 rounded-xl flex items-center max-w-xl"
              >
                <span className="material-symbols-outlined px-3 text-primary text-[24px]">location_on</span>
                <input
                  type="text"
                  value={addressInput}
                  onChange={(e) => setAddressInput(e.target.value)}
                  placeholder="Enter your delivery location"
                  className="bg-transparent border-none focus:outline-none focus:ring-0 w-full text-white placeholder:text-on-surface-variant/40 font-body text-sm py-2"
                />
                <button
                  type="submit"
                  className="bg-crimson crimson-glow text-white px-8 py-3 rounded-lg font-body text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shrink-0"
                >
                  EXPLORE
                </button>
              </motion.form>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 px-4 md:px-8 max-w-[1440px] mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-primary font-body text-[10px] font-bold uppercase tracking-widest block mb-1">
                Curated Collections
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Browse by Category</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                onClick={() => router.push(`/discovery?category=${encodeURIComponent(cat.tag)}`)}
                className="relative h-72 rounded-xl overflow-hidden glass-card cursor-pointer group border border-white/5"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent z-10" />
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <h3 className="font-display text-lg font-semibold text-white">{cat.name}</h3>
                  <span className="text-primary font-body text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 mt-2 group-hover:gap-2 transition-all">
                    Explore <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Value Proposition / Logistics */}
        <section className="py-20 bg-white/[0.01] border-y border-white/5">
          <div className="px-4 md:px-8 max-w-[1440px] mx-auto">
            <div className="max-w-xl mb-12">
              <span className="text-primary font-body text-[10px] font-bold uppercase tracking-widest block mb-1">
                The Logistics
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Redefining hospitality delivery.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-4">
                <span className="material-symbols-outlined text-[36px] text-primary">verified_user</span>
                <h3 className="font-display text-lg font-semibold text-white">Michelin Standards</h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  Every partner restaurant is hand-selected. We uphold rigorous standards to ensure the culinary
                  integrity of your meal.
                </p>
              </div>

              <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-4">
                <span className="material-symbols-outlined text-[36px] text-primary">thermostat</span>
                <h3 className="font-display text-lg font-semibold text-white">Thermal Precision</h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  Our custom courier cases use state-of-the-art temperature regulations. Hot dishes stay hot, and cold
                  seafood stays ice-chilled.
                </p>
              </div>

              <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-4">
                <span className="material-symbols-outlined text-[36px] text-primary">airport_shuttle</span>
                <h3 className="font-display text-lg font-semibold text-white">White-Glove Fleet</h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  Trained professional couriers handle deliveries with absolute care, prioritizing prompt arrival and
                  seamless handoffs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* App Promo Section */}
        <section className="py-20 px-4 md:px-8 max-w-[1440px] mx-auto">
          <div className="glass-card rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden border border-white/10 relative">
            <div className="flex-1 space-y-6">
              <span className="bg-crimson/20 text-crimson font-body text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                Mobile Exclusive
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
                The Epicure Experience <br />
                in your pocket.
              </h2>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed max-w-md">
                Unlock real-time order tracking, exclusive member-only menus, and seamless reservations with our native
                mobile application.
              </p>
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-4 bg-obsidian p-3 rounded-xl border border-white/10">
                  <div className="w-20 h-20 bg-white p-1 rounded-lg">
                    <img
                      className="w-full h-full object-contain"
                      alt="QR Code"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD05tl4GNJfI5U76zwotlcQyttwQS7BBkuAqjhSDsf0ra1pgVu1gp18RwZJZptAT_5u6J2lPGUd6hQjuIf2Ka4bfqHBDw5aeAElH0Uu9AoQX881n5QNb-rLB5FwJ3z_qo_qCG5XsekYOGtLtaHFgFV0kx4uy3OMLu8yccILu5bOcr-mfUOsHCSfogXhpI7Vs0INKwMXjw5-zyVzL7y4j0n141w6cWAIw6kVbZxeWpsKx1lZjHEz5QZF6iMJ_IBjQc-SosfdQ9ZcTdRX"
                    />
                  </div>
                  <div>
                    <p className="font-body text-xs font-bold text-white uppercase tracking-wider">Scan to Download</p>
                    <p className="text-[10px] text-on-surface-variant mt-0.5">iOS & Android Compatible</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 justify-center">
                  <button className="bg-obsidian border border-white/10 px-6 py-2 rounded-lg flex items-center gap-3 hover:bg-white/5 transition-all text-left">
                    <span className="material-symbols-outlined text-primary text-[20px]">phone_iphone</span>
                    <div>
                      <p className="text-[9px] uppercase font-bold text-white/50">Download on the</p>
                      <p className="text-xs font-bold text-white leading-none">App Store</p>
                    </div>
                  </button>
                  <button className="bg-obsidian border border-white/10 px-6 py-2 rounded-lg flex items-center gap-3 hover:bg-white/5 transition-all text-left">
                    <span className="material-symbols-outlined text-primary text-[20px]">shop</span>
                    <div>
                      <p className="text-[9px] uppercase font-bold text-white/50">Get it on</p>
                      <p className="text-xs font-bold text-white leading-none">Google Play</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full relative hidden md:block">
              <div
                className="w-full h-[450px] bg-cover bg-center rounded-2xl crimson-glow border border-white/10"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC0KgALXi-4gxWMgHLKtqnp70nkRcCR-Qg1_q7_6HfVnQuOeYde2O1asJSDlzo6Wp23XLdzOE4QCrieoilvCL4y46MpSpQHAWjVVNDevcr6K6tt1d2Jhoh6iT4UHD-2p50JoyGA9q4o-L17Hke0IkSkTLH_UtlWlsPpba5lfGPgeHWDE5PyAqJruQSYIi-Y0uCYGnFQxsg5n-fcXOjE0XrIkbv3owRJShdtr306wUkPCT9qg2Sv9xp924TSC-FbkL7UDlUxPLgkr-kF')",
                }}
              />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
