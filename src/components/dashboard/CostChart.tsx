import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const costData = [
  { month: "Jul", fuel: 42000, maintenance: 12000, downtime: 8000 },
  { month: "Aug", fuel: 38000, maintenance: 18000, downtime: 5000 },
  { month: "Sep", fuel: 44000, maintenance: 9000, downtime: 11000 },
  { month: "Oct", fuel: 40000, maintenance: 14000, downtime: 3000 },
  { month: "Nov", fuel: 36000, maintenance: 8000, downtime: 2000 },
  { month: "Dec", fuel: 39000, maintenance: 6000, downtime: 1500 },
  { month: "Jan", fuel: 34000, maintenance: 5000, downtime: 1000 },
];

const CostChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="rounded-lg border border-border bg-card p-5 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-mono font-semibold text-foreground tracking-tight">Cost Optimization</h2>
        <div className="flex gap-4">
          {[
            { label: "Fuel", color: "bg-primary" },
            { label: "Maintenance", color: "bg-accent" },
            { label: "Downtime", color: "bg-destructive" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${item.color}`} />
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={costData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(185, 80%, 50%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(185, 80%, 50%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="maintGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(45, 90%, 55%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(45, 90%, 55%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="downGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(0, 75%, 55%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(0, 75%, 55%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'hsl(215, 15%, 50%)', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(215, 15%, 50%)', fontSize: 11, fontFamily: 'JetBrains Mono' }} tickFormatter={(v) => `$${v/1000}k`} />
            <Tooltip
              contentStyle={{
                background: 'hsl(220, 18%, 10%)',
                border: '1px solid hsl(220, 15%, 18%)',
                borderRadius: '8px',
                fontFamily: 'JetBrains Mono',
                fontSize: '12px',
                color: 'hsl(200, 20%, 90%)',
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
            />
            <Area type="monotone" dataKey="fuel" stroke="hsl(185, 80%, 50%)" fill="url(#fuelGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="maintenance" stroke="hsl(45, 90%, 55%)" fill="url(#maintGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="downtime" stroke="hsl(0, 75%, 55%)" fill="url(#downGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border">
        <div className="text-center">
          <p className="text-xs text-muted-foreground font-mono">Fuel Saved</p>
          <p className="text-lg font-mono font-bold text-success">$8,200</p>
          <p className="text-xs text-success">▼ 19% vs last quarter</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground font-mono">Maint. Reduced</p>
          <p className="text-lg font-mono font-bold text-success">$7,400</p>
          <p className="text-xs text-success">▼ 58% predictive</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground font-mono">Downtime Cut</p>
          <p className="text-lg font-mono font-bold text-success">87%</p>
          <p className="text-xs text-success">6.2 → 0.8 hrs/mo avg</p>
        </div>
      </div>
    </motion.div>
  );
};

export default CostChart;
