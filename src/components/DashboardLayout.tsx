import { Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import { Search, Bell, User, ChevronDown, AlertTriangle, XCircle, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate, Link } from "react-router-dom";
import AppSidebar from "@/components/AppSidebar";
import { useApp } from "@/context/AppContext";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/scanner": "AI Scanner",
  "/products": "Product Locker",
  "/alerts": "Smart Alerts",
  "/claim": "Claim Assistant",
  "/service-centers": "Service Centers",
  "/compare": "Extended Warranty",
  "/eco": "Eco Impact",
  "/chat": "AI Chat",
  "/profile": "Profile",
};

const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { getAlerts } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);

  const title = pageTitles[location.pathname] || "Dashboard";
  const alerts = getAlerts();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />

        <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
          <header className="h-16 border-b border-border/50 bg-background/80 backdrop-blur-xl flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
              <h1 className="text-lg font-display font-semibold">{title}</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-9 w-56 h-9 bg-muted/40 border-border/50 text-sm" />
              </div>

              {/* Notification Bell */}
              <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
                <DropdownMenuTrigger asChild>
                  <button className="relative h-9 w-9 rounded-lg bg-muted/40 flex items-center justify-center hover:bg-muted/60 transition-colors">
                    <Bell className="h-4 w-4 text-muted-foreground" />
                    {alerts.length > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-red-500 text-[10px] font-bold text-foreground flex items-center justify-center">
                        {alerts.length}
                      </span>
                    )}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="glass-card-solid border-border w-80 p-0">
                  <div className="p-3 border-b border-border/30">
                    <p className="text-sm font-semibold">Notifications</p>
                  </div>
                  {alerts.length === 0 ? (
                    <div className="p-4 text-center text-xs text-muted-foreground">All good! No alerts.</div>
                  ) : (
                    <div className="max-h-64 overflow-y-auto">
                      {alerts.map(a => (
                        <DropdownMenuItem key={a.product.id} className="cursor-pointer px-3 py-2.5" onClick={() => navigate(`/product/${a.product.id}`)}>
                          <div className="flex items-start gap-2 w-full">
                            <div className={`h-2 w-2 rounded-full mt-1.5 shrink-0 ${a.level === "red" || a.level === "expired" ? "bg-red-400" : "bg-amber-400"}`} />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium truncate">{a.product.name}</p>
                              <p className={`text-[11px] ${a.level === "red" || a.level === "expired" ? "text-red-400" : "text-amber-400"}`}>
                                {a.daysLeft < 0 ? `Expired ${Math.abs(a.daysLeft)}d ago` : `${a.daysLeft}d remaining`}
                              </p>
                            </div>
                          </div>
                        </DropdownMenuItem>
                      ))}
                    </div>
                  )}
                  <div className="p-2 border-t border-border/30">
                    <button onClick={() => { setNotifOpen(false); navigate("/alerts"); }} className="w-full text-xs text-primary text-center py-1 hover:underline">
                      View all alerts
                    </button>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 outline-none">
                  <div className="h-8 w-8 rounded-full gradient-bg flex items-center justify-center">
                    <User className="h-4 w-4 text-foreground" />
                  </div>
                  <ChevronDown className="h-3 w-3 text-muted-foreground" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="glass-card-solid border-border">
                  <DropdownMenuItem className="cursor-pointer" onClick={() => navigate("/profile")}>
                    <User className="h-4 w-4 mr-2" /> View Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer" onClick={() => navigate("/")}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;
