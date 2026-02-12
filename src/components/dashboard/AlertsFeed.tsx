import { motion } from "framer-motion";
import { AlertTriangle, Zap, Wrench, ThermometerSun } from "lucide-react";

interface Alert {
  id: number;
  severity: "critical" | "warning" | "info";
  vehicle: string;
  message: string;
  time: string;
  icon: typeof AlertTriangle;
}

const alerts: Alert[] = [
  { id: 1, severity: "critical", vehicle: "TRK-014", message: "Engine misfire detected — Cylinder 1 fault code P0301. Immediate inspection required.", time: "2m ago", icon: Zap },
  { id: 2, severity: "warning", vehicle: "TRK-007", message: "Brake pad thickness below 3mm. Replacement recommended within 500 miles.", time: "18m ago", icon: Wrench },
  { id: 3, severity: "warning", vehicle: "TRK-031", message: "Right-front tire pressure at 82 PSI (target: 100). Slow leak suspected.", time: "45m ago", icon: AlertTriangle },
  { id: 4, severity: "info", vehicle: "VAN-022", message: "Battery health check passed. Estimated range: 126 miles at current load.", time: "1h ago", icon: ThermometerSun },
];

const severityStyles = {
  critical: "border-l-destructive bg-destructive/5",
  warning: "border-l-accent bg-accent/5",
  info: "border-l-primary bg-primary/5",
};

const iconColors = {
  critical: "text-destructive",
  warning: "text-accent",
  info: "text-primary",
};

const AlertsFeed = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-mono font-semibold text-foreground tracking-tight">Predictive Alerts</h2>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-destructive animate-pulse-glow" />
          <span className="text-xs font-mono text-destructive">1 critical</span>
        </div>
      </div>
      <div className="space-y-2">
        {alerts.map((alert, i) => {
          const Icon = alert.icon;
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`rounded-lg border border-border border-l-4 p-4 ${severityStyles[alert.severity]}`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${iconColors[alert.severity]}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-primary">{alert.vehicle}</span>
                    <span className="text-xs text-muted-foreground">{alert.time}</span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{alert.message}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AlertsFeed;
