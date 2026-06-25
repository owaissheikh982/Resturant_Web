"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { useAuth } from "@/providers/AuthContext";
import { motion } from "framer-motion";

export default function LoyaltyPage() {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  const mockHistory = [
    { date: "June 25, 2026", desc: "Points Earned (Order EP-9482)", change: "+80 pts", status: "completed" },
    { date: "June 22, 2026", desc: "Points Earned (Order EP-4421)", change: "+80 pts", status: "completed" },
    { date: "June 18, 2026", desc: "Points Earned (Order EP-8932)", change: "+120 pts", status: "completed" },
    { date: "June 10, 2026", desc: "Referral Bonus (Alfred Pennyworth)", change: "+100 pts", status: "completed" },
    { date: "May 20, 2026", desc: "Elite Milestone Welcome Reward", change: "+500 pts", status: "completed" },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://epicure.com/join?ref=BRUCE1989");
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const points = user ? user.points : 1250;
  const tier = user ? user.tier : "Elite";

  // Tier perks data
  const tiers = [
    { name: "Bronze", req: "0 pts", perk: "Earn 10 points per $10 spent.", active: tier === "Bronze" },
    { name: "Silver", req: "200 pts", perk: "Priority booking, free dessert on birthday.", active: tier === "Silver" },
    { name: "Gold", req: "500 pts", perk: "Dedicated rider dispatch, special chef invites.", active: tier === "Gold" },
    { name: "Elite", req: "1,000 pts", perk: "Waived delivery fees, unlimited premium add-ons.", active: tier === "Elite" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <ShaderBackground />

      <main className="flex-grow pt-32 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto w-full">
        <div className="max-w-4xl mx-auto space-y-10">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white">Loyalty & Rewards</h1>
            <p className="text-on-surface-variant text-xs mt-1">Unlock exclusive gastronomic benefits as you earn points.</p>
          </div>

          {/* Points Balance Card */}
          <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-[80px] -z-10" />

            <div className="space-y-2">
              <span className="bg-primary/20 text-primary text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {tier} status
              </span>
              <div className="flex items-baseline gap-2 pt-2">
                <span className="font-display text-4xl md:text-5xl font-bold text-white">{points}</span>
                <span className="font-display text-lg text-primary font-semibold">Points</span>
              </div>
              <p className="text-xs text-on-surface-variant max-w-sm pt-1">
                You are currently in the highest tier. Keep ordering to maintain waived delivery privileges.
              </p>
            </div>

            {/* Referral program */}
            <div className="w-full md:w-80 bg-obsidian/60 border border-white/5 rounded-2xl p-5 space-y-4">
              <div>
                <h4 className="text-xs font-bold text-white">Refer a Friend</h4>
                <p className="text-[10px] text-on-surface-variant mt-0.5">Share your link and earn 100 points each.</p>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value="epicure.com/join?ref=BRUCE1989"
                  className="bg-surface-container border border-outline-variant rounded-lg px-3 py-1.5 text-[10px] text-white w-full focus:outline-none select-all font-mono"
                />
                <button
                  onClick={handleCopyLink}
                  className="bg-primary-container text-white px-3 py-1.5 rounded-lg font-body text-[10px] font-bold uppercase tracking-wider hover:brightness-110 transition-all shrink-0"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </div>

          {/* Tier Overview */}
          <section className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Membership Tiers</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {tiers.map((t) => (
                <div
                  key={t.name}
                  className={`glass-card p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                    t.active
                      ? "border-primary-container bg-primary-container/10 shadow-lg shadow-primary/5 scale-102"
                      : "border-white/5 bg-white/[0.01]"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className={`text-xs font-bold uppercase tracking-wider ${
                        t.active ? "text-primary" : "text-white/60"
                      }`}>
                        {t.name}
                      </span>
                      {t.active && (
                        <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                      )}
                    </div>
                    <span className="text-[10px] text-on-surface-variant block">{t.req}</span>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed pt-2">{t.perk}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Points History Ledger */}
          <section className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Rewards History</h2>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/5">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-white/[0.02] border-b border-white/5 font-bold uppercase text-[9px] text-on-surface-variant tracking-wider">
                    <th className="p-4">Date</th>
                    <th className="p-4">Description</th>
                    <th className="p-4">Points</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-body">
                  {mockHistory.map((item, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.01] transition-colors">
                      <td className="p-4 font-mono text-[11px] text-on-surface-variant">{item.date}</td>
                      <td className="p-4 font-semibold text-white">{item.desc}</td>
                      <td className="p-4 font-mono text-primary font-bold">{item.change}</td>
                      <td className="p-4 uppercase text-[9px] font-bold text-tertiary">{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
