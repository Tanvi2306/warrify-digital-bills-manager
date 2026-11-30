import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, User, Mail, Phone, Calendar, MapPin, Lock } from "lucide-react";
import { GradientButton } from "@/components/GradientButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useApp } from "@/context/AppContext";
import warrifyLogo from "@/assets/warrify-logo.png";

const Signup = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", dob: "", city: "", password: "", confirm: "" });

  const update = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ name: form.name, email: form.email, phone: form.phone, dob: form.dob, city: form.city });
    navigate("/dashboard");
  };

  const fields = [
    { id: "name", label: "Full Name", icon: User, type: "text", placeholder: "John Doe" },
    { id: "email", label: "Email", icon: Mail, type: "email", placeholder: "you@example.com" },
    { id: "phone", label: "Phone Number", icon: Phone, type: "tel", placeholder: "+91 98765 43210" },
    { id: "dob", label: "Date of Birth", icon: Calendar, type: "date", placeholder: "" },
    { id: "city", label: "City (optional)", icon: MapPin, type: "text", placeholder: "Mumbai" },
    { id: "password", label: "Password", icon: Lock, type: "password", placeholder: "••••••••" },
    { id: "confirm", label: "Confirm Password", icon: Lock, type: "password", placeholder: "••••••••" },
  ];

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center px-4 py-12">
      <Link to="/" className="fixed top-6 left-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors z-50">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-card-solid p-8 w-full max-w-md glow-sm">
        <div className="flex flex-col items-center mb-6">
          <img src={warrifyLogo} alt="Warrify" className="h-14 w-14 mb-3" />
          <h1 className="text-2xl font-display font-bold">Create Account</h1>
          <p className="text-muted-foreground text-sm mt-1">Join Warrify and protect your assets</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          {fields.map(f => (
            <div key={f.id} className="space-y-1.5">
              <Label htmlFor={f.id}>{f.label}</Label>
              <div className="relative">
                <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id={f.id}
                  type={f.type}
                  placeholder={f.placeholder}
                  className="pl-10 bg-muted/50 border-border"
                  value={(form as any)[f.id] || ""}
                  onChange={e => update(f.id, e.target.value)}
                />
              </div>
            </div>
          ))}

          <div className="flex items-start gap-2 pt-1">
            <Checkbox id="terms" checked={agreed} onCheckedChange={(v) => setAgreed(v === true)} className="mt-0.5" />
            <Label htmlFor="terms" className="text-sm text-muted-foreground leading-snug cursor-pointer">
              I agree to the Terms of Service & Privacy Policy
            </Label>
          </div>

          <GradientButton type="submit" className="w-full">Create Account</GradientButton>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-5">
          Already have an account?{" "}
          <Link to="/login" className="gradient-text font-medium hover:underline">Login</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
