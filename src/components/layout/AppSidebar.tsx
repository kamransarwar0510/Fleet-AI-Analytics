import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Map, Wrench, BarChart3, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/fleet-map", label: "Fleet Map", icon: Map },
  { to: "/maintenance", label: "Maintenance", icon: Wrench },
  { to: "/reports", label: "Reports", icon: BarChart3 },
];

const AppSidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed top-0 left-0 h-full w-[220px] bg-card border-r border-border z-50 flex flex-col">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center glow-primary">
            <Cpu className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h1 className="text-sm font-mono font-bold text-foreground tracking-tight">
              FLEET<span className="text-primary">AI</span>
            </h1>
            <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-[0.15em]">Command Center</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary border border-primary/20 glow-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent"
              )}
            >
              <Icon className="w-4 h-4" />
              <span className="font-mono text-xs">{link.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
          <span className="text-[10px] font-mono text-muted-foreground">System Online</span>
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
