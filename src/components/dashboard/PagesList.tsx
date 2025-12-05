import { cn } from "@/lib/utils";
import { FileText, TrendingDown } from "lucide-react";

interface PageData {
  url: string;
  weight: number;
  requests: number;
  score: number;
  optimizedWeight?: number;
  optimizedScore?: number;
}

interface PagesListProps {
  pages: PageData[];
  isOptimized: boolean;
}

export function PagesList({ pages, isOptimized }: PagesListProps) {
  return (
    <div className="glass-card rounded-xl overflow-hidden">
      <div className="p-4 border-b border-border">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <FileText className="w-4 h-4 text-eco-green" />
          Pages analysées
        </h3>
      </div>
      
      <div className="divide-y divide-border">
        {pages.map((page, index) => {
          const displayWeight = isOptimized && page.optimizedWeight 
            ? page.optimizedWeight 
            : page.weight;
          const displayScore = isOptimized && page.optimizedScore 
            ? page.optimizedScore 
            : page.score;
          const weightReduction = page.optimizedWeight 
            ? Math.round((1 - page.optimizedWeight / page.weight) * 100) 
            : 0;

          return (
            <div 
              key={index}
              className={cn(
                "p-4 transition-all duration-500",
                isOptimized && "bg-eco-green/5"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium truncate max-w-[200px]">
                  {page.url}
                </span>
                {isOptimized && weightReduction > 0 && (
                  <span className="flex items-center gap-1 text-xs text-eco-green">
                    <TrendingDown className="w-3 h-3" />
                    -{weightReduction}%
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{displayWeight} KB</span>
                <span>{page.requests} requêtes</span>
                <div className="flex items-center gap-1">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    displayScore >= 80 ? "bg-eco-green" :
                    displayScore >= 50 ? "bg-eco-warning" :
                    "bg-destructive"
                  )} />
                  <span>Score: {displayScore}</span>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="mt-2 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full rounded-full transition-all duration-1000",
                    displayScore >= 80 ? "bg-eco-green" :
                    displayScore >= 50 ? "bg-eco-warning" :
                    "bg-eco-polluted"
                  )}
                  style={{ width: `${displayScore}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
