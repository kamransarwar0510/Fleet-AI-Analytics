import { motion } from "framer-motion";
import { Truck, Activity, AlertTriangle, DollarSign, Wifi } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import StatCard from "../components/dashboard/StatCard";
import VehicleHealthGrid from "../components/dashboard/VehicleHealthGrid";
import AlertsFeed from "../components/dashboard/AlertsFeed";
import CostChart from "../components/dashboard/CostChart";

const Index = () => {
  return (
    <DashboardLayout>
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-mono font-bold text-foreground">Dashboard Overview</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/30">
              <Wifi className="w-3 h-3 text-success" />
              <span className="text-xs font-mono text-success">47 sensors online</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted border border-border">
              <span className="text-xs font-mono text-muted-foreground">Last sync: 4s ago</span>
            </div>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Active Vehicles" value="43" change="2 in maintenance" changeType="neutral" icon={<Truck className="w-6 h-6" />} delay={0} />
          <StatCard label="Fleet Health" value="87.3%" change="+2.1% this week" changeType="up" icon={<Activity className="w-6 h-6" />} delay={0.1} />
          <StatCard label="Active Alerts" value="4" change="1 critical" changeType="down" icon={<AlertTriangle className="w-6 h-6" />} delay={0.2} />
          <StatCard label="Cost Savings" value="$23.8K" change="+31% vs baseline" changeType="up" icon={<DollarSign className="w-6 h-6" />} delay={0.3} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <VehicleHealthGrid />
            <CostChart />
          </div>
          <div className="lg:col-span-2">
            <AlertsFeed />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="rounded-lg border border-border bg-card p-4 flex items-center justify-between flex-wrap gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
            <span className="text-xs font-mono text-muted-foreground">ML Pipeline Active</span>
          </div>
          {[
            { label: "Model Accuracy", value: "96.2%" },
            { label: "Predictions/hr", value: "1,847" },
            { label: "Data Points (24h)", value: "2.4M" },
            { label: "Avg Latency", value: "12ms" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-[10px] font-mono text-muted-foreground uppercase">{item.label}</p>
              <p className="text-sm font-mono font-bold text-foreground">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </main>
    </DashboardLayout>
  );
};

export default Index;
