import { motion } from "framer-motion";
import { Bell, Check, AlertTriangle, Clock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Link } from "react-router-dom";

const Alerts = () => {
  const { getAlerts } = useApp();
  const alerts = getAlerts();

  const typeStyles: Record<string, { icon: any; dot: string }> = {
    red: { icon: AlertTriangle, dot: "bg-red-400" },
    amber: { icon: Clock, dot: "bg-amber-400" },
    expired: { icon: AlertTriangle, dot: "bg-red-400" },
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-display font-bold flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" /> Smart Alerts
        </h2>
        <p className="text-sm text-muted-foreground">Dynamic warranty reminders</p>
      </div>
      {alerts.length === 0 ? (
        <div className="glass-card p-8 text-center">
          <Check className="h-8 w-8 text-emerald-400 mx-auto mb-3" />
          <p className="text-muted-foreground">All warranties are healthy! No alerts.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((a, i) => {
            const s = typeStyles[a.level];
            return (
              <motion.div key={a.product.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link to={`/product/${a.product.id}`} className="glass-card p-4 flex items-start gap-3 hover:glow-sm transition-all block">
                  <div className={`h-2 w-2 rounded-full mt-2 ${s.dot}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{a.product.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {a.daysLeft < 0 ? `Expired ${Math.abs(a.daysLeft)} days ago` : `${a.daysLeft} days remaining`}
                    </p>
                  </div>
                  <s.icon className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Alerts;
