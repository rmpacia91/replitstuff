import { motion } from "framer-motion";

interface ActivityRingProps {
  current: number;
  target: number;
  label: string;
  unit: string;
  color?: string;
  size?: "sm" | "lg";
}

export function ActivityRing({ 
  current, 
  target, 
  label, 
  unit, 
  color = "text-primary",
  size = "lg"
}: ActivityRingProps) {
  const percentage = Math.min(100, Math.max(0, (current / target) * 100));
  const radius = size === "lg" ? 40 : 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center">
        {/* Background Ring */}
        <svg 
          className="transform -rotate-90" 
          width={size === "lg" ? 120 : 60} 
          height={size === "lg" ? 120 : 60}
        >
          <circle
            cx={size === "lg" ? 60 : 30}
            cy={size === "lg" ? 60 : 30}
            r={radius}
            stroke="currentColor"
            strokeWidth={size === "lg" ? "8" : "4"}
            fill="transparent"
            className="text-secondary"
          />
          {/* Progress Ring */}
          <motion.circle
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
            cx={size === "lg" ? 60 : 30}
            cy={size === "lg" ? 60 : 30}
            r={radius}
            stroke="currentColor"
            strokeWidth={size === "lg" ? "8" : "4"}
            fill="transparent"
            strokeDasharray={circumference}
            strokeLinecap="round"
            className={color}
          />
        </svg>
        
        {/* Center Content */}
        {size === "lg" && (
          <div className="absolute flex flex-col items-center">
            <span className="text-2xl font-display font-bold tracking-tight">
              {current}
            </span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
              {unit}
            </span>
          </div>
        )}
      </div>
      
      {size === "lg" && (
        <span className="mt-2 text-sm font-medium text-muted-foreground">
          {label}
        </span>
      )}
    </div>
  );
}
