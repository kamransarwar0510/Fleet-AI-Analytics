import { motion } from "framer-motion";
import { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: ReactNode;
  delay?: number;
}

const StatCard = ({ label, value, change, changeType = "neutral", icon, delay = 0 }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="relative overflow-hidden rounded-lg border border-border bg-card p-5 border-glow-primary"
    >
      <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
        <div className="w-full h-full bg-primary rounded-bl-full" />
      </div>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{label}</p>
          <p className="text-3xl font-mono font-bold text-foreground">{value}</p>
          {change && (
            <p className={`text-xs font-mono ${
              changeType === "up" ? "text-success" : 
              changeType === "down" ? "text-destructive" : "text-muted-foreground"
            }`}>
              {changeType === "up" ? "▲" : changeType === "down" ? "▼" : "●"} {change}
            </p>
          )}
        </div>
        <div className="text-primary opacity-60">{icon}</div>
      </div>
    </motion.div>
  );
};

export default StatCard;
