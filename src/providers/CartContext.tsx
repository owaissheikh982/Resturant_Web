"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  id: string; // unique for this combination of dish and options
  name: string;
  price: number;
  quantity: number;
  image?: string;
  customizations?: {
    size: string;
    spice: string;
    addons: string[];
  };
}

export interface RestaurantMeta {
  id: string;
  name: string;
  fee: number;
}

interface CartContextType {
  cartItems: CartItem[];
  activeRestaurant: RestaurantMeta | null;
  couponCode: string;
  discount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  isCartReady: boolean;
  /** Non-null when user tries to add from a different restaurant — UI should show a conflict prompt */
  pendingRestaurantSwitch: { newRestaurant: RestaurantMeta; item: Omit<CartItem, "id"> } | null;
  addToCart: (item: Omit<CartItem, "id">, restaurant: RestaurantMeta) => void;
  confirmRestaurantSwitch: () => void;
  cancelRestaurantSwitch: () => void;
  updateQuantity: (id: string, change: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [activeRestaurant, setActiveRestaurant] = useState<RestaurantMeta | null>(null);
  const [couponCode, setCouponCode] = useState<string>("");
  const [discount, setDiscount] = useState<number>(0);
  const [isInitialized, setIsInitialized] = useState(false);
  const [pendingRestaurantSwitch, setPendingRestaurantSwitch] = useState<{
    newRestaurant: RestaurantMeta;
    item: Omit<CartItem, "id">;
  } | null>(null);

  useEffect(() => {
    // Load cart from localStorage on mount
    const savedCart = localStorage.getItem("epicure_cart");
    const savedRestaurant = localStorage.getItem("epicure_cart_restaurant");
    const savedCoupon = localStorage.getItem("epicure_cart_coupon");

    if (savedCart) setCartItems(JSON.parse(savedCart));
    if (savedRestaurant) setActiveRestaurant(JSON.parse(savedRestaurant));
    if (savedCoupon) setCouponCode(savedCoupon);

    setIsInitialized(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (!isInitialized) return;
    localStorage.setItem("epicure_cart", JSON.stringify(cartItems));
  }, [cartItems, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    if (activeRestaurant) {
      localStorage.setItem("epicure_cart_restaurant", JSON.stringify(activeRestaurant));
    } else {
      localStorage.removeItem("epicure_cart_restaurant");
    }
  }, [activeRestaurant, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    localStorage.setItem("epicure_cart_coupon", couponCode);
  }, [couponCode, isInitialized]);

  // Recalculate discount if cartItems change
  useEffect(() => {
    const sub = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    if (couponCode === "EPICURE50") {
      setDiscount(sub * 0.5);
    } else if (couponCode === "WELCOME10") {
      setDiscount(sub * 0.1);
    } else {
      setDiscount(0);
    }
  }, [cartItems, couponCode]);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = activeRestaurant && subtotal > 0 ? activeRestaurant.fee : 0;
  // If user is Elite (we'll waive in UI, but keep context dynamic)
  const total = Math.max(0, subtotal + deliveryFee - discount);

  const _doAddToCart = (item: Omit<CartItem, "id">, restaurant: RestaurantMeta) => {
    if (!activeRestaurant) {
      setActiveRestaurant(restaurant);
    }

    // Generate unique ID based on item name and customizations
    const custId = item.customizations
      ? `${item.name}-${item.customizations.size}-${item.customizations.spice}-${item.customizations.addons.sort().join(",")}`
      : item.name;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.id === custId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += item.quantity;
        return updated;
      }
      return [...prev, { ...item, id: custId }];
    });
  };

  const addToCart = (item: Omit<CartItem, "id">, restaurant: RestaurantMeta) => {
    // If adding from a different restaurant, queue the switch — UI will handle confirmation
    if (activeRestaurant && activeRestaurant.id !== restaurant.id) {
      setPendingRestaurantSwitch({ newRestaurant: restaurant, item });
      return;
    }
    _doAddToCart(item, restaurant);
  };

  const confirmRestaurantSwitch = () => {
    if (!pendingRestaurantSwitch) return;
    const { newRestaurant, item } = pendingRestaurantSwitch;
    setCartItems([]);
    setCouponCode("");
    setActiveRestaurant(newRestaurant);
    setPendingRestaurantSwitch(null);
    _doAddToCart(item, newRestaurant);
  };

  const cancelRestaurantSwitch = () => {
    setPendingRestaurantSwitch(null);
  };

  const updateQuantity = (id: string, change: number) => {
    setCartItems((prev) => {
      const updated = prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + change;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);

      // If cart becomes empty, reset restaurant
      if (updated.length === 0) {
        setActiveRestaurant(null);
        setCouponCode("");
      }
      return updated;
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      if (updated.length === 0) {
        setActiveRestaurant(null);
        setCouponCode("");
      }
      return updated;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setActiveRestaurant(null);
    setCouponCode("");
  };

  const applyCoupon = (code: string): boolean => {
    const formattedCode = code.trim().toUpperCase();
    if (formattedCode === "EPICURE50" || formattedCode === "WELCOME10") {
      setCouponCode(formattedCode);
      return true;
    }
    return false;
  };

  const removeCoupon = () => {
    setCouponCode("");
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        activeRestaurant,
        couponCode,
        discount,
        subtotal,
        deliveryFee,
        total,
        isCartReady: isInitialized,
        pendingRestaurantSwitch,
        addToCart,
        confirmRestaurantSwitch,
        cancelRestaurantSwitch,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
