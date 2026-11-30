import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, Lock } from "lucide-react";
import { GradientButton } from "@/components/GradientButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/context/AppContext";
import warrifyLogo from "@/assets/warrify-logo.png";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const name = email.split("@")[0].replace(/[^a-zA-Z ]/g, " ").replace(/\b\w/g, c => c.toUpperCase()).trim();
    setUser({ email, name: name || "User" });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center px-4">
      <Link to="/" className="fixed top-6 left-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors z-50">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-card-solid p-8 w-full max-w-md glow-sm">
        <div className="flex flex-col items-center mb-8">
          <img src={warrifyLogo} alt="Warrify" className="h-14 w-14 mb-3" />
          <h1 className="text-2xl font-display font-bold">Welcome Back</h1>
          <p className="text-muted-foreground text-sm mt-1">Login to your Warrify account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className="pl-10 bg-muted/50 border-border" required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="password" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} className="pl-10 bg-muted/50 border-border" required />
            </div>
          </div>
          <GradientButton type="submit" className="w-full">Login to Dashboard</GradientButton>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="gradient-text font-medium hover:underline">Sign Up</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
