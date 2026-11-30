import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, ScanLine, Check, FileText, Package, Calendar, Clock } from "lucide-react";
import { GradientButton } from "@/components/GradientButton";
import { useApp } from "@/context/AppContext";
import { useNavigate } from "react-router-dom";

const Scanner = () => {
  const [step, setStep] = useState<"upload" | "scanning" | "result">("upload");
  const { addProduct, products } = useApp();
  const navigate = useNavigate();

  const [extracted] = useState({
    product: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    category: "Electronics",
    purchaseDate: "2024-11-15",
    warrantyDuration: "12 months",
    expiryDate: "2025-11-15",
    serialNumber: "SM-S928BZKD",
    amount: "₹1,29,999",
  });

  const handleUpload = () => {
    setStep("scanning");
    setTimeout(() => setStep("result"), 2000);
  };

  const handleSave = () => {
    const newId = Math.max(0, ...products.map(p => p.id)) + 1;
    addProduct({
      id: newId,
      name: extracted.product,
      brand: extracted.brand,
      category: extracted.category,
      purchaseDate: extracted.purchaseDate,
      expiryDate: extracted.expiryDate,
      serial: extracted.serialNumber,
      amount: extracted.amount,
      warrantyDuration: extracted.warrantyDuration,
    });
    navigate("/products");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xl font-display font-bold mb-1">
          <span className="gradient-text">AI Bill Scanner</span>
        </h2>
        <p className="text-sm text-muted-foreground">Upload an invoice and let AI extract warranty details</p>
      </motion.div>

      {step === "upload" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="glass-card p-8 flex flex-col items-center cursor-pointer hover:glow-sm transition-all"
          onClick={handleUpload}>
          <div className="h-20 w-20 rounded-2xl gradient-bg flex items-center justify-center mb-4 opacity-80">
            <Upload className="h-10 w-10 text-foreground" />
          </div>
          <p className="font-semibold mb-1">Drag & drop your invoice here</p>
          <p className="text-sm text-muted-foreground mb-4">or click to browse (PDF, JPG, PNG)</p>
          <GradientButton size="sm">Choose File</GradientButton>
        </motion.div>
      )}

      {step === "scanning" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-12 flex flex-col items-center">
          <ScanLine className="h-16 w-16 text-primary animate-pulse mb-4" />
          <p className="font-display font-semibold text-lg">Scanning Invoice...</p>
          <p className="text-sm text-muted-foreground mt-1">AI is extracting warranty details</p>
        </motion.div>
      )}

      {step === "result" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Check className="h-5 w-5 text-emerald-400" />
              <span className="font-semibold text-emerald-400">Extraction Complete</span>
            </div>
            <div className="space-y-3">
              {[
                { icon: Package, label: "Product", value: extracted.product },
                { icon: FileText, label: "Brand", value: extracted.brand },
                { icon: Calendar, label: "Purchase Date", value: extracted.purchaseDate },
                { icon: Clock, label: "Warranty", value: extracted.warrantyDuration },
                { icon: Calendar, label: "Expiry Date", value: extracted.expiryDate },
                { icon: FileText, label: "Serial No.", value: extracted.serialNumber },
                { icon: FileText, label: "Amount", value: extracted.amount },
              ].map(row => (
                <div key={row.label} className="flex items-center gap-3 py-2 border-b border-border/30 last:border-0">
                  <row.icon className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="text-sm text-muted-foreground w-28">{row.label}</span>
                  <span className="text-sm font-medium">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <GradientButton className="flex-1" onClick={handleSave}>Save to Locker</GradientButton>
            <GradientButton variant="outline" onClick={() => setStep("upload")}>Scan Another</GradientButton>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Scanner;
