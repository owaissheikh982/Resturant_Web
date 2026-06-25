"use client";

import React, { useState, useEffect, use } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { DishDetailsModal, Dish } from "@/components/menu/DishDetailsModal";
import { useCart } from "@/providers/CartContext";
import { useAuth } from "@/providers/AuthContext";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

interface RestaurantMenu {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviewCount: string;
  coverImage: string;
  deliveryTime: string;
  deliveryFee: number;
  tags: string[];
  menu: {
    categoryName: string;
    categoryId: string;
    items: Dish[];
  }[];
}

const MENU_DATA: Record<string, RestaurantMenu> = {
  "artiste-culinaire": {
    id: "artiste-culinaire",
    name: "L'Artiste Culinaire",
    cuisine: "French",
    rating: 4.9,
    reviewCount: "1.2k+",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWTfVPY_2kJAWwGu781fFyr-3LO21BiALBbrtyYZhV7tDVMXpB1ZmZwstvoWlXML16ihnhrNr-7C5aezCoqaUZrnXJhEkuXYYg6EaAAXXQ_NAm3oaEmBCy4-Rbm4--uKyRwWWPojawZySIr0b5ICWS0LPiu1JRTfbMyhaqhC3r0CiCT86Qk7YvZJFvm-Fx5HCgSaOTeYr-p2YIiMmPNq2aVJ5bf770MUdfq19uewlbZid9_fBCQuIqbfYlFcDxXZEBW4H31niBRvTw",
    deliveryTime: "25-35 min",
    deliveryFee: 4.5,
    tags: ["Michelin Recommended", "Gourmet Selection"],
    menu: [
      {
        categoryName: "Signature Dishes",
        categoryId: "signature",
        items: [
          {
            name: "Truffle Wagyu Tartare",
            price: 38.0,
            description: "Hand-cut A5 Wagyu, black winter truffle, cured yolk, sourdough tuile.",
            image:
              "https://lh3.googleusercontent.com/aida-public/AB6AXuASzeKqQgTU2lhk8vsnC3cJdRqOSSo2pyvHmHCOJH5VytUy4a3iyGpkxMTbD2ghefjrTTJmIeDKbeyJaik1mD-kG6fb2UM-bpoD_WNdHJKhg-HTygfSbIVcjERzY945k-0WgmrYn_vmIKaSbpdDqM8XqfCqtWFtB9UQr7zvOcNSm2b1XzL3FqbBtkHcVgWVc3L1Y42WNwWOhsQxvLl7Bz7kraeZTA6h9DaAxrix5y9GGVP0OPhTwhE1aI6piw4YetW4ZdnVnP5Ib0Za",
            sizes: [
              { name: "Standard", extraPrice: 0 },
              { name: "Grand (Double wagyu)", extraPrice: 15 },
            ],
            spices: ["Mild", "Medium", "Elevated"],
            addons: [
              { name: "Extra White Truffle Shavings", price: 20 },
              { name: "Siberian Caviar", price: 30 },
            ],
          },
          {
            name: "Saffron Hokkaido Scallops",
            price: 42.0,
            description: "Pan-seared scallops, saffron infusion, edamame purée, citrus emulsion.",
            image:
              "https://lh3.googleusercontent.com/aida-public/AB6AXuBVtefMASCRK4KiTl4bMCqozLSRC-xyyWjjiI5US1k9j2WdXNIuiry8Cz2HZKj5kUNc6QwhFHiVUEu2qS2Y8P4uLo1rKecSALpPoNgGIGbFzY83jViwqzvIQTW0w8-FRDAPzRI-P6njdXApMc6Kv_5swNGEa4fTeIpCvi1z_GpPwOJ2RdQUeQjNx6QwgeXyVCzTqId7lAuMYqEBu7Q0TLP8PH1Z7IyCjt0J_lJNi60Y2HhqSsIKP-rjZCuy592EXqSd5iM4qrjEwSoF",
            sizes: [
              { name: "Standard", extraPrice: 0 },
              { name: "Grand Selection (4 Scallops)", extraPrice: 18 },
            ],
            spices: ["Mild", "Medium"],
            addons: [{ name: "Cured Quail Egg Yolk", price: 5 }],
          },
        ],
      },
      {
        categoryName: "Main Courses",
        categoryId: "mains",
        items: [
          {
            name: "Glazed Magret Duck",
            price: 54.0,
            description: "Cherry-balsamic reduction, parsnip silk, charred heirloom carrots.",
            image:
              "https://lh3.googleusercontent.com/aida-public/AB6AXuD8IrashwBWn0WL-Q4Rl7b23HMSteMKUjorUSAgtENSioE1LeoKKEDPzmfX1m1wgZImSYHovg4xm8nE43F5pBLsWIGtzw55ZuuLDhs6P0vOgSyq2Y8YxBRa6OuzHod3HQmeKUAHh-GDeoO7BnvmVcj1HtTYSNt0PAJDKOpx1bPSO0Qda2wMUV93u8XX9sE9ZptMUGQ_F0X1LeYwFwF4qJ6JEfkk5R3-dEq6_HL12ObE_mMT0beosvYqi4MLzCEz1U-mcA8i2ByUC0xv",
            sizes: [
              { name: "Standard", extraPrice: 0 },
              { name: "Gourmet Cut", extraPrice: 20 },
            ],
            spices: ["None"],
            addons: [{ name: "Pan-seared Foie Gras", price: 25 }],
          },
          {
            name: "48-Hour Short Rib",
            price: 62.0,
            description: "Soy-braised beef, smoky potato espuma, pickled shimeji, red wine jus.",
            image:
              "https://lh3.googleusercontent.com/aida-public/AB6AXuBSapzP39OKxlBw5h4m-Bi2pF9wFW9oytpF_6AQvPRV23ZZxG-XBOrLQ0FwqZ31AMowuHw9fMGvMuk4Q7_TqWovbGh6BgX-pM8pSjnc8sls9eJvS6FJWqlMZYNzzkPKsBnd1ytcYPKV8t0lygmjavA42i6NXKX2TuQj8bSr1g-SejBJnZ6cOyqKaIE4MqZPryVTFFPpPiL28P9zwhZO9gpky6iY952hed5pe5iGsWaLtIZ3odJ4ippuziplUMOjfsziBDDoNTu6Hb0_",
            sizes: [
              { name: "Standard", extraPrice: 0 },
              { name: "Grand Portion", extraPrice: 24 },
            ],
            spices: ["Medium", "Elevated"],
            addons: [{ name: "Truffle Butter Glaze", price: 8 }],
          },
        ],
      },
    ],
  },
  "orizaba-sushi": {
    id: "orizaba-sushi",
    name: "Orizaba Sushi Lounge",
    cuisine: "Japanese",
    rating: 4.8,
    reviewCount: "800+",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWD59I5-JxznjNM21xRHaxLAJdRUYvW-l9JvuL8pckRc60ILXC72w3115e5MMwc1uXqwZ-AdIrYwAWuOT5Yatu9tnCHY5fCQ9k5Ke3q_UrHbGMgphGEtaPz-etU7jO43izT5BjH1py_deg2Ug1aFBJIRZAonOGsyVmIYsrT3QBZ15_4lEQeX6zKlSDegK7CRMVfc6i0rypiEdd_WT3yRREp0wOICzdFuC0WXclSHLa1Idrb4sc-81MSdgTQqCumL6nIHlEY0lyyROZ",
    deliveryTime: "30-40 min",
    deliveryFee: 5.0,
    tags: ["Michelin Selection", "Luxury Sushi"],
    menu: [
      {
        categoryName: "Signature Sushi",
        categoryId: "signature",
        items: [
          {
            name: "Signature Nigiri Platter",
            price: 65.0,
            description: "Chef's selection of A5 Wagyu, fatty tuna, yellowtail, and sea urchin nigiri.",
            image:
              "https://lh3.googleusercontent.com/aida-public/AB6AXuAWD59I5-JxznjNM21xRHaxLAJdRUYvW-l9JvuL8pckRc60ILXC72w3115e5MMwc1uXqwZ-AdIrYwAWuOT5Yatu9tnCHY5fCQ9k5Ke3q_UrHbGMgphGEtaPz-etU7jO43izT5BjH1py_deg2Ug1aFBJIRZAonOGsyVmIYsrT3QBZ15_4lEQeX6zKlSDegK7CRMVfc6i0rypiEdd_WT3yRREp0wOICzdFuC0WXclSHLa1Idrb4sc-81MSdgTQqCumL6nIHlEY0lyyROZ",
            sizes: [
              { name: "Standard (8 pcs)", extraPrice: 0 },
              { name: "Elite Selection (12 pcs)", extraPrice: 30 },
            ],
            spices: ["None", "Wasabi Elevated"],
            addons: [{ name: "Gold Leaf Garnish", price: 10 }],
          },
        ],
      },
    ],
  },
  "veranda-heights": {
    id: "veranda-heights",
    name: "Veranda Heights",
    cuisine: "European",
    rating: 4.7,
    reviewCount: "950+",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIflbCpAD0tch5pbXjjqcV-gMFw9Q9D_bVrYzx2NpA4JZCulRoA3K8PgK493MoPR2beb1mVsHfb1VrGHRpWq2Ffh2Swx17SKOlH2Pgrea_eQy3LFoRKzFHVdumAkso8SyNsbVdgnUoPNn3beulO5U0sUjGMaLcpB7FlhV1nYvG0jJEvtlDY-gmKkf3OUvcl2bnoqYQcNxlhWnwhRZoyXukvkhoWZgTPA-9WxUIl1q1UVg0U1QnEn9_UD0_ce9e8hcsSRLocEXKNaOy",
    deliveryTime: "20-30 min",
    deliveryFee: 4.0,
    tags: ["Popular Choice", "Panoramic Dining"],
    menu: [
      {
        categoryName: "European Fusion",
        categoryId: "fusion",
        items: [
          {
            name: "Mediterranean Sea Bass",
            price: 48.0,
            description: "Fennel crust, heirloom tomato confit, olive tapenade.",
            image:
              "https://lh3.googleusercontent.com/aida-public/AB6AXuDIflbCpAD0tch5pbXjjqcV-gMFw9Q9D_bVrYzx2NpA4JZCulRoA3K8PgK493MoPR2beb1mVsHfb1VrGHRpWq2Ffh2Swx17SKOlH2Pgrea_eQy3LFoRKzFHVdumAkso8SyNsbVdgnUoPNn3beulO5U0sUjGMaLcpB7FlhV1nYvG0jJEvtlDY-gmKkf3OUvcl2bnoqYQcNxlhWnwhRZoyXukvkhoWZgTPA-9WxUIl1q1UVg0U1QnEn9_UD0_ce9e8hcsSRLocEXKNaOy",
          },
        ],
      },
    ],
  },
  "iron-ember": {
    id: "iron-ember",
    name: "Iron & Ember",
    cuisine: "Steakhouse",
    rating: 4.9,
    reviewCount: "1.4k+",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB2EbVj4GI3pGyxq0uprc70WWGOdk7hfeqnzOzICMXJj2Y5HUJedUa85k3LS-Sa13M1V_FfZYJgNa62BKEUcKwW_kQSkNoMYOJfRaF9V3eqyngBs7S2JFWVbz4lLJw9EkUTgkkSaH_hlNswf2tBMNUYoWE2sP9L0Hr12--lCYH90QWBBE15hlwj3yey7GLIINdlSZgfiFuQ_mKLPCAc1GC__ZmjN4S579NsEQO170EbV4byXx9outQ1XaGbcKE0Uwh5yeBoExofLXr8",
    deliveryTime: "35-45 min",
    deliveryFee: 6.0,
    tags: ["New Arrival", "Premium Grill"],
    menu: [
      {
        categoryName: "Dry-Aged Specialties",
        categoryId: "signature",
        items: [
          {
            name: "Smoked Filet Mignon",
            price: 58.0,
            description: "Wood-fired tenderloin, red wine reduction, truffle potato mash.",
            image:
              "https://lh3.googleusercontent.com/aida-public/AB6AXuB2EbVj4GI3pGyxq0uprc70WWGOdk7hfeqnzOzICMXJj2Y5HUJedUa85k3LS-Sa13M1V_FfZYJgNa62BKEUcKwW_kQSkNoMYOJfRaF9V3eqyngBs7S2JFWVbz4lLJw9EkUTgkkSaH_hlNswf2tBMNUYoWE2sP9L0Hr12--lCYH90QWBBE15hlwj3yey7GLIINdlSZgfiFuQ_mKLPCAc1GC__ZmjN4S579NsEQO170EbV4byXx9outQ1XaGbcKE0Uwh5yeBoExofLXr8",
            sizes: [
              { name: "8oz Filet", extraPrice: 0 },
              { name: "12oz Cut", extraPrice: 18 },
            ],
            spices: ["None"],
            addons: [{ name: "Roasted Bone Marrow", price: 12 }],
          },
        ],
      },
    ],
  },
};

