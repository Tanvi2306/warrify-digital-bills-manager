import { motion } from "framer-motion";
import { MapPin, Phone, ExternalLink, Navigation } from "lucide-react";

const centers = [
  { name: "Samsung Authorized Service - Andheri", address: "Shop 12, Link Road, Andheri West, Mumbai 400053", phone: "+91 22 6789 0123", distance: "2.3 km", mapLink: "#" },
  { name: "Samsung Smart Café - Bandra", address: "Turner Road, Bandra West, Mumbai 400050", phone: "+91 22 6543 2100", distance: "4.1 km", mapLink: "#" },
  { name: "Samsung Service Center - Dadar", address: "Prabhadevi, Dadar West, Mumbai 400028", phone: "+91 22 2431 5678", distance: "6.8 km", mapLink: "#" },
];

const ServiceCenters = () => (
  <div className="max-w-2xl space-y-6">
    <div>
      <h2 className="text-xl font-display font-bold flex items-center gap-2">
        <MapPin className="h-5 w-5 text-primary" /> <span className="gradient-text">Authorized Service Centers</span>
      </h2>
      <p className="text-sm text-muted-foreground">Nearby Samsung service locations</p>
    </div>

    <div className="glass-card p-1 overflow-hidden">
      <div className="w-full h-48 rounded-lg bg-muted/30 flex items-center justify-center">
        <div className="text-center">
          <Navigation className="h-8 w-8 text-primary mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Interactive map preview</p>
        </div>
      </div>
    </div>

    <div className="space-y-3">
      {centers.map((c, i) => (
        <motion.div key={c.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
          className="glass-card p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold text-sm">{c.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{c.address}</p>
              <div className="flex items-center gap-4 mt-2">
                <a href={`tel:${c.phone}`} className="text-xs text-primary flex items-center gap-1"><Phone className="h-3 w-3" />{c.phone}</a>
                <a href={c.mapLink} className="text-xs text-primary flex items-center gap-1"><ExternalLink className="h-3 w-3" />Get Directions</a>
              </div>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{c.distance}</span>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default ServiceCenters;
