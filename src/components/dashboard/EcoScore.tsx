import { cn } from "@/lib/utils";
import { Leaf } from "lucide-react";

interface EcoScoreProps {
  score: number;
  isOptimized: boolean;
}

export function EcoScore({ score, isOptimized }: EcoScoreProps) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  const getScoreColor = (s: number) => {
    if (s >= 80) return { stroke: '#22c55e', text: 'text-eco-green', label: 'Excellent' };
    if (s >= 60) return { stroke: '#84cc16', text: 'text-lime-500', label: 'Bon' };
    if (s >= 40) return { stroke: '#f59e0b', text: 'text-eco-warning', label: 'Moyen' };
    return { stroke: '#ef4444', text: 'text-destructive', label: 'Critique' };
  };
  
  const scoreInfo = getScoreColor(score);

  return (
    <div className={cn(
      "glass-card rounded-xl p-6 flex flex-col items-center transition-all duration-500",
      isOptimized && "border-eco-green/50 shadow-lg shadow-eco-green/10"
    )}>
      <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
        <Leaf className="w-4 h-4 text-eco-green" />
        Score EcoIndex
      </h3>
      
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="64"
            cy="64"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-secondary"
          />
          {/* Progress circle */}
          <circle
            cx="64"
            cy="64"
            r="45"
            fill="none"
            stroke={scoreInfo.stroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            style={{
              filter: isOptimized ? 'drop-shadow(0 0 8px rgba(34, 197, 94, 0.5))' : 'none'
            }}
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn(
            "text-3xl font-display font-bold transition-colors duration-500",
            scoreInfo.text
          )}>
            {score}
          </span>
          <span className="text-xs text-muted-foreground">/100</span>
        </div>
      </div>
      
      <span className={cn(
        "mt-3 text-sm font-medium transition-colors duration-500",
        scoreInfo.text
      )}>
        {scoreInfo.label}
      </span>
      
      {isOptimized && (
        <div className="mt-3 flex items-center gap-1 text-xs text-eco-green">
          <span>🌱</span>
          <span>Optimisé</span>
        </div>
      )}
    </div>
  );
}
