"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { motion } from "framer-motion";
import Link from "next/link";

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  image: string;
  tag: string;
  tagType: "michelin" | "popular" | "new";
}

const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: "artiste-culinaire",
    name: "L'Artiste Culinaire",
    cuisine: "French",
    location: "Culinary District",
    rating: 4.9,
    deliveryTime: "25-35 min",
    deliveryFee: 4.5,
    tag: "Michelin Recommended",
    tagType: "michelin",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWTfVPY_2kJAWwGu781fFyr-3LO21BiALBbrtyYZhV7tDVMXpB1ZmZwstvoWlXML16ihnhrNr-7C5aezCoqaUZrnXJhEkuXYYg6EaAAXXQ_NAm3oaEmBCy4-Rbm4--uKyRwWWPojawZySIr0b5ICWS0LPiu1JRTfbMyhaqhC3r0CiCT86Qk7YvZJFvm-Fx5HCgSaOTeYr-p2YIiMmPNq2aVJ5bf770MUdfq19uewlbZid9_fBCQuIqbfYlFcDxXZEBW4H31niBRvTw",
  },
  {
    id: "orizaba-sushi",
    name: "Orizaba Sushi Lounge",
    cuisine: "Japanese",
    location: "Downtown",
    rating: 4.8,
    deliveryTime: "30-40 min",
    deliveryFee: 5.0,
    tag: "Michelin Selection",
    tagType: "michelin",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWD59I5-JxznjNM21xRHaxLAJdRUYvW-l9JvuL8pckRc60ILXC72w3115e5MMwc1uXqwZ-AdIrYwAWuOT5Yatu9tnCHY5fCQ9k5Ke3q_UrHbGMgphGEtaPz-etU7jO43izT5BjH1py_deg2Ug1aFBJIRZAonOGsyVmIYsrT3QBZ15_4lEQeX6zKlSDegK7CRMVfc6i0rypiEdd_WT3yRREp0wOICzdFuC0WXclSHLa1Idrb4sc-81MSdgTQqCumL6nIHlEY0lyyROZ",
  },
  {
    id: "veranda-heights",
    name: "Veranda Heights",
    cuisine: "European",
    location: "Southside",
    rating: 4.7,
    deliveryTime: "20-30 min",
    deliveryFee: 4.0,
    tag: "Popular Choice",
    tagType: "popular",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIflbCpAD0tch5pbXjjqcV-gMFw9Q9D_bVrYzx2NpA4JZCulRoA3K8PgK493MoPR2beb1mVsHfb1VrGHRpWq2Ffh2Swx17SKOlH2Pgrea_eQy3LFoRKzFHVdumAkso8SyNsbVdgnUoPNn3beulO5U0sUjGMaLcpB7FlhV1nYvG0jJEvtlDY-gmKkf3OUvcl2bnoqYQcNxlhWnwhRZoyXukvkhoWZgTPA-9WxUIl1q1UVg0U1QnEn9_UD0_ce9e8hcsSRLocEXKNaOy",
  },
  {
    id: "iron-ember",
    name: "Iron & Ember",
    cuisine: "Steakhouse",
    location: "West Port",
    rating: 4.9,
    deliveryTime: "35-45 min",
    deliveryFee: 6.0,
    tag: "New Arrival",
    tagType: "new",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB2EbVj4GI3pGyxq0uprc70WWGOdk7hfeqnzOzICMXJj2Y5HUJedUa85k3LS-Sa13M1V_FfZYJgNa62BKEUcKwW_kQSkNoMYOJfRaF9V3eqyngBs7S2JFWVbz4lLJw9EkUTgkkSaH_hlNswf2tBMNUYoWE2sP9L0Hr12--lCYH90QWBBE15hlwj3yey7GLIINdlSZgfiFuQ_mKLPCAc1GC__ZmjN4S579NsEQO170EbV4byXx9outQ1XaGbcKE0Uwh5yeBoExofLXr8",
  },
  {
    id: "bistro-etoile",
    name: "Bistro de L'Étoile",
    cuisine: "French",
    location: "Downtown",
    rating: 4.6,
    deliveryTime: "15-25 min",
    deliveryFee: 3.5,
    tag: "Popular Choice",
    tagType: "popular",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuASzeKqQgTU2lhk8vsnC3cJdRqOSSo2pyvHmHCOJH5VytUy4a3iyGpkxMTbD2ghefjrTTJmIeDKbeyJaik1mD-kG6fb2UM-bpoD_WNdHJKhg-HTygfSbIVcjERzY945k-0WgmrYn_vmIKaSbpdDqM8XqfCqtWFtB9UQr7zvOcNSm2b1XzL3FqbBtkHcVgWVc3L1Y42WNwWOhsQxvLl7Bz7kraeZTA6h9DaAxrix5y9GGVP0OPhTwhE1aI6piw4YetW4ZdnVnP5Ib0Za",
  },
];

function DiscoveryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTag, setSelectedTag] = useState("All");
  const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>(MOCK_RESTAURANTS);

  // Sync state from query parameters
  useEffect(() => {
    const q = searchParams.get("q") || "";
    const category = searchParams.get("category") || "All";
    const tag = searchParams.get("tag") || "All";

    setSearchQuery(q);
    setSelectedCategory(category);
    setSelectedTag(tag);
  }, [searchParams]);

  // Apply filters
  useEffect(() => {
    let result = MOCK_RESTAURANTS;

    // Search Query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) => r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter((r) => r.cuisine === selectedCategory);
    }

    // Tag filter
    if (selectedTag !== "All") {
      result = result.filter((r) => r.tagType === selectedTag);
    }

    setFilteredRestaurants(result);
  }, [searchQuery, selectedCategory, selectedTag]);

  const updateFilters = (cat: string, tag: string, q: string) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (cat !== "All") params.set("category", cat);
    if (tag !== "All") params.set("tag", tag);
    router.push(`/discovery?${params.toString()}`);
  };

  const categories = ["All", "French", "Japanese", "Steakhouse", "European"];
  const tags = [
    { label: "All Reviews", value: "All" },
    { label: "Michelin Selections", value: "michelin" },
    { label: "Popular Venues", value: "popular" },
    { label: "New Launches", value: "new" },
  ];

  return (
    <main className="flex-grow pt-24 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto w-full">
      {/* Search & Location Bar (Mobile details/discovery) */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10">
        <div>
          <h1 className="font-display text-3xl font-bold text-primary">Discover Culinary Excellence</h1>
          <p className="text-on-surface-variant text-xs mt-1">Explore invite-only kitchens and chef-crafted menus.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-grow md:w-80">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                updateFilters(selectedCategory, selectedTag, e.target.value);
              }}
              placeholder="Search by keyword..."
              className="bg-surface-container border border-outline-variant rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-primary w-full"
            />
          </div>
        </div>
      </div>

      {/* Trending Now Slider Section */}
      <section className="mb-12">
        <h2 className="font-display text-xl font-bold text-white mb-6">Trending Now</h2>
        <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar snap-x no-scrollbar md:custom-scrollbar">
          {MOCK_RESTAURANTS.slice(1, 4).map((rest) => (
            <div key={rest.id} className="min-w-[300px] md:min-w-[420px] snap-start group relative">
              <div className="relative h-60 rounded-xl overflow-hidden glass-card border border-white/5">
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-10" />
                <img
                  src={rest.image}
                  alt={rest.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                />
                <div className="absolute bottom-5 left-5 z-20">
                  <span
                    className={`text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-sm mb-2 inline-block ${
                      rest.tagType === "michelin"
                        ? "bg-primary-container text-white"
                        : rest.tagType === "popular"
                        ? "bg-tertiary-container text-on-tertiary-container"
                        : "bg-white/10 text-white"
                    }`}
                  >
                    {rest.tag}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{rest.name}</h3>
                  <p className="text-white/60 text-xs mt-1">
                    {rest.location} • {rest.cuisine} Cuisine
                  </p>
                  <Link
                    href={`/restaurant/${rest.id}`}
                    className="text-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 mt-3 group-hover:gap-2 transition-all"
                  >
                    View Menu <span className="material-symbols-outlined text-[14px]">east</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-4 gap-4">
          {/* Cuisine Categories */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  updateFilters(cat, selectedTag, searchQuery);
                }}
                className={`px-4 py-2 rounded-lg font-body text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                  selectedCategory === cat
                    ? "bg-primary-container text-white border-primary-container"
                    : "bg-white/5 border-white/5 text-on-surface-variant hover:border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Tags */}
          <div className="flex gap-2">
            {tags.map((tg) => (
              <button
                key={tg.value}
                onClick={() => {
                  setSelectedTag(tg.value);
                  updateFilters(selectedCategory, tg.value, searchQuery);
                }}
                className={`px-3 py-1.5 rounded-lg font-body text-[11px] font-bold uppercase tracking-wider transition-all border ${
                  selectedTag === tg.value
                    ? "bg-white/10 text-primary border-primary/30"
                    : "bg-transparent border-white/5 text-on-surface-variant hover:text-white"
                }`}
              >
                {tg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Restaurants Grid */}
        {filteredRestaurants.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <span className="material-symbols-outlined text-[48px] text-white/10">restaurant_menu</span>
            <h3 className="font-display font-semibold text-white">No kitchens found</h3>
            <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
              We couldn't find any restaurants matching your query. Adjust your filter options or keyword search.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSelectedTag("All");
                setSearchQuery("");
                router.push("/discovery");
              }}
              className="bg-white/5 border border-white/10 text-white font-body text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-lg hover:bg-white/10 transition-all mt-4"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((rest) => (
              <motion.div
                key={rest.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-surface-container-low overflow-hidden">
                    <img
                      src={rest.image}
                      alt={rest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span
                        className={`text-[8px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-sm ${
                          rest.tagType === "michelin"
                            ? "bg-primary-container text-white"
                            : rest.tagType === "popular"
                            ? "bg-tertiary-container text-on-tertiary-container"
                            : "bg-white/15 text-white"
                        }`}
                      >
                        {rest.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-display font-semibold text-base text-white">{rest.name}</h3>
                      <div className="flex items-center gap-0.5 text-primary">
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                          star
                        </span>
                        <span className="font-mono text-xs font-bold">{rest.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-on-surface-variant">
                      {rest.location} • {rest.cuisine} Cuisine
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex justify-between items-center border-t border-white/5 mt-4">
                  <div className="flex gap-4">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-on-surface-variant block">Delivery</span>
                      <span className="text-xs font-semibold text-white">{rest.deliveryTime}</span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-on-surface-variant block">Fee</span>
                      <span className="text-xs font-semibold text-white">
                        {rest.deliveryFee === 0 ? "Free" : `$${rest.deliveryFee.toFixed(2)}`}
                      </span>
                    </div>
                  </div>
                  <Link
                    href={`/restaurant/${rest.id}`}
                    className="bg-white/5 border border-white/10 hover:bg-primary-container hover:border-primary-container text-white font-body text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg transition-all"
                  >
                    View Menu
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default function DiscoveryPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <ShaderBackground />
      <Suspense fallback={
        <div className="flex-grow flex items-center justify-center pt-20">
          <span className="text-primary font-bold text-xs uppercase tracking-widest animate-pulse">Loading Kitchens...</span>
        </div>
      }>
        <DiscoveryContent />
      </Suspense>
      <Footer />
    </div>
  );
}
