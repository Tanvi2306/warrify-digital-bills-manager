import { Link, useNavigate, useLocation } from "react-router-dom";
import { LogOut, User, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import warrifyLogo from "@/assets/warrify-logo.png";

const DashboardNav = () => {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/dashboard" className="flex items-center gap-2">
          <img src={warrifyLogo} alt="Warrify" className="h-8 w-8" />
          <span className="text-xl font-display font-bold gradient-text">Warrify</span>
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors outline-none">
            <div className="h-8 w-8 rounded-full gradient-bg flex items-center justify-center">
              <User className="h-4 w-4 text-foreground" />
            </div>
            <ChevronDown className="h-3 w-3" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass-card-solid border-border">
            <DropdownMenuItem className="cursor-pointer" onClick={() => navigate("/profile")}>
              <User className="h-4 w-4 mr-2" /> View Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer" onClick={() => navigate("/")}>
              <LogOut className="h-4 w-4 mr-2" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};

export default DashboardNav;
