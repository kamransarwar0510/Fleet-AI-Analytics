import { motion } from "framer-motion";
import { Wrench, CalendarDays, CheckCircle2, Clock, AlertTriangle, ChevronRight } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";

const upcoming = [
  { id: 1, vehicle: "TRK-007", name: "Peterbilt 579", task: "Brake Pad Replacement", priority: "high", due: "Feb 14, 2026", estimatedCost: "$840", parts: "In stock", technician: "Mike R." },
  { id: 2, vehicle: "TRK-031", name: "Volvo VNL 860", task: "Tire Rotation & Pressure Check", priority: "medium", due: "Feb 16, 2026", estimatedCost: "$220", parts: "In stock", technician: "Sarah L." },
  { id: 3, vehicle: "TRK-001", name: "Freightliner Cascadia", task: "Oil Change & Filter", priority: "low", due: "Feb 24, 2026", estimatedCost: "$380", parts: "In stock", technician: "James T." },
  { id: 4, vehicle: "TRK-042", name: "Mack Anthem", task: "Transmission Fluid Service", priority: "medium", due: "Feb 28, 2026", estimatedCost: "$650", parts: "Ordered", technician: "Mike R." },
  { id: 5, vehicle: "VAN-018", name: "Mercedes eSprinter", task: "Battery Health Diagnostic", priority: "low", due: "Mar 5, 2026", estimatedCost: "$120", parts: "N/A", technician: "Sarah L." },
];

const history = [
  { vehicle: "TRK-014", task: "Engine Diagnostic & Repair", date: "Feb 8, 2026", cost: "$2,340", status: "in-progress" },
  { vehicle: "VAN-022", task: "Cabin Air Filter Replacement", date: "Feb 5, 2026", cost: "$95", status: "completed" },
  { vehicle: "TRK-001", task: "Coolant Flush", date: "Jan 28, 2026", cost: "$210", status: "completed" },
  { vehicle: "TRK-007", task: "Windshield Wiper Replacement", date: "Jan 22, 2026", cost: "$65", status: "completed" },
  { vehicle: "TRK-031", task: "Alternator Replacement", date: "Jan 15, 2026", cost: "$780", status: "completed" },
];

const priorityStyles = {
  high: "bg-destructive/10 text-destructive border-destructive/30",
  medium: "bg-accent/10 text-accent border-accent/30",
  low: "bg-primary/10 text-primary border-primary/30",
};

const Maintenance = () => {
  return (
    <DashboardLayout>
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-mono font-bold text-foreground">Maintenance Schedule</h1>
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-accent">{upcoming.length} upcoming</span>
            <span className="text-xs font-mono text-destructive">1 overdue</span>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {[
            { icon: CalendarDays, label: "Scheduled", value: "5", sub: "This month" },
            { icon: Wrench, label: "In Progress", value: "1", sub: "TRK-014" },
            { icon: CheckCircle2, label: "Completed", value: "12", sub: "Last 30 days" },
            { icon: AlertTriangle, label: "Overdue", value: "1", sub: "TRK-014 engine" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-lg border border-border bg-card p-4"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-2xl font-mono font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs font-mono text-muted-foreground">{stat.label}</p>
                    <p className="text-[10px] text-muted-foreground">{stat.sub}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Upcoming */}
        <div className="space-y-3">
          <h2 className="text-base font-mono font-semibold text-foreground">Upcoming Tasks</h2>
          <div className="space-y-2">
            {upcoming.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group rounded-lg border border-border bg-card p-4 hover:border-primary/30 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <span className={`text-[10px] font-mono uppercase px-2 py-1 rounded border ${priorityStyles[item.priority as keyof typeof priorityStyles]}`}>
                      {item.priority}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-mono text-xs text-primary">{item.vehicle}</span>
                      <span className="text-sm font-medium text-foreground">{item.task}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{item.name}</span>
                      <span>Tech: {item.technician}</span>
                      <span>Parts: {item.parts}</span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="text-sm font-mono font-medium text-foreground">{item.estimatedCost}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />{item.due}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* History */}
        <div className="space-y-3">
          <h2 className="text-base font-mono font-semibold text-foreground">Recent History</h2>
          <div className="rounded-lg border border-border bg-card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-[10px] font-mono uppercase text-muted-foreground tracking-wider">Vehicle</th>
                  <th className="text-left px-4 py-3 text-[10px] font-mono uppercase text-muted-foreground tracking-wider">Task</th>
                  <th className="text-left px-4 py-3 text-[10px] font-mono uppercase text-muted-foreground tracking-wider">Date</th>
                  <th className="text-left px-4 py-3 text-[10px] font-mono uppercase text-muted-foreground tracking-wider">Cost</th>
                  <th className="text-left px-4 py-3 text-[10px] font-mono uppercase text-muted-foreground tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((row, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-primary">{row.vehicle}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{row.task}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.date}</td>
                    <td className="px-4 py-3 text-sm font-mono text-foreground">{row.cost}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                        row.status === "completed" ? "bg-success/10 text-success border-success/30" : "bg-accent/10 text-accent border-accent/30"
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
};

export default Maintenance;
