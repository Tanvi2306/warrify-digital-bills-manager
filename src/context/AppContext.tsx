import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  purchaseDate: string;
  expiryDate: string;
  serial: string;
  amount: string;
  warrantyDuration: string;
}

export interface UserData {
  name: string;
  email: string;
  phone: string;
  dob: string;
  city: string;
}

interface AppState {
  user: UserData;
  products: Product[];
  setUser: (u: Partial<UserData>) => void;
  addProduct: (p: Product) => void;
  removeProduct: (id: number) => void;
  getProduct: (id: number) => Product | undefined;
  getAlerts: () => { product: Product; daysLeft: number; level: "amber" | "red" | "expired" }[];
}

const defaultUser: UserData = { name: "", email: "", phone: "", dob: "", city: "" };

const defaultProducts: Product[] = [
  { id: 1, name: "Samsung Galaxy S24 Ultra", brand: "Samsung", category: "Electronics", purchaseDate: "2024-11-15", expiryDate: "2025-11-15", serial: "SM-S928BZKD", amount: "₹1,29,999", warrantyDuration: "12 months" },
  { id: 2, name: "LG 55\" OLED TV", brand: "LG", category: "Electronics", purchaseDate: "2024-06-10", expiryDate: "2026-06-10", serial: "OLED55C4", amount: "₹1,19,990", warrantyDuration: "24 months" },
  { id: 3, name: "Dyson V15 Detect", brand: "Dyson", category: "Appliances", purchaseDate: "2024-01-20", expiryDate: "2025-03-20", serial: "DYS-V15-001", amount: "₹52,900", warrantyDuration: "14 months" },
  { id: 4, name: "MacBook Pro 16\"", brand: "Apple", category: "Electronics", purchaseDate: "2023-08-12", expiryDate: "2025-08-12", serial: "FVFG2LL/A", amount: "₹2,49,900", warrantyDuration: "24 months" },
  { id: 5, name: "Whirlpool Washing Machine", brand: "Whirlpool", category: "Appliances", purchaseDate: "2022-03-05", expiryDate: "2024-03-05", serial: "WP-WM-2201", amount: "₹32,000", warrantyDuration: "24 months" },
  { id: 6, name: "Sony WH-1000XM5", brand: "Sony", category: "Electronics", purchaseDate: "2024-09-01", expiryDate: "2025-09-01", serial: "SNY-XM5-099", amount: "₹29,990", warrantyDuration: "12 months" },
];

function getDaysLeft(expiryDate: string): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const exp = new Date(expiryDate);
  return Math.ceil((exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function getProductStatus(expiryDate: string): "active" | "expiring" | "expired" {
  const days = getDaysLeft(expiryDate);
  if (days < 0) return "expired";
  if (days <= 30) return "expiring";
  return "active";
}

export { getDaysLeft };

const AppContext = createContext<AppState | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUserState] = useState<UserData>(() => loadFromStorage("warrify_user", defaultUser));
  const [products, setProducts] = useState<Product[]>(() => loadFromStorage("warrify_products", defaultProducts));

  useEffect(() => { localStorage.setItem("warrify_user", JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem("warrify_products", JSON.stringify(products)); }, [products]);

  const setUser = (partial: Partial<UserData>) => setUserState(prev => ({ ...prev, ...partial }));

  const addProduct = (p: Product) => setProducts(prev => [...prev, p]);
  const removeProduct = (id: number) => setProducts(prev => prev.filter(x => x.id !== id));
  const getProduct = (id: number) => products.find(p => p.id === id);

  const getAlerts = () => {
    return products
      .map(p => {
        const daysLeft = getDaysLeft(p.expiryDate);
        const level = daysLeft < 0 ? "expired" as const : daysLeft <= 7 ? "red" as const : daysLeft <= 30 ? "amber" as const : null;
        return level ? { product: p, daysLeft, level } : null;
      })
      .filter(Boolean) as { product: Product; daysLeft: number; level: "amber" | "red" | "expired" }[];
  };

  return (
    <AppContext.Provider value={{ user, products, setUser, addProduct, removeProduct, getProduct, getAlerts }}>
      {children}
    </AppContext.Provider>
  );
};
