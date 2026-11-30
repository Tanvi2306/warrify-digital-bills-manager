import { motion } from "framer-motion";
import {
  Package, ShieldCheck, AlertTriangle, XCircle, IndianRupee, TrendingUp,
} from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useApp, getProductStatus } from "@/context/AppContext";
import { useMemo } from "react";

const tooltipStyle = {
  background: "hsl(222 30% 16%)",
  border: "1px solid hsl(222 30% 24%)",
  borderRadius: "8px",
  color: "#fff",
};

const Dashboard = () => {
  const { user, products } = useApp();

  const counts = useMemo(() => {
    let active = 0, expiring = 0, expired = 0;
    products.forEach(p => {
      const s = getProductStatus(p.expiryDate);
      if (s === "active") active++;
      else if (s === "expiring") expiring++;
      else expired++;
    });
    return { active, expiring, expired };
  }, [products]);

  const stats = [
    { label: "Total Products", value: String(products.length), icon: Package, color: "from-blue-500 to-cyan-400" },
    { label: "Active Warranties", value: String(counts.active), icon: ShieldCheck, color: "from-emerald-500 to-green-400" },
    { label: "Expiring Soon", value: String(counts.expiring), icon: AlertTriangle, color: "from-amber-500 to-yellow-400" },
    { label: "Expired", value: String(counts.expired), icon: XCircle, color: "from-red-500 to-rose-400" },
    { label: "Money Protected", value: "₹4.8L", icon: IndianRupee, color: "from-violet-500 to-purple-400" },
    { label: "Estimated Savings", value: "₹12,000", icon: TrendingUp, color: "from-pink-500 to-rose-400" },
  ];

  const pieData = [
    { name: "Active", value: counts.active, color: "#22c55e" },
    { name: "Expiring", value: counts.expiring, color: "#f59e0b" },
    { name: "Expired", value: counts.expired, color: "#ef4444" },
  ];

  const barData = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach(p => { map[p.category] = (map[p.category] || 0) + 1; });
    return Object.entries(map).map(([category, count]) => ({ category, count }));
  }, [products]);

  const statusColor: Record<string, string> = {
    active: "text-emerald-400 bg-emerald-500/15",
    expiring: "text-amber-400 bg-amber-500/15",
    expired: "text-red-400 bg-red-500/15",
  };

  const displayName = user.name || "User";

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xl font-display font-bold">
          Welcome back, <span className="gradient-text">{displayName}</span>
        </h2>
        <p className="text-sm text-muted-foreground">Your warranty health at a glance</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="glass-card p-4 hover:glow-sm transition-all">
            <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}>
              <s.icon className="h-4 w-4 text-foreground" />
            </div>
            <p className="text-2xl font-display font-bold leading-tight">{s.value}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="glass-card p-6">
          <h3 className="font-display font-semibold mb-4 text-sm">Warranty Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" strokeWidth={0}>
                {pieData.map((entry) => (<Cell key={entry.name} fill={entry.color} />))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-5 mt-2">
            {pieData.map(d => (
              <span key={d.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
                {d.name}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="glass-card p-6">
          <h3 className="font-display font-semibold mb-4 text-sm">Category Distribution</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData}>
              <XAxis dataKey="category" tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff7575" />
                  <stop offset="100%" stopColor="#8c52ff" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="glass-card overflow-hidden">
        <div className="p-5 border-b border-border/30">
          <h3 className="font-display font-semibold text-sm">Recent Products</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/20">
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Product</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Brand</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">Category</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Expiry</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 5).map((p) => {
                const status = getProductStatus(p.expiryDate);
                return (
                  <tr key={p.id} className="border-b border-border/10 hover:bg-muted/20 transition-colors">
                    <td className="px-5 py-3 font-medium">{p.name}</td>
                    <td className="px-5 py-3 text-muted-foreground">{p.brand}</td>
                    <td className="px-5 py-3 text-muted-foreground hidden md:table-cell">{p.category}</td>
                    <td className="px-5 py-3 text-muted-foreground">{p.expiryDate}</td>
                    <td className="px-5 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor[status]}`}>
                        {status === "expiring" ? "Expiring" : status === "active" ? "Active" : "Expired"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
