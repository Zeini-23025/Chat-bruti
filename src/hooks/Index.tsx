import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EcoPlanet } from "@/components/3d/EcoPlanet";
import { AnalysisCard } from "@/components/dashboard/AnalysisCard";
import { PagesList } from "@/components/dashboard/PagesList";
import { OptimizationProgress } from "@/components/dashboard/OptimizationProgress";
import { EcoScore } from "@/components/dashboard/EcoScore";
import { 
  Leaf, 
  Search, 
  Zap, 
  Globe, 
  HardDrive, 
  Network, 
  Image as ImageIcon,
  Code,
  Github
} from "lucide-react";
import { toast } from "sonner";

// Mock data
const mockPages = [
  { url: "/", weight: 2450, requests: 45, score: 42, optimizedWeight: 890, optimizedScore: 85 },
  { url: "/about", weight: 1850, requests: 32, score: 55, optimizedWeight: 720, optimizedScore: 88 },
  { url: "/services", weight: 3200, requests: 58, score: 35, optimizedWeight: 1100, optimizedScore: 78 },
  { url: "/contact", weight: 980, requests: 18, score: 68, optimizedWeight: 420, optimizedScore: 92 },
  { url: "/blog", weight: 4100, requests: 72, score: 28, optimizedWeight: 1450, optimizedScore: 72 },
];

