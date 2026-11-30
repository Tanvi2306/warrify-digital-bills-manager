import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Download, Phone, MapPin, ExternalLink, ShieldCheck, Package, Calendar, Hash, AlertTriangle, XCircle } from "lucide-react";
import { GradientButton } from "@/components/GradientButton";
import { useApp, getProductStatus } from "@/context/AppContext";

const serviceCenters = [
  { name: "Samsung Service - Andheri", address: "Andheri West, Mumbai", phone: "+91 22 6789 0123", mapLink: "#" },
  { name: "Samsung Authorized - Bandra", address: "Bandra East, Mumbai", phone: "+91 22 6543 2100", mapLink: "#" },
];

const statusBadge: Record<string, { label: string; icon: any; cls: string }> = {
  active: { label: "Active", icon: ShieldCheck, cls: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" },
  expiring: { label: "Expiring", icon: AlertTriangle, cls: "bg-amber-500/15 text-amber-400 border border-amber-500/30" },
  expired: { label: "Expired", icon: XCircle, cls: "bg-red-500/15 text-red-400 border border-red-500/30" },
};

const Claim = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { products, user } = useApp();

  const productId = Number(params.get("product")) || products[0]?.id;
  const product = products.find(p => p.id === productId) || products[0];

  if (!product) return <p className="text-muted-foreground">No products found.</p>;

  const status = getProductStatus(product.expiryDate);
  const sb = statusBadge[status];

  const emailDraft = `Subject: Warranty Claim for ${product.name} (SN: ${product.serial})

Dear ${product.brand} Support,

I am writing to initiate a warranty claim for my ${product.name} (Serial: ${product.serial}), purchased on ${product.purchaseDate}.

The warranty is valid until ${product.expiryDate}. I am experiencing [describe issue here].

Please advise on the next steps for repair/replacement under warranty.

Thank you,
${user.name || "[Your Name]"}`;

  return (
    <div className="max-w-3xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xl font-display font-bold mb-1">
          <span className="gradient-text">Claim Assistant</span>
        </h2>
        {products.length > 1 && (
          <div className="flex gap-2 mt-3 flex-wrap">
            {products.map(p => (
              <button key={p.id} onClick={() => navigate(`/claim?product=${p.id}`)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${p.id === product.id ? "gradient-bg text-foreground" : "bg-muted/50 text-muted-foreground hover:text-foreground"}`}>
                {p.name}
              </button>
            ))}
          </div>
        )}
      </motion.div>

      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-lg gradient-bg flex items-center justify-center">
            <Package className="h-5 w-5 text-foreground" />
          </div>
          <div>
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-xs text-muted-foreground">{product.brand} · {product.amount}</p>
          </div>
          <span className={`ml-auto px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${sb.cls}`}>
            <sb.icon className="h-3 w-3" /> {sb.label}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {[
            { icon: Hash, label: "Serial", value: product.serial },
            { icon: Calendar, label: "Purchased", value: product.purchaseDate },
            { icon: Calendar, label: "Expires", value: product.expiryDate },
            { icon: ShieldCheck, label: "Status", value: status === "expired" ? "Expired" : "Under Warranty" },
          ].map(r => (
            <div key={r.label} className="flex items-center gap-2 text-muted-foreground">
              <r.icon className="h-3.5 w-3.5" /><span className="text-xs">{r.label}:</span>
              <span className="text-foreground text-xs font-medium">{r.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> Auto-Generated Claim Email</h3>
        <pre className="text-xs text-muted-foreground whitespace-pre-wrap bg-muted/30 rounded-lg p-4 mb-4 leading-relaxed">{emailDraft}</pre>
        <div className="flex gap-3">
          <GradientButton size="sm"><Mail className="h-4 w-4 mr-2" /> Send Email</GradientButton>
          <GradientButton variant="outline" size="sm"><Download className="h-4 w-4 mr-2" /> Download Draft</GradientButton>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-display font-semibold mb-4 flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Nearby Service Centers</h3>
        <div className="space-y-3">
          {serviceCenters.map(sc => (
            <div key={sc.name} className="flex items-start gap-3 p-3 rounded-lg bg-muted/20">
              <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium">{sc.name}</p>
                <p className="text-xs text-muted-foreground">{sc.address}</p>
                <div className="flex items-center gap-3 mt-1">
                  <a href={`tel:${sc.phone}`} className="text-xs text-primary flex items-center gap-1"><Phone className="h-3 w-3" />{sc.phone}</a>
                  <a href={sc.mapLink} className="text-xs text-primary flex items-center gap-1"><ExternalLink className="h-3 w-3" />Directions</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Claim;
