import { motion } from "framer-motion";
import { MapPin, Navigation, Fuel, Clock, Signal } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";

const vehicles = [
  { id: "TRK-001", name: "Freightliner Cascadia", location: "I-95 N, Richmond VA", speed: "62 mph", fuel: "72%", eta: "2h 14m", status: "moving", lat: 37.54, lng: -77.43 },
  { id: "TRK-007", name: "Peterbilt 579", location: "US-40 W, Indianapolis IN", speed: "58 mph", fuel: "45%", eta: "4h 30m", status: "moving", lat: 39.77, lng: -86.16 },
  { id: "TRK-014", name: "Kenworth T680", location: "Depot — Charlotte NC", speed: "0 mph", fuel: "91%", eta: "Parked", status: "stopped", lat: 35.23, lng: -80.84 },
  { id: "VAN-022", name: "Ford E-Transit", location: "Route 1, Newark NJ", speed: "34 mph", fuel: "64%", eta: "45m", status: "moving", lat: 40.74, lng: -74.17 },
  { id: "TRK-031", name: "Volvo VNL 860", location: "I-81 S, Roanoke VA", speed: "55 mph", fuel: "38%", eta: "3h 10m", status: "moving", lat: 37.27, lng: -79.94 },
  { id: "TRK-042", name: "Mack Anthem", location: "I-85 N, Greensboro NC", speed: "65 mph", fuel: "58%", eta: "1h 50m", status: "moving", lat: 36.07, lng: -79.79 },
  { id: "VAN-018", name: "Mercedes eSprinter", location: "Charging Station — DC", speed: "0 mph", fuel: "22%", eta: "Charging", status: "charging", lat: 38.91, lng: -77.04 },
];

const statusColors = {
  moving: "text-success",
  stopped: "text-accent",
  charging: "text-primary",
};

const statusBg = {
  moving: "bg-success/10 border-success/30",
  stopped: "bg-accent/10 border-accent/30",
  charging: "bg-primary/10 border-primary/30",
};

const FleetMap = () => {
  return (
    <DashboardLayout>
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-mono font-bold text-foreground">Fleet Map & Tracking</h1>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-muted-foreground">
              <Signal className="w-3 h-3 inline mr-1 text-success" />
              {vehicles.filter(v => v.status === "moving").length} moving
            </span>
            <span className="text-xs font-mono text-muted-foreground">
              {vehicles.filter(v => v.status !== "moving").length} stationary
            </span>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Map placeholder with grid visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-lg border border-border bg-card overflow-hidden h-[340px]"
        >
          {/* Grid background simulating map */}
          <div className="absolute inset-0 bg-grid opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-card" />

          {/* Vehicle dots on "map" */}
          {vehicles.map((v, i) => {
            const x = ((v.lng + 90) / 30) * 100;
            const y = ((45 - v.lat) / 15) * 100;
            return (
              <motion.div
                key={v.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="absolute group"
                style={{ left: `${Math.min(Math.max(x, 5), 90)}%`, top: `${Math.min(Math.max(y, 5), 85)}%` }}
              >
                <div className={`w-3 h-3 rounded-full border-2 border-card ${v.status === "moving" ? "bg-success" : v.status === "charging" ? "bg-primary" : "bg-accent"} ${v.status === "moving" ? "animate-pulse-glow" : ""}`} />
                <div className="absolute left-5 top-1/2 -translate-y-1/2 hidden group-hover:block z-10">
                  <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg whitespace-nowrap">
                    <p className="text-xs font-mono text-primary">{v.id}</p>
                    <p className="text-xs text-foreground">{v.name}</p>
                    <p className="text-[10px] text-muted-foreground">{v.location}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Map overlay label */}
          <div className="absolute top-4 left-4">
            <span className="text-xs font-mono text-muted-foreground bg-card/80 px-2 py-1 rounded border border-border">
              <MapPin className="w-3 h-3 inline mr-1" />
              East Coast Region — Live View
            </span>
          </div>
        </motion.div>

        {/* Vehicle List */}
        <div className="space-y-3">
          <h2 className="text-base font-mono font-semibold text-foreground">Active Routes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {vehicles.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="rounded-lg border border-border bg-card p-4 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-primary">{v.id}</span>
                    <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border ${statusBg[v.status as keyof typeof statusBg]}`}>
                      <span className={statusColors[v.status as keyof typeof statusColors]}>{v.status}</span>
                    </span>
                  </div>
                </div>
                <p className="text-sm font-medium text-foreground mb-2">{v.name}</p>
                <p className="text-xs text-muted-foreground mb-3 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />{v.location}
                </p>
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border">
                  <div className="flex items-center gap-1.5">
                    <Navigation className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs font-mono text-foreground">{v.speed}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Fuel className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs font-mono text-foreground">{v.fuel}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs font-mono text-foreground">{v.eta}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
};

export default FleetMap;
