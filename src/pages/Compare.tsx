import { motion } from "framer-motion";
import { Scale, Star, Check } from "lucide-react";
import { GradientButton } from "@/components/GradientButton";

const plans = [
  { provider: "Samsung Care+", coverage: "Accidental + Screen", cost: "₹4,999/yr", duration: "1 Year", rating: 4.5, best: false },
  { provider: "Acko Warranty", coverage: "Complete Protection", cost: "₹3,499/yr", duration: "1 Year", rating: 4.2, best: true },
  { provider: "OneAssist", coverage: "Extended + Theft", cost: "₹5,999/yr", duration: "2 Years", rating: 4.0, best: false },
  { provider: "WarrantyBazaar", coverage: "Basic Extended", cost: "₹1,999/yr", duration: "1 Year", rating: 3.8, best: false },
];

const Compare = () => (
  <div className="max-w-3xl space-y-6">
    <div>
      <h2 className="text-xl font-display font-bold flex items-center gap-2">
        <Scale className="h-5 w-5 text-primary" /> <span className="gradient-text">Extended Warranty Comparison</span>
      </h2>
      <p className="text-sm text-muted-foreground">Compare plans for Samsung Galaxy S24 Ultra</p>
    </div>

    <div className="space-y-4">
      {plans.map((p, i) => (
        <motion.div key={p.provider} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
          className={`glass-card p-5 relative ${p.best ? "glow-primary" : ""}`}>
          {p.best && (
            <span className="absolute -top-2 right-4 gradient-bg text-foreground text-xs font-semibold px-3 py-0.5 rounded-full flex items-center gap-1">
              <Check className="h-3 w-3" /> Best Value
            </span>
          )}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <h3 className="font-semibold">{p.provider}</h3>
              <p className="text-sm text-muted-foreground">{p.coverage}</p>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div>
                <p className="text-muted-foreground text-xs">Cost</p>
                <p className="font-semibold gradient-text">{p.cost}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs">Duration</p>
                <p className="font-medium">{p.duration}</p>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                <span className="font-medium">{p.rating}</span>
              </div>
            </div>
            <GradientButton size="sm" variant={p.best ? "gradient" : "outline"}>Choose</GradientButton>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default Compare;