interface RestaurantPageProps {
  params: Promise<{ id: string }>;
}

export default function RestaurantPage({ params }: RestaurantPageProps) {
  const { id: restaurantId } = use(params);
  const { user } = useAuth();
  const {
    addToCart,
    cartItems,
    subtotal,
    deliveryFee,
    discount,
    total,
    updateQuantity,
    removeFromCart,
    pendingRestaurantSwitch,
    confirmRestaurantSwitch,
    cancelRestaurantSwitch,
  } = useCart();

  const [restaurant, setRestaurant] = useState<RestaurantMenu | null>(null);
  const [activeCategory, setActiveCategory] = useState("");
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  const cartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  useEffect(() => {
    // Lookup restaurant details
    const data = MENU_DATA[restaurantId] || MENU_DATA["artiste-culinaire"];
    setRestaurant(data);
    if (data.menu.length > 0) {
      setActiveCategory(data.menu[0].categoryId);
    }
  }, [restaurantId]);

  // Scroll spy category highlighting
  useEffect(() => {
    const handleScroll = () => {
      if (!restaurant) return;
      let current = "";
      const sections = restaurant.menu.map((cat) => document.getElementById(cat.categoryId));

      sections.forEach((sec) => {
        if (sec) {
          const top = sec.offsetTop;
          if (window.scrollY >= top - 200) {
            current = sec.id;
          }
        }
      });

      if (current) {
        setActiveCategory(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [restaurant]);

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <span className="text-primary font-body text-xs font-bold uppercase tracking-widest animate-pulse">
          Setting the table...
        </span>
      </div>
    );
  }

  const handleAddClick = (dish: Dish) => {
    setSelectedDish(dish);
    setIsCustomizerOpen(true);
  };

  const handleCustomizationConfirm = (
    customization: { size: string; spice: string; addons: string[] },
    quantity: number,
    finalPrice: number
  ) => {
    if (!selectedDish) return;
    addToCart(
      {
        name: selectedDish.name,
        price: finalPrice,
        quantity,
        image: selectedDish.image,
        customizations: customization,
      },
      {
        id: restaurant.id,
        name: restaurant.name,
        fee: restaurant.deliveryFee,
      }
    );
    setIsCustomizerOpen(false);
    setSelectedDish(null);
  };

  const isEliteUser = user?.tier === "Elite";
  const adjustedDeliveryFee = isEliteUser ? 0 : deliveryFee;
  const adjustedTotal = Math.max(0, subtotal + adjustedDeliveryFee - discount);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <ShaderBackground />

      <main className="flex-grow pt-20">
        {/* Cinematic Header Cover */}
        <section className="relative h-[480px] min-h-[300px] w-full overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="w-full h-full bg-cover bg-center transition-all duration-1000 scale-105"
              style={{ backgroundImage: `url(${restaurant.coverImage})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent" />
          </div>

          <div className="relative h-full max-w-[1440px] mx-auto px-4 md:px-8 flex flex-col justify-end pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  {restaurant.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 bg-primary-container/20 border border-primary-container/10 text-primary font-body text-[9px] uppercase tracking-widest rounded"
                    >
                      {tag}
                    </span>
                  ))}
                  <div className="flex items-center gap-1 text-primary">
                    <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="font-mono text-xs font-bold">{restaurant.rating} ({restaurant.reviewCount})</span>
                  </div>
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-white">{restaurant.name}</h1>
                <p className="font-body text-xs text-on-surface-variant max-w-xl leading-relaxed">
                  Exquisite {restaurant.cuisine} cuisine crafted with precision in the heart of the culinary district.
                </p>
              </div>

              <div className="flex gap-4 shrink-0">
                <div className="glass-card px-5 py-3.5 rounded-xl flex flex-col items-center border border-white/5">
                  <span className="font-body text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">
                    Delivery Time
                  </span>
                  <span className="font-display text-sm font-semibold text-white mt-1">
                    {restaurant.deliveryTime}
                  </span>
                </div>
                <div className="glass-card px-5 py-3.5 rounded-xl flex flex-col items-center border border-white/5">
                  <span className="font-body text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">
                    Delivery Fee
                  </span>
                  <span className="font-display text-sm font-semibold text-white mt-1">
                    ${restaurant.deliveryFee.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu & Cart Navigation Grid */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 flex flex-col lg:flex-row gap-8">
          {/* Left Navigation Sidebar (Desktop Only) */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28 space-y-4">
              <h3 className="font-body text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-4">
                Categories
              </h3>
              <nav className="flex flex-col gap-1">
                {restaurant.menu.map((cat) => (
                  <a
                    key={cat.categoryId}
                    href={`#${cat.categoryId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const target = document.getElementById(cat.categoryId);
                      if (target) {
                        window.scrollTo({
                          top: target.offsetTop - 120,
                          behavior: "smooth",
                        });
                        setActiveCategory(cat.categoryId);
                      }
                    }}
                    className={`py-2.5 px-4 font-body text-xs font-bold transition-all border-l-2 ${
                      activeCategory === cat.categoryId
                        ? "text-primary border-primary pl-5 bg-white/[0.02]"
                        : "text-on-surface-variant border-transparent hover:text-white"
                    }`}
                  >
                    {cat.categoryName}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Middle: Dish Grid */}
          <div className="flex-grow space-y-12">
            {restaurant.menu.map((cat) => (
              <div key={cat.categoryId} id={cat.categoryId} className="scroll-mt-32 space-y-6">
                <div className="flex items-center gap-4">
                  <h2 className="font-display text-lg font-semibold text-white">{cat.categoryName}</h2>
                  <div className="h-[1px] flex-grow bg-white/10" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cat.items.map((dish) => (
                    <div
                      key={dish.name}
                      className="glass-card group p-4 rounded-xl flex gap-4 hover:border-primary/20 transition-all border border-white/5"
                    >
                      {dish.image && (
                        <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-surface-container-low border border-white/5">
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="flex-grow flex flex-col justify-between py-0.5">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-display text-sm font-semibold text-white group-hover:text-primary transition-colors leading-snug">
                              {dish.name}
                            </h4>
                            <span className="font-mono text-xs text-primary font-bold shrink-0">
                              ${dish.price.toFixed(2)}
                            </span>
                          </div>
                          <p className="font-body text-[11px] text-on-surface-variant mt-1.5 line-clamp-2 leading-relaxed">
                            {dish.description}
                          </p>
                        </div>
                        <button
                          onClick={() => handleAddClick(dish)}
                          className="mt-4 flex items-center justify-center gap-1.5 bg-white/5 hover:bg-primary-container text-white py-1.5 px-3.5 rounded-lg font-body text-[10px] font-bold uppercase tracking-wider transition-all w-fit active:scale-95"
                        >
                          <span className="material-symbols-outlined text-[14px]">add</span>
                          Add to order
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Inline Cart Sidebar (Desktop Only) */}
          <aside className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-28 space-y-4">
              <div className="glass-card rounded-2xl overflow-hidden border border-white/5">
                <div className="p-5 bg-white/[0.02] border-b border-white/5 flex justify-between items-center">
                  <h3 className="font-display font-semibold text-sm text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[20px]">shopping_bag</span>
                    Your Order
                  </h3>
                  <span className="bg-primary-container text-white px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">
                    {cartItems.reduce((acc, i) => acc + i.quantity, 0)} Items
                  </span>
                </div>

                {cartItems.length === 0 ? (
                  <div className="p-8 text-center space-y-3">
                    <span className="material-symbols-outlined text-[36px] text-white/10">shopping_cart</span>
                    <p className="text-xs text-on-surface-variant">Your order is empty.</p>
                  </div>
                ) : (
                  <>
                    <div className="p-5 space-y-4 max-h-[300px] overflow-y-auto custom-scrollbar">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-3 justify-between items-start text-xs border-b border-white/5 pb-3 last:border-0 last:pb-0">
                          <div className="flex-grow">
                            <h5 className="font-semibold text-white leading-normal">{item.name}</h5>
                            {item.customizations && (
                              <p className="text-[9px] text-on-surface-variant mt-0.5">
                                {item.customizations.size} • {item.customizations.spice}
                              </p>
                            )}
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="text-on-surface-variant hover:text-primary transition-colors"
                              >
                                <span className="material-symbols-outlined text-[14px]">remove</span>
                              </button>
                              <span className="font-mono font-bold text-white text-[10px]">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="text-on-surface-variant hover:text-primary transition-colors"
                              >
                                <span className="material-symbols-outlined text-[14px]">add</span>
                              </button>
                            </div>
                          </div>
                          <span className="font-mono text-primary font-bold text-[11px] shrink-0">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="p-5 bg-white/[0.02] space-y-3 border-t border-white/5">
                      <div className="flex justify-between text-on-surface-variant text-[11px]">
                        <span>Subtotal</span>
                        <span className="font-mono text-white">${subtotal.toFixed(2)}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-primary text-[11px]">
                          <span>Discount</span>
                          <span className="font-mono">-${discount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-on-surface-variant text-[11px]">
                        <span>Delivery Fee</span>
                        <span className="font-mono text-white">
                          {isEliteUser ? "$0.00" : `$${restaurant.deliveryFee.toFixed(2)}`}
                        </span>
                      </div>
                      <div className="flex justify-between text-white font-bold text-xs pt-2 border-t border-white/5">
                        <span>Total</span>
                        <span className="font-mono text-primary">${adjustedTotal.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <Link
                        href="/checkout"
                        className="w-full bg-primary-container text-white py-3 rounded-xl font-display font-semibold text-xs flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-95 transition-all text-center uppercase tracking-wider shadow-lg shadow-primary-container/10"
                      >
                        Checkout Now
                        <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </Link>
                    </div>
                  </>
                )}
              </div>

              <div className="glass-card p-4 rounded-xl flex items-center gap-3 border border-white/5">
                <div className="w-8 h-8 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary shrink-0">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                </div>
                <div>
                  <p className="font-body text-[10px] font-bold text-white uppercase tracking-wider">Elite Member Perk</p>
                  <p className="text-[10px] text-on-surface-variant leading-tight mt-0.5">
                    {isEliteUser ? "Free delivery is active." : "Sign in as Elite to waive delivery."}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </main>

      <Footer />

      {/* Product customizer modal popup */}
      <DishDetailsModal
        isOpen={isCustomizerOpen}
        dish={selectedDish}
        onClose={() => setIsCustomizerOpen(false)}
        onAdd={handleCustomizationConfirm}
      />

      {/* ── Restaurant Switch Conflict Modal ───────────────────────────── */}
      <AnimatePresence>
        {pendingRestaurantSwitch && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={cancelRestaurantSwitch}
              className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-card rounded-2xl p-6 w-full max-w-sm z-50 border border-white/10 shadow-2xl"
            >
              <div className="text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-crimson/10 border border-crimson/25 flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-crimson text-[28px]">shopping_bag</span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-white text-base">Start New Order?</h3>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    Your cart has items from another restaurant. Adding from{" "}
                    <span className="text-primary font-semibold">{pendingRestaurantSwitch.newRestaurant.name}</span>{" "}
                    will clear your current cart.
                  </p>
                </div>
                <div className="space-y-2 pt-1">
                  <button
                    onClick={confirmRestaurantSwitch}
                    className="w-full bg-primary-container text-white py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-[0.98] transition-all"
                  >
                    Clear Cart &amp; Switch
                  </button>
                  <button
                    onClick={cancelRestaurantSwitch}
                    className="w-full border border-white/10 text-on-surface-variant py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider hover:bg-white/5 hover:text-white transition-all"
                  >
                    Keep Current Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Mobile Sticky Checkout Bar ─────────────────────────────────── */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-background/80 backdrop-blur-xl border-t border-white/8"
          >
            <Link
              href="/checkout"
              className="flex items-center justify-between w-full bg-primary-container text-white px-5 py-4 rounded-xl font-display font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-[0.99] transition-all crimson-glow"
            >
              <span className="flex items-center gap-2">
                <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">
                  {cartCount}
                </span>
                View Order
              </span>
              <span className="flex items-center gap-1.5">
                ${subtotal.toFixed(2)}
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
