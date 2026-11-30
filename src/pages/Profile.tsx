import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Calendar, Shield, Edit } from "lucide-react";
import { GradientButton } from "@/components/GradientButton";
import { useApp } from "@/context/AppContext";

const Profile = () => {
  const { user, products } = useApp();

  const rows = [
    { icon: Mail, label: "Email", value: user.email || "Not provided" },
    { icon: Phone, label: "Phone", value: user.phone || "Not provided" },
    { icon: Calendar, label: "Date of Birth", value: user.dob || "Not provided" },
    { icon: MapPin, label: "City", value: user.city || "Not provided" },
    { icon: Shield, label: "Products Protected", value: String(products.length) },
  ];

  return (
    <div className="max-w-lg space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card-solid p-8 glow-sm">
        <div className="flex flex-col items-center mb-6">
          <div className="h-20 w-20 rounded-full gradient-bg flex items-center justify-center mb-3">
            <User className="h-10 w-10 text-foreground" />
          </div>
          <h2 className="text-xl font-display font-bold">{user.name || "User"}</h2>
          <p className="text-sm text-muted-foreground">Warrify Member</p>
        </div>

        <div className="space-y-4">
          {rows.map(r => (
            <div key={r.label} className="flex items-center gap-3 py-2 border-b border-border/30 last:border-0">
              <r.icon className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground w-28">{r.label}</span>
              <span className="text-sm font-medium flex-1">{r.value}</span>
            </div>
          ))}
        </div>

        <GradientButton className="w-full mt-6"><Edit className="h-4 w-4 mr-2" /> Edit Profile</GradientButton>
      </motion.div>
    </div>
  );
};

export default Profile;
