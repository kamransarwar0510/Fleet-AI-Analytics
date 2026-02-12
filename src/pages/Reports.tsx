import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, BarChart3, PieChart } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip,
  RadialBarChart, RadialBar, LineChart, Line, CartesianGrid,
} from "recharts";

const utilizationData = [
  { name: "Mon", utilization: 87 },
  { name: "Tue", utilization: 92 },
  { name: "Wed", utilization: 78 },
  { name: "Thu", utilization: 95 },
  { name: "Fri", utilization: 88 },
  { name: "Sat", utilization: 45 },
  { name: "Sun", utilization: 32 },
];

const failurePrediction = [
  { month: "Aug", predicted: 12, actual: 14 },
  { month: "Sep", predicted: 8, actual: 9 },
  { month: "Oct", predicted: 15, actual: 13 },
  { month: "Nov", predicted: 6, actual: 7 },
  { month: "Dec", predicted: 4, actual: 3 },
  { month: "Jan", predicted: 5, actual: 4 },
  { month: "Feb", predicted: 3, actual: null },
];

const efficiencyRadial = [
  { name: "Fuel", value: 82, fill: "hsl(185, 80%, 50%)" },
  { name: "Route", value: 91, fill: "hsl(150, 70%, 45%)" },
  { name: "Idle", value: 74, fill: "hsl(45, 90%, 55%)" },
];

const kpis = [
  { label: "Total Miles (MTD)", value: "184,320", change: "+8.2%", type: "up" as const },
  { label: "Avg Fuel Cost/Mile", value: "$0.42", change: "-12%", type: "up" as const },
  { label: "On-Time Delivery", value: "97.1%", change: "+1.3%", type: "up" as const },
  { label: "Unplanned Downtime", value: "0.8 hrs", change: "-87%", type: "up" as const },
  { label: "CO₂ Emissions", value: "42.1 tons", change: "-15%", type: "up" as const },
  { label: "Driver Score Avg", value: "8.7/10", change: "+0.4", type: "up" as const },
];

const tooltipStyle = {
  background: 'hsl(220, 18%, 10%)',
  border: '1px solid hsl(220, 15%, 18%)',
  borderRadius: '8px',
  fontFamily: 'JetBrains Mono',
  fontSize: '12px',
  color: 'hsl(200, 20%, 90%)',
};

const Reports = () => {
  return (
    <DashboardLayout>
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-mono font-bold text-foreground">Reports & Analytics</h1>
          <span className="text-xs font-mono text-muted-foreground">Period: Feb 1–12, 2026</span>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {kpis.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="rounded-lg border border-border bg-card p-4 text-center"
            >
              <p className="text-[10px] font-mono uppercase text-muted-foreground tracking-wider mb-1">{kpi.label}</p>
              <p className="text-xl font-mono font-bold text-foreground">{kpi.value}</p>
              <p className="text-xs font-mono text-success flex items-center justify-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />{kpi.change}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Utilization Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-lg border border-border bg-card p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-mono font-semibold text-foreground">Fleet Utilization (This Week)</h2>
              <BarChart3 className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={utilizationData}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(215,15%,50%)', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(215,15%,50%)', fontSize: 11, fontFamily: 'JetBrains Mono' }} tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`, 'Utilization']} />
                  <Bar dataKey="utilization" fill="hsl(185, 80%, 50%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Failure Prediction Accuracy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-lg border border-border bg-card p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-mono font-semibold text-foreground">ML Failure Prediction vs Actual</h2>
              <span className="text-xs font-mono text-success">96.2% accuracy</span>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={failurePrediction}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 18%)" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'hsl(215,15%,50%)', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(215,15%,50%)', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="predicted" stroke="hsl(185, 80%, 50%)" strokeWidth={2} dot={{ fill: 'hsl(185, 80%, 50%)', r: 4 }} name="Predicted" />
                  <Line type="monotone" dataKey="actual" stroke="hsl(45, 90%, 55%)" strokeWidth={2} dot={{ fill: 'hsl(45, 90%, 55%)', r: 4 }} strokeDasharray="5 5" name="Actual" connectNulls={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Efficiency Scores */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="rounded-lg border border-border bg-card p-5"
        >
          <h2 className="text-sm font-mono font-semibold text-foreground mb-4">Efficiency Breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {efficiencyRadial.map((item) => (
              <div key={item.name} className="flex items-center gap-4">
                <div className="w-24 h-24">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" startAngle={90} endAngle={-270} data={[item]}>
                      <RadialBar background={{ fill: 'hsl(220, 15%, 14%)' }} dataKey="value" cornerRadius={10} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <p className="text-2xl font-mono font-bold text-foreground">{item.value}%</p>
                  <p className="text-xs font-mono text-muted-foreground">{item.name} Efficiency</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </DashboardLayout>
  );
};

export default Reports;
