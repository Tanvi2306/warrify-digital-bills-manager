import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, ScanLine, Package, Bell, FileText, MapPin, Scale,
  BarChart3, Leaf, Bot, Settings, LogOut,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import warrifyLogo from "@/assets/warrify-logo.png";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

const mainItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "AI Scanner", url: "/scanner", icon: ScanLine },
  { title: "Product Locker", url: "/products", icon: Package },
  { title: "Smart Alerts", url: "/alerts", icon: Bell },
  { title: "Claim Assistant", url: "/claim", icon: FileText },
  { title: "Service Centers", url: "/service-centers", icon: MapPin },
  { title: "Extended Warranty", url: "/compare", icon: Scale },
  { title: "Eco Impact", url: "/eco", icon: Leaf },
  { title: "AI Chat", url: "/chat", icon: Bot },
];

const AppSidebar = () => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const navigate = useNavigate();

  return (
    <Sidebar
      className="border-r border-sidebar-border bg-sidebar"
      collapsible="icon"
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-5 border-b border-sidebar-border">
        <img src={warrifyLogo} alt="Warrify" className="h-8 w-8 shrink-0" />
        {!collapsed && (
          <span className="text-lg font-display font-bold gradient-text whitespace-nowrap">
            Warrify
          </span>
        )}
      </div>

      <SidebarContent className="px-2 pt-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-widest text-muted-foreground/60 px-3 mb-1">
            Main
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors relative"
                      activeClassName="text-foreground bg-sidebar-accent font-medium sidebar-active"
                    >
                      <item.icon className="h-[18px] w-[18px] shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-2 pb-4 border-t border-sidebar-border pt-3 space-y-1">
        <SidebarMenuButton asChild tooltip="Settings">
          <NavLink
            to="/profile"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors"
            activeClassName="text-foreground bg-sidebar-accent font-medium"
          >
            <Settings className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span>Settings</span>}
          </NavLink>
        </SidebarMenuButton>
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors w-full"
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
