import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, Recycle, Wind } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const ecoStats = [
  { icon: Wind, label: "CO₂ Saved", value: "95 kg", desc: "By repairing instead of replacing" },
  { icon: Recycle, label: "E-Waste Reduced", value: "3.2 kg", desc: "Products repaired under warranty" },
  { icon: Leaf, label: "Green Score", value: "A+", desc: "Top 5% of Warrify users" },
];

const monthlyData = [
  { month: "Sep", co2: 12, ewaste: 0.4 },
  { month: "Oct", co2: 18, ewaste: 0.5 },
  { month: "Nov", co2: 14, ewaste: 0.3 },
  { month: "Dec", co2: 22, ewaste: 0.8 },
  { month: "Jan", co2: 16, ewaste: 0.6 },
  { month: "Feb", co2: 13, ewaste: 0.6 },
];

const tooltipStyle = {
  background: "hsl(222 30% 16%)",
  border: "1px solid hsl(222 30% 24%)",
  borderRadius: "8px",
  color: "#fff",
};

const Eco = () => {
  const [view, setView] = useState<"co2" | "ewaste">("co2");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-display font-bold flex items-center gap-2">
          <Leaf className="h-5 w-5" style={{ color: "#22c55e" }} /> <span className="gradient-text">Eco Impact Tracker</span>
        </h2>
        <p className="text-sm text-muted-foreground">Your environmental contribution through smart warranty management</p>
      </div>

      {/* Monthly Trend Chart - Hero position */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-sm">Monthly Sustainability Trend</h3>
          <div className="flex gap-2">
            <button onClick={() => setView("co2")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${view === "co2" ? "text-foreground" : "bg-muted/50 text-muted-foreground hover:text-foreground"}`}
              style={view === "co2" ? { background: "linear-gradient(135deg, #22c55e, #10b981)" } : {}}>
              CO₂ Saved
            </button>
            <button onClick={() => setView("ewaste")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${view === "ewaste" ? "text-foreground" : "bg-muted/50 text-muted-foreground hover:text-foreground"}`}
              style={view === "ewaste" ? { background: "linear-gradient(135deg, #22c55e, #10b981)" } : {}}>
              E-Waste
            </button>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={monthlyData}>
            <defs>
              <linearGradient id="ecoGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 22%)" />
            <XAxis dataKey="month" tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} tickLine={false} unit={view === "co2" ? " kg" : " kg"} />
            <Tooltip contentStyle={tooltipStyle} formatter={(val: number) => [`${val} kg`, view === "co2" ? "CO₂ Saved" : "E-Waste Reduced"]} />
            <Area type="monotone" dataKey={view} stroke="#22c55e" fill="url(#ecoGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Impact cards in a row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ecoStats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }}
            className="glass-card p-6 flex items-center gap-4" style={{ boxShadow: "0 0 20px hsl(142 71% 45% / 0.08)" }}>
            <div className="h-12 w-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #22c55e, #10b981)" }}>
              <s.icon className="h-6 w-6 text-foreground" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold">{s.value}</p>
              <p className="text-sm font-medium">{s.label}</p>
              <p className="text-xs text-muted-foreground">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="glass-card p-6 text-center" style={{ boxShadow: "0 0 30px hsl(142 71% 45% / 0.06)" }}>
        <p className="text-sm text-muted-foreground">🌱 By repairing instead of replacing, you saved <span className="font-semibold text-foreground">95kg CO₂</span> — equivalent to planting <span className="font-semibold text-foreground">4 trees</span>!</p>
      </motion.div>
    </div>
  );
};

export default Eco;
