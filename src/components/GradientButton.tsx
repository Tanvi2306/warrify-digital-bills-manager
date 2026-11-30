import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "gradient" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asLink?: string;
  className?: string;
}

export const GradientButton = ({ children, variant = "gradient", size = "md", asLink, className, ...props }: GradientButtonProps) => {
  const base = "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 cursor-pointer";
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };
  const variants = {
    gradient: "gradient-bg text-foreground hover:opacity-90 glow-sm hover:glow-primary",
    outline: "border border-border text-foreground hover:bg-muted/50 bg-transparent",
    ghost: "text-muted-foreground hover:text-foreground hover:bg-muted/30",
  };

  const classes = cn(base, sizes[size], variants[variant], className);

  if (asLink) {
    return (
      <Link to={asLink} className={classes}>
        {children}
      </Link>
    );
  }
  return <button className={classes} {...props}>{children}</button>;
};
