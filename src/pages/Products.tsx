import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Search, Package, ShieldCheck, AlertTriangle, XCircle, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useApp, getProductStatus, getDaysLeft } from "@/context/AppContext";

const statusConfig: Record<string, { label: string; icon: any; className: string }> = {
  active: { label: "Active", icon: ShieldCheck, className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
  expiring: { label: "Expiring Soon", icon: AlertTriangle, className: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
  expired: { label: "Expired", icon: XCircle, className: "bg-red-500/15 text-red-400 border-red-500/30" },
};

const Products = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const { products } = useApp();

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    const status = getProductStatus(p.expiryDate);
    const matchFilter = filter === "all" || status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-display font-bold">Digital Product Locker</h2>
          <p className="text-sm text-muted-foreground">Your warranty vault</p>
        </div>
        <Link to="/scanner" className="gradient-bg text-foreground px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity">
          <Plus className="h-4 w-4" /> Add Product
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10 bg-muted/50 border-border" />
        </div>
        <div className="flex gap-2">
          {["all", "active", "expiring", "expired"].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors capitalize ${filter === f ? "gradient-bg text-foreground" : "bg-muted/50 text-muted-foreground hover:text-foreground"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((p, i) => {
          const status = getProductStatus(p.expiryDate);
          const s = statusConfig[status];
          return (
            <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link to={`/product/${p.id}`} className="glass-card p-4 flex items-center gap-4 hover:glow-sm transition-all group block">
                <div className="h-10 w-10 rounded-lg gradient-bg flex items-center justify-center shrink-0">
                  <Package className="h-5 w-5 text-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm truncate">{p.name}</h4>
                  <p className="text-xs text-muted-foreground">{p.brand} · {p.category} · SN: {p.serial}</p>
                </div>
                <div className="hidden sm:flex flex-col items-end gap-1">
                  <p className="text-xs text-muted-foreground">Expires {p.expiryDate}</p>
                  <Badge variant="outline" className={`text-xs ${s.className}`}>
                    <s.icon className="h-3 w-3 mr-1" /> {s.label}
                  </Badge>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
