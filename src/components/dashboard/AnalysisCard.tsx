import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface AnalysisCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  isOptimized?: boolean;
}

export function AnalysisCard({ 
  title, 
  value, 
  unit, 
  icon: Icon, 
  trend, 
  isOptimized 
}: AnalysisCardProps) {
  return (
    <div className={cn(
      "glass-card rounded-xl p-5 transition-all duration-500",
      isOptimized && "border-eco-green/50 shadow-lg shadow-eco-green/10"
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className={cn(
              "text-2xl font-display font-bold",
              isOptimized ? "text-eco-green" : "text-foreground"
            )}>
              {value}
            </span>
            {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
          </div>
        </div>
        <div className={cn(
          "p-2.5 rounded-lg",
          isOptimized ? "bg-eco-green/20 text-eco-green" : "bg-secondary text-muted-foreground"
        )}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      
      {trend && (
        <div className={cn(
          "mt-3 flex items-center gap-1 text-sm",
          trend.isPositive ? "text-eco-green" : "text-eco-warning"
        )}>
          <span>{trend.isPositive ? "↓" : "↑"}</span>
          <span>{Math.abs(trend.value)}%</span>
          <span className="text-muted-foreground">vs avant</span>
        </div>
      )}
    </div>
  );
}
