import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Package, Calendar, Hash, FileText, ShieldCheck, AlertTriangle, XCircle, ArrowLeft, Mail, MapPin } from "lucide-react";
import { useApp, getProductStatus, getDaysLeft } from "@/context/AppContext";
import { GradientButton } from "@/components/GradientButton";
import { Badge } from "@/components/ui/badge";

const statusConfig: Record<string, { label: string; icon: any; className: string }> = {
  active: { label: "Active", icon: ShieldCheck, className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
  expiring: { label: "Expiring Soon", icon: AlertTriangle, className: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
  expired: { label: "Expired", icon: XCircle, className: "bg-red-500/15 text-red-400 border-red-500/30" },
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProduct } = useApp();
  const product = getProduct(Number(id));

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Package className="h-12 w-12 text-muted-foreground mb-4" />
        <p className="text-muted-foreground">Product not found</p>
        <Link to="/products" className="gradient-text text-sm mt-2">← Back to Products</Link>
      </div>
    );
  }

  const status = getProductStatus(product.expiryDate);
  const s = statusConfig[status];
  const daysLeft = getDaysLeft(product.expiryDate);

  return (
    <div className="max-w-3xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => navigate(-1)} className="text-sm text-muted-foreground hover:text-foreground mb-4 flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-xl gradient-bg flex items-center justify-center">
            <Package className="h-7 w-7 text-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-display font-bold">{product.name}</h2>
            <p className="text-sm text-muted-foreground">{product.brand} · {product.category}</p>
          </div>
          <Badge variant="outline" className={`ml-auto ${s.className}`}>
            <s.icon className="h-3 w-3 mr-1" /> {s.label}
          </Badge>
        </div>
      </motion.div>

      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-sm mb-4">Product Details</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {[
            { icon: Hash, label: "Serial Number", value: product.serial },
            { icon: FileText, label: "Amount", value: product.amount },
            { icon: Calendar, label: "Purchase Date", value: product.purchaseDate },
            { icon: Calendar, label: "Expiry Date", value: product.expiryDate },
            { icon: ShieldCheck, label: "Warranty", value: product.warrantyDuration },
            { icon: ShieldCheck, label: "Days Remaining", value: daysLeft > 0 ? `${daysLeft} days` : "Expired" },
          ].map(r => (
            <div key={r.label} className="flex items-center gap-2">
              <r.icon className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{r.label}:</span>
              <span className="font-medium">{r.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <GradientButton onClick={() => navigate(`/claim?product=${product.id}`)} className="flex-1">
          <Mail className="h-4 w-4 mr-2" /> File Warranty Claim
        </GradientButton>
        <GradientButton variant="outline" onClick={() => navigate("/service-centers")}>
          <MapPin className="h-4 w-4 mr-2" /> Service Centers
        </GradientButton>
      </div>
    </div>
  );
};

export default ProductDetail;
