import { motion } from "framer-motion";

interface Vehicle {
  id: string;
  name: string;
  status: "healthy" | "warning" | "critical";
  health: number;
  mileage: string;
  nextService: string;
  fuelEfficiency: string;
  prediction: string;
}

const vehicles: Vehicle[] = [
  { id: "TRK-001", name: "Freightliner Cascadia", status: "healthy", health: 94, mileage: "142,300 mi", nextService: "In 12 days", fuelEfficiency: "7.2 mpg", prediction: "No issues predicted" },
  { id: "TRK-007", name: "Peterbilt 579", status: "warning", health: 68, mileage: "298,100 mi", nextService: "In 3 days", fuelEfficiency: "6.1 mpg", prediction: "Brake pad wear ~82%" },
  { id: "TRK-014", name: "Kenworth T680", status: "critical", health: 31, mileage: "412,700 mi", nextService: "Overdue", fuelEfficiency: "5.4 mpg", prediction: "Engine fault P0301" },
  { id: "VAN-022", name: "Ford E-Transit", status: "healthy", health: 97, mileage: "18,200 mi", nextService: "In 28 days", fuelEfficiency: "48 kWh/100mi", prediction: "Battery optimal" },
  { id: "TRK-031", name: "Volvo VNL 860", status: "warning", health: 72, mileage: "187,400 mi", nextService: "In 5 days", fuelEfficiency: "6.8 mpg", prediction: "Tire pressure low (RF)" },
];

const statusStyles = {
  healthy: "bg-success/10 text-success border-success/30",
  warning: "bg-accent/10 text-accent border-accent/30",
  critical: "bg-destructive/10 text-destructive border-destructive/30 animate-pulse-glow",
};

const healthBarColor = {
  healthy: "bg-success",
  warning: "bg-accent",
  critical: "bg-destructive",
};

const VehicleHealthGrid = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-mono font-semibold text-foreground tracking-tight">Vehicle Health Monitor</h2>
        <span className="text-xs font-mono text-muted-foreground">{vehicles.length} units tracked</span>
      </div>
      <div className="grid gap-3">
        {vehicles.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="group relative rounded-lg border border-border bg-card p-4 hover:border-primary/40 transition-all duration-300"
          >
            {/* Scan line effect on hover */}
            <div className="absolute inset-0 overflow-hidden rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-scan-line" />
            </div>

            <div className="relative flex items-center gap-4">
              {/* Status dot */}
              <div className={`flex-shrink-0 w-2.5 h-2.5 rounded-full ${healthBarColor[v.status]} ${v.status === 'critical' ? 'animate-pulse-glow' : ''}`} />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-primary">{v.id}</span>
                  <span className="text-sm font-medium text-foreground truncate">{v.name}</span>
                </div>
                <div className="flex items-center gap-4 mt-1.5">
                  <span className="text-xs text-muted-foreground">{v.mileage}</span>
                  <span className="text-xs text-muted-foreground">{v.fuelEfficiency}</span>
                  <span className="text-xs text-muted-foreground">{v.nextService}</span>
                </div>
              </div>

              {/* Health bar */}
              <div className="flex-shrink-0 w-28">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-muted-foreground">Health</span>
                  <span className={`text-xs font-mono font-bold ${v.status === 'healthy' ? 'text-success' : v.status === 'warning' ? 'text-accent' : 'text-destructive'}`}>{v.health}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${v.health}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`h-full rounded-full ${healthBarColor[v.status]}`}
                  />
                </div>
              </div>

              {/* Prediction badge */}
              <div className={`flex-shrink-0 text-xs font-mono px-2.5 py-1 rounded border ${statusStyles[v.status]}`}>
                {v.prediction}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default VehicleHealthGrid;
