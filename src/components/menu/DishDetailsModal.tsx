"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface Customizations {
  size: string;
  spice: string;
  addons: string[];
}

export interface Dish {
  name: string;
  price: number;
  description: string;
  image?: string;
  sizes?: { name: string; extraPrice: number }[];
  spices?: string[];
  addons?: { name: string; price: number }[];
}

interface DishDetailsModalProps {
  isOpen: boolean;
  dish: Dish | null;
  onClose: () => void;
  onAdd: (customization: Customizations, quantity: number, finalPrice: number) => void;
}

export const DishDetailsModal: React.FC<DishDetailsModalProps> = ({ isOpen, dish, onClose, onAdd }) => {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedSpice, setSelectedSpice] = useState("");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  // Initialize options once dish is loaded
  React.useEffect(() => {
    if (dish) {
      setSelectedSize(dish.sizes?.[0]?.name || "Standard");
      setSelectedSpice(dish.spices?.[0] || "Medium");
      setSelectedAddons([]);
      setQuantity(1);
    }
  }, [dish]);

  if (!dish) return null;

  const currentSizeObj = dish.sizes?.find((s) => s.name === selectedSize);
  const sizeExtra = currentSizeObj?.extraPrice || 0;

  const addonsPrice = selectedAddons.reduce((sum, name) => {
    const addonObj = dish.addons?.find((a) => a.name === name);
    return sum + (addonObj?.price || 0);
  }, 0);

  const unitPrice = dish.price + sizeExtra + addonsPrice;
  const finalPrice = unitPrice * quantity;

  const handleToggleAddon = (name: string) => {
    setSelectedAddons((prev) =>
      prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name]
    );
  };

  const handleAdd = () => {
    onAdd(
      {
        size: selectedSize,
        spice: selectedSpice,
        addons: selectedAddons,
      },
      quantity,
      unitPrice
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] border border-white/10"
            >
              {/* Left Column: Image/Visual (Hidden on small screens) */}
              {dish.image && (
                <div className="w-full md:w-1/2 h-48 md:h-auto relative bg-surface-container-low shrink-0">
                  <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-obsidian via-obsidian/40 to-transparent" />
                </div>
              )}

              {/* Right Column: Customizer Details */}
              <div className="flex-grow p-6 flex flex-col justify-between overflow-y-auto custom-scrollbar">
                {/* Close Button */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white leading-tight">{dish.name}</h3>
                    <p className="font-mono text-primary text-sm font-bold mt-1">${dish.price.toFixed(2)}</p>
                  </div>
                  <button onClick={onClose} className="text-on-surface-variant hover:text-white transition-colors">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-6">{dish.description}</p>

                {/* Customizations Form */}
                <div className="space-y-6 flex-grow">
                  {/* Sizes (Radio) */}
                  {dish.sizes && dish.sizes.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-body text-xs font-bold text-white uppercase tracking-wider">Select Size</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {dish.sizes.map((s) => (
                          <div
                            key={s.name}
                            onClick={() => setSelectedSize(s.name)}
                            className={`p-3 rounded-lg border text-center cursor-pointer transition-all ${
                              selectedSize === s.name
                                ? "bg-primary-container/20 border-primary-container text-white"
                                : "border-white/5 bg-white/5 text-on-surface-variant hover:border-white/10"
                            }`}
                          >
                            <span className="text-xs font-bold block">{s.name}</span>
                            <span className="text-[10px] opacity-75">
                              {s.extraPrice > 0 ? `+$${s.extraPrice.toFixed(2)}` : "Standard"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Spice Levels (Buttons) */}
                  {dish.spices && dish.spices.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-body text-xs font-bold text-white uppercase tracking-wider">
                        Spice Intensity
                      </h4>
                      <div className="flex gap-2">
                        {dish.spices.map((lvl) => (
                          <button
                            key={lvl}
                            onClick={() => setSelectedSpice(lvl)}
                            className={`flex-grow py-2 rounded-lg border text-xs font-semibold uppercase tracking-wider transition-all ${
                              selectedSpice === lvl
                                ? "bg-primary-container/20 border-primary-container text-white"
                                : "border-white/5 bg-white/5 text-on-surface-variant hover:border-white/10"
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add-ons (Checkbox) */}
                  {dish.addons && dish.addons.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-body text-xs font-bold text-white uppercase tracking-wider">
                        Premium Add-ons
                      </h4>
                      <div className="space-y-2">
                        {dish.addons.map((add) => {
                          const isSelected = selectedAddons.includes(add.name);
                          return (
                            <div
                              key={add.name}
                              onClick={() => handleToggleAddon(add.name)}
                              className={`p-3 rounded-lg border flex justify-between items-center cursor-pointer transition-all ${
                                isSelected
                                  ? "bg-primary-container/10 border-primary-container text-white"
                                  : "border-white/5 bg-white/5 text-on-surface-variant hover:border-white/10"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className={`material-symbols-outlined text-[18px] ${
                                  isSelected ? "text-primary" : "text-white/20"
                                }`}>
                                  {isSelected ? "check_box" : "check_box_outline_blank"}
                                </span>
                                <span className="text-xs font-semibold">{add.name}</span>
                              </div>
                              <span className="font-mono text-xs text-primary font-bold">
                                +${add.price.toFixed(2)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Quantity & Add to Cart Action */}
                <div className="border-t border-white/10 pt-6 mt-6 shrink-0 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-body text-xs font-semibold text-on-surface-variant">Quantity</span>
                    <div className="flex items-center gap-3 border border-white/10 rounded-xl px-3 py-1 bg-obsidian">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="text-on-surface-variant hover:text-primary transition-colors leading-none"
                      >
                        <span className="material-symbols-outlined text-[18px] align-middle">remove</span>
                      </button>
                      <span className="font-mono text-sm font-bold text-white align-middle px-2">{quantity}</span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="text-on-surface-variant hover:text-primary transition-colors leading-none"
                      >
                        <span className="material-symbols-outlined text-[18px] align-middle">add</span>
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={handleAdd}
                    className="w-full bg-crimson crimson-glow text-white py-3.5 rounded-xl font-display font-bold text-sm hover:brightness-110 active:scale-[0.98] transition-all flex justify-between items-center px-6 uppercase tracking-wider"
                  >
                    <span>Add to Order</span>
                    <span className="font-mono">${finalPrice.toFixed(2)}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
