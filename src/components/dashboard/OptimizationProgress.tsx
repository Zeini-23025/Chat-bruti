import { cn } from "@/lib/utils";
import { Leaf, Zap, Image, Code, FileJson } from "lucide-react";

interface OptimizationStep {
  id: string;
  label: string;
  icon: React.ElementType;
  status: 'pending' | 'running' | 'completed';
}

interface OptimizationProgressProps {
  isRunning: boolean;
  currentStep: number;
}

const steps: Omit<OptimizationStep, 'status'>[] = [
  { id: 'images', label: 'Compression images', icon: Image },
  { id: 'css', label: 'Optimisation CSS', icon: Code },
  { id: 'js', label: 'Minification JS', icon: FileJson },
  { id: 'assets', label: 'Nettoyage assets', icon: Zap },
  { id: 'final', label: 'Rapport final', icon: Leaf },
];

export function OptimizationProgress({ isRunning, currentStep }: OptimizationProgressProps) {
  return (
    <div className="glass-card rounded-xl p-5">
      <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
        <Leaf className="w-4 h-4 text-eco-green" />
        Processus d'optimisation
      </h3>
      
      <div className="space-y-3">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const status: OptimizationStep['status'] = 
            index < currentStep ? 'completed' :
            index === currentStep && isRunning ? 'running' :
            'pending';
          
          return (
            <div 
              key={step.id}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg transition-all duration-300",
                status === 'completed' && "bg-eco-green/10",
                status === 'running' && "bg-eco-green/20 animate-pulse",
                status === 'pending' && "bg-secondary/50"
              )}
            >
              <div className={cn(
                "p-2 rounded-lg transition-colors duration-300",
                status === 'completed' && "bg-eco-green text-primary-foreground",
                status === 'running' && "bg-eco-green/50 text-eco-green",
                status === 'pending' && "bg-muted text-muted-foreground"
              )}>
                <Icon className="w-4 h-4" />
              </div>
              
              <span className={cn(
                "text-sm font-medium transition-colors duration-300",
                status === 'completed' && "text-eco-green",
                status === 'running' && "text-foreground",
                status === 'pending' && "text-muted-foreground"
              )}>
                {step.label}
              </span>
              
              {status === 'completed' && (
                <span className="ml-auto text-xs text-eco-green">✓</span>
              )}
              {status === 'running' && (
                <span className="ml-auto text-xs text-eco-green animate-pulse">...</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
