"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  name: string;
  email: string;
  phone: string;
  tier: "Elite" | "Gold" | "Silver" | "Bronze";
  points: number;
}

export interface Address {
  id: string;
  label: string;
  line1: string;
  line2: string;
  active: boolean;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  date: string;
  restaurantName: string;
  items: OrderItem[];
  total: number;
  status: "placed" | "kitchen" | "delivering" | "arrived" | "completed";
  timestamp: number;
}

interface AuthContextType {
  user: User | null;
  addresses: Address[];
  orders: Order[];
  login: (email: string) => Promise<boolean>;
  signup: (name: string, email: string, phone: string) => Promise<boolean>;
  logout: () => void;
  addAddress: (label: string, line1: string, line2: string) => void;
  selectAddress: (id: string) => void;
  updateProfile: (name: string, email: string, phone: string) => void;
  addPoints: (points: number) => void;
  createOrder: (restaurantName: string, items: OrderItem[], total: number) => Order;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: "addr-1",
    label: "HOME",
    line1: "4522 Obsidian Way",
    line2: "Penthouse 4B, Gotham City",
    active: true,
  },
  {
    id: "addr-2",
    label: "OFFICE",
    line1: "8800 Culinary Avenue",
    line2: "Floor 12, Tech District",
    active: false,
  },
];

const DEFAULT_USER: User = {
  name: "Bruce Wayne",
  email: "bruce@waynecorp.com",
  phone: "+1 (555) 019-3946",
  tier: "Elite",
  points: 1250,
};

const DEFAULT_ORDERS: Order[] = [
  {
    id: "EP-8932",
    date: "June 18, 2026",
    restaurantName: "L'Artiste Culinaire",
    items: [
      { name: "Truffle Wagyu Tartare", quantity: 1, price: 38 },
      { name: "Saffron Hokkaido Scallops", quantity: 2, price: 42 },
    ],
    total: 126.5,
    status: "completed",
    timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000,
  },
  {
    id: "EP-4421",
    date: "June 22, 2026",
    restaurantName: "Orizaba Sushi Lounge",
    items: [
      { name: "Signature Nigiri Platter", quantity: 1, price: 65 },
      { name: "Obsidian Matcha Float", quantity: 1, price: 14 },
    ],
    total: 83.5,
    status: "completed",
    timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Load state from localStorage on mount
    const savedUser = localStorage.getItem("epicure_user");
    const savedAddresses = localStorage.getItem("epicure_addresses");
    const savedOrders = localStorage.getItem("epicure_orders");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    // Note: No default user auto-login — user starts logged out until they sign in

    if (savedAddresses) {
      setAddresses(JSON.parse(savedAddresses));
    } else {
      setAddresses(DEFAULT_ADDRESSES);
      localStorage.setItem("epicure_addresses", JSON.stringify(DEFAULT_ADDRESSES));
    }

    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders(DEFAULT_ORDERS);
      localStorage.setItem("epicure_orders", JSON.stringify(DEFAULT_ORDERS));
    }

    setIsInitialized(true);
  }, []);

  // Save to localStorage whenever states change
  useEffect(() => {
    if (!isInitialized) return;
    if (user) {
      localStorage.setItem("epicure_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("epicure_user");
    }
  }, [user, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    localStorage.setItem("epicure_addresses", JSON.stringify(addresses));
  }, [addresses, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    localStorage.setItem("epicure_orders", JSON.stringify(orders));
  }, [orders, isInitialized]);

  const login = async (email: string): Promise<boolean> => {
    // Simulated login API
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser: User = {
          name: email.split("@")[0].replace(".", " "),
          email: email,
          phone: "+1 (555) 000-0000",
          tier: "Bronze",
          points: 100,
        };
        setUser(newUser);
        resolve(true);
      }, 800);
    });
  };

  const signup = async (name: string, email: string, phone: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser: User = {
          name,
          email,
          phone,
          tier: "Bronze",
          points: 100,
        };
        setUser(newUser);
        resolve(true);
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("epicure_user");
  };

  const addAddress = (label: string, line1: string, line2: string) => {
    const newAddress: Address = {
      id: `addr-${Date.now()}`,
      label: label.toUpperCase(),
      line1,
      line2,
      active: addresses.length === 0, // Make it active if it is the first address
    };
    setAddresses((prev) => {
      const updated = prev.map((a) => (newAddress.active ? { ...a, active: false } : a));
      return [...updated, newAddress];
    });
  };

  const selectAddress = (id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({
        ...a,
        active: a.id === id,
      }))
    );
  };

  const updateProfile = (name: string, email: string, phone: string) => {
    setUser((prev) => {
      if (!prev) return null;
      return { ...prev, name, email, phone };
    });
  };

  const addPoints = (points: number) => {
    setUser((prev) => {
      if (!prev) return null;
      const newPoints = prev.points + points;
      let newTier = prev.tier;
      if (newPoints >= 1000) newTier = "Elite";
      else if (newPoints >= 500) newTier = "Gold";
      else if (newPoints >= 200) newTier = "Silver";
      
      return { ...prev, points: newPoints, tier: newTier };
    });
  };

  const createOrder = (restaurantName: string, items: OrderItem[], total: number): Order => {
    const formattedDate = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    const newOrder: Order = {
      id: `EP-${Math.floor(1000 + Math.random() * 9000)}`,
      date: formattedDate,
      restaurantName,
      items,
      total,
      status: "placed",
      timestamp: Date.now(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    // Reward points for order: 10 points per $10 spent
    addPoints(Math.floor(total / 10) * 10);

    return newOrder;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        addresses,
        orders,
        login,
        signup,
        logout,
        addAddress,
        selectAddress,
        updateProfile,
        addPoints,
        createOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
