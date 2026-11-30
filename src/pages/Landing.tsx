import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Sparkles, ScanLine, Bell, BarChart3, Zap } from "lucide-react";
import { GradientButton } from "@/components/GradientButton";
import warrifyLogo from "@/assets/warrify-logo.png";

const features = [
  { icon: ScanLine, title: "AI Bill Scanner", desc: "Scan invoices and auto-extract warranty details instantly" },
  { icon: Shield, title: "Digital Product Locker", desc: "Securely store all product info and warranty documents" },
  { icon: Bell, title: "Smart Reminders", desc: "Never miss an expiry with intelligent notifications" },
  { icon: BarChart3, title: "Health Dashboard", desc: "Track asset value and money protected at a glance" },
  { icon: Zap, title: "One-Click Claims", desc: "Auto-generate complaint emails and locate service centers" },
  { icon: Sparkles, title: "AI Assistant", desc: "Ask questions about your warranties in natural language" },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-mesh">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/60 backdrop-blur-xl">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2">
            <img src={warrifyLogo} alt="Warrify" className="h-8 w-8" />
            <span className="text-xl font-display font-bold gradient-text">Warrify</span>
          </Link>
          <div className="flex items-center gap-3">
            <GradientButton variant="ghost" size="sm" asLink="/login">Login</GradientButton>
            <GradientButton variant="outline" size="sm" asLink="/signup">Sign Up</GradientButton>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-4 pt-32 pb-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium glass-card border-border/50">
            <Sparkles className="h-4 w-4 text-primary" />
            AI-Powered Warranty Intelligence
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight max-w-4xl mb-6"
        >
          Turn Product Bills into{" "}
          <span className="gradient-text">Smart Protection Strategies</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
        >
          Scan invoices, track warranties, predict risk, claim effortlessly, and protect your assets intelligently.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex gap-4"
        >
          <GradientButton size="lg" asLink="/login">Login</GradientButton>
          <GradientButton variant="outline" size="lg" asLink="/signup">Sign Up</GradientButton>
        </motion.div>

        {/* Floating logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 animate-float"
        >
          <div className="relative">
            <div className="absolute inset-0 gradient-bg rounded-3xl blur-3xl opacity-20" />
            <img src={warrifyLogo} alt="Warrify" className="relative h-32 w-32 md:h-40 md:w-40" />
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="glass-card p-6 hover:glow-sm transition-all duration-300 group"
            >
              <div className="h-10 w-10 rounded-lg gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <f.icon className="h-5 w-5 text-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          © 2026 Warrify. AI-Powered Warranty Intelligence.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