export default function Index() {
  const [url, setUrl] = useState("https://defi-national.fr");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [isOptimized, setIsOptimized] = useState(false);
  const [optimizationStep, setOptimizationStep] = useState(0);
  const [optimizationLevel, setOptimizationLevel] = useState(0);

  // Simulated analysis
  const handleAnalyze = async () => {
    if (!url) {
      toast.error("Veuillez entrer une URL");
      return;
    }
    
    setIsAnalyzing(true);
    setIsOptimized(false);
    setOptimizationLevel(0);
    
    // Simulate analysis time
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setIsAnalyzing(false);
    setHasAnalyzed(true);
    toast.success("Analyse terminée !", {
      description: "5 pages analysées, 12.5 MB de données scannées"
    });
  };

  // Simulated optimization
  const handleOptimize = async () => {
    setIsOptimizing(true);
    setOptimizationStep(0);
    
    for (let i = 0; i < 5; i++) {
      setOptimizationStep(i);
      setOptimizationLevel((i + 1) / 5);
      await new Promise(resolve => setTimeout(resolve, 1200));
    }
    
    setIsOptimizing(false);
    setIsOptimized(true);
    toast.success("Optimisation terminée !", {
      description: "Réduction de 62% du poids total"
    });
  };

  // Calculate totals
  const totalWeight = mockPages.reduce((acc, p) => acc + (isOptimized && p.optimizedWeight ? p.optimizedWeight : p.weight), 0);
  const totalRequests = mockPages.reduce((acc, p) => acc + p.requests, 0);
  const avgScore = Math.round(mockPages.reduce((acc, p) => acc + (isOptimized && p.optimizedScore ? p.optimizedScore : p.score), 0) / mockPages.length);
  
  const beforeWeight = mockPages.reduce((acc, p) => acc + p.weight, 0);
  const weightReduction = isOptimized ? Math.round((1 - totalWeight / beforeWeight) * 100) : 0;

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-eco-green to-eco-leaf flex items-center justify-center shadow-lg shadow-eco-green/30">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg">Green Guardian</h1>
              <p className="text-xs text-muted-foreground">3D Eco Analyzer</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="eco-ghost" size="sm">
              <Github className="w-4 h-4" />
              CLI
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section with 3D Planet */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-eco-green/5 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left: Input & CTA */}
            <div className="space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                  Le médecin{" "}
                  <span className="eco-gradient-text">écologique</span>
                  <br />de votre site web
                </h2>
                <p className="text-muted-foreground text-lg max-w-md">
                  Analysez, optimisez et visualisez l'impact environnemental de votre site en 3D.
                </p>
              </div>
              
              {/* URL Input */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="url"
                    placeholder="https://votre-site.fr"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="pl-11 h-12 bg-card border-border text-foreground"
                  />
                </div>
                <Button 
                  variant="eco" 
                  size="lg"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="min-w-[140px]"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Analyse...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      Analyser
                    </>
                  )}
                </Button>
              </div>
              
              {/* Quick stats when analyzed */}
              {hasAnalyzed && (
                <div className="grid grid-cols-3 gap-3 animate-fade-in">
                  <div className="glass-card rounded-lg p-3 text-center">
                    <p className="text-2xl font-display font-bold text-foreground">{mockPages.length}</p>
                    <p className="text-xs text-muted-foreground">Pages</p>
                  </div>
                  <div className="glass-card rounded-lg p-3 text-center">
                    <p className="text-2xl font-display font-bold text-eco-warning">{(beforeWeight / 1000).toFixed(1)} MB</p>
                    <p className="text-xs text-muted-foreground">Poids total</p>
                  </div>
                  <div className="glass-card rounded-lg p-3 text-center">
                    <p className="text-2xl font-display font-bold text-eco-polluted">{mockPages.reduce((acc, p) => acc + p.score, 0) / mockPages.length | 0}</p>
                    <p className="text-xs text-muted-foreground">Score moyen</p>
                  </div>
                </div>
              )}
              
              {/* Optimize button */}
              {hasAnalyzed && !isOptimized && (
                <Button 
                  variant="eco-outline" 
                  size="xl"
                  onClick={handleOptimize}
                  disabled={isOptimizing}
                  className="w-full animate-fade-in"
                >
                  {isOptimizing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-eco-green/30 border-t-eco-green rounded-full animate-spin" />
                      Optimisation en cours...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      Lancer l'optimisation automatique
                    </>
                  )}
                </Button>
              )}
            </div>
            
            {/* Right: 3D Planet */}
            <div className="h-[400px] lg:h-[500px] relative">
              <div className="absolute inset-0 bg-gradient-radial from-eco-green/10 to-transparent rounded-full blur-3xl" />
              <EcoPlanet optimizationLevel={optimizationLevel} />
              
              {/* Floating labels */}
              {hasAnalyzed && (
                <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs">
                  <span className="glass-card px-3 py-1.5 rounded-full text-muted-foreground">
                    🏭 Avant: Pollué
                  </span>
                  <span className={`glass-card px-3 py-1.5 rounded-full transition-colors duration-500 ${isOptimized ? 'text-eco-green border-eco-green/50' : 'text-muted-foreground'}`}>
                    🌱 Après: Vert
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Section */}
      {hasAnalyzed && (
        <section className="container mx-auto px-4 py-8 animate-fade-in">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column: Stats */}
            <div className="lg:col-span-2 space-y-6">
              {/* Metric Cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <AnalysisCard
                  title="Poids total"
                  value={(totalWeight / 1000).toFixed(1)}
                  unit="MB"
                  icon={HardDrive}
                  trend={isOptimized ? { value: weightReduction, isPositive: true } : undefined}
                  isOptimized={isOptimized}
                />
                <AnalysisCard
                  title="Requêtes HTTP"
                  value={totalRequests}
                  icon={Network}
                  isOptimized={isOptimized}
                />
                <AnalysisCard
                  title="Images"
                  value={isOptimized ? "WebP" : "PNG/JPG"}
                  icon={ImageIcon}
                  isOptimized={isOptimized}
                />
                <AnalysisCard
                  title="Assets"
                  value={isOptimized ? "Minifié" : "Non optimisé"}
                  icon={Code}
                  isOptimized={isOptimized}
                />
              </div>
              
              {/* Pages List */}
              <PagesList pages={mockPages} isOptimized={isOptimized} />
            </div>
            
            {/* Right Column: Score & Progress */}
            <div className="space-y-6">
              <EcoScore score={avgScore} isOptimized={isOptimized} />
              
              {(isOptimizing || isOptimized) && (
                <OptimizationProgress 
                  isRunning={isOptimizing} 
                  currentStep={optimizationStep} 
                />
              )}
              
              {/* CO2 Impact */}
              {isOptimized && (
                <div className="glass-card rounded-xl p-5 border-eco-green/30 animate-fade-in">
                  <h3 className="font-display font-semibold mb-3 flex items-center gap-2">
                    <span className="text-xl">🌍</span>
                    Impact CO₂ estimé
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Avant</span>
                      <span className="text-eco-polluted">2.8g CO₂/visite</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Après</span>
                      <span className="text-eco-green">0.9g CO₂/visite</span>
                    </div>
                    <div className="pt-2 border-t border-border flex justify-between font-medium">
                      <span>Économie annuelle</span>
                      <span className="text-eco-green">~1.2 tonnes CO₂</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-border mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Green Guardian 3D — Défi National 2024</p>
          <p className="mt-1">🌱 Pour un web plus vert</p>
        </div>
      </footer>
    </div>
  );
}
