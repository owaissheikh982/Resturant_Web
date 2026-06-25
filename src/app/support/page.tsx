"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { motion, AnimatePresence } from "framer-motion";

export default function SupportPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [subject, setSubject] = useState("");
  const [department, setDepartment] = useState("concierge");
  const [message, setMessage] = useState("");

  const faqs = [
    {
      q: "How does white-glove culinary logistics work?",
      a: "Our couriers undergo rigorous training in luxury hospitality. We utilize custom thermal-sealed carrying cases designed to lock in heat for cooked items or maintain dry-ice chilling for oysters and caviar.",
    },
    {
      q: "Can I schedule orders in advance?",
      a: "Yes. During checkout, you can specify scheduling preferences or reserve specific time frames up to 7 days in advance to ensure your culinary selection arrives precisely when desired.",
    },
    {
      q: "What is the Epicure Elite Waiver?",
      a: "Elite membership status waives all delivery charges on any kitchen order, provides direct access to restricted chef-only tasting items, and grants priority rider dispatch in inclement weather.",
    },
    {
      q: "How are dietary requirements and allergies handled?",
      a: "Each restaurant listing features a direct contact option. Additionally, chef details are specified on product details where you can add special request notes that go directly to the kitchen line.",
    },
  ];

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subject && message) {
      setTicketSubmitted(true);
      setSubject("");
      setMessage("");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <ShaderBackground />

      <main className="flex-grow pt-32 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto w-full">
        <div className="max-w-4xl mx-auto space-y-12">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white">Concierge & Support</h1>
            <p className="text-on-surface-variant text-xs mt-1">Direct support channel for our elite dining members.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Side: Support Channels & FAQ */}
            <div className="md:col-span-2 space-y-8">
              {/* FAQ Accordion */}
              <section className="space-y-4">
                <h2 className="font-display text-lg font-semibold text-white">Frequently Asked Questions</h2>
                <div className="space-y-2">
                  {faqs.map((faq, idx) => {
                    const isOpen = activeFaq === idx;
                    return (
                      <div
                        key={idx}
                        className="glass-card rounded-xl border border-white/5 overflow-hidden transition-all"
                      >
                        <button
                          onClick={() => setActiveFaq(isOpen ? null : idx)}
                          className="w-full p-4 flex justify-between items-center text-left focus:outline-none"
                        >
                          <span className="text-xs font-semibold text-white">{faq.q}</span>
                          <span className={`material-symbols-outlined text-[20px] text-primary transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}>
                            expand_more
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: "auto" }}
                              exit={{ height: 0 }}
                              className="overflow-hidden bg-white/[0.01]"
                            >
                              <p className="p-4 pt-0 text-xs text-on-surface-variant leading-relaxed">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Direct Channels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="glass-card p-5 rounded-xl border border-white/5 space-y-2">
                  <span className="material-symbols-outlined text-primary text-[24px]">mail</span>
                  <h3 className="text-xs font-bold text-white">Email Concierge</h3>
                  <p className="text-xs text-on-surface-variant leading-normal">
                    concierge@epicure.com
                  </p>
                  <p className="text-[10px] text-white/40 leading-normal">Typical response within 15 minutes.</p>
                </div>
                <div className="glass-card p-5 rounded-xl border border-white/5 space-y-2">
                  <span className="material-symbols-outlined text-primary text-[24px]">phone</span>
                  <h3 className="text-xs font-bold text-white">Hotline Support</h3>
                  <p className="text-xs text-on-surface-variant leading-normal">
                    +1 (555) 019-3946
                  </p>
                  <p className="text-[10px] text-white/40 leading-normal">Dedicated line for Elite & Gold tiers.</p>
                </div>
              </div>
            </div>

            {/* Right Side: Ticket Submission Form */}
            <aside className="w-full">
              <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6">
                <div>
                  <h3 className="font-display font-semibold text-sm text-white">Submit Ticket</h3>
                  <p className="text-[10px] text-on-surface-variant mt-0.5">Open a formal concierge inquiry.</p>
                </div>

                {ticketSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4 text-center py-6"
                  >
                    <span className="material-symbols-outlined text-tertiary text-[48px]">check_circle</span>
                    <div>
                      <h4 className="text-xs font-bold text-white">Inquiry Submitted</h4>
                      <p className="text-[10px] text-on-surface-variant leading-relaxed mt-1">
                        Our Concierge Desk has received your request and will follow up shortly via email.
                      </p>
                    </div>
                    <button
                      onClick={() => setTicketSubmitted(false)}
                      className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-body text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg transition-all"
                    >
                      New Ticket
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleTicketSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[9px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Department
                      </label>
                      <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none"
                      >
                        <option value="concierge">Concierge Services</option>
                        <option value="culinary">Chef & Culinary Requests</option>
                        <option value="logistics">Logistics & Courier Delivery</option>
                        <option value="billing">Billing & Membership Perks</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Inquiry Subject
                      </label>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Subject summary..."
                        className="bg-surface-container border border-outline-variant rounded-lg px-3 py-2 text-xs text-white w-full focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Details Message
                      </label>
                      <textarea
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={4}
                        placeholder="Specify details of your request here..."
                        className="bg-surface-container border border-outline-variant rounded-lg p-3 text-xs text-white w-full focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary-container text-white py-3 rounded-lg font-body text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all text-center block"
                    >
                      Submit Ticket
                    </button>
                  </form>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
