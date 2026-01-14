import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Loader2, TrendingUp, Globe, MapPin, Building2, Users, 
  Brain, Zap, Target, Activity, BarChart3, Trophy, Sparkles,
  DollarSign, TrendingDown, ArrowUp, ArrowDown
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Streamdown } from "streamdown";

type PredictionCategory = "sports" | "economy" | "trends" | "markets" | "technology" | "society";

interface UniversalPrediction {
  id: number;
  category: PredictionCategory;
  title: string;
  prediction: string;
  confidence: number;
  timeframe: string;
  reasoning: string;
  status: "active" | "completed" | "failed";
  actualOutcome: string | null;
  accuracy: number | null;
  aiAgent: string;
  createdAt: Date;
}

// Floating particles
const FloatingParticles = ({ color }: { color: string }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: color,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            boxShadow: `0 0 10px ${color}`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

// Council Agent Badge
const AgentBadge = ({ agent, color }: { agent: string; color: string }) => {
  return (
    <div 
      className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border"
      style={{
        background: `${color}22`,
        borderColor: `${color}66`,
        color: color,
      }}
    >
      <Brain className="w-3 h-3" />
      {agent}
    </div>
  );
};

export default function Predict() {
  const [selectedCategory, setSelectedCategory] = useState<PredictionCategory>("sports");
  const [liveMetrics, setLiveMetrics] = useState({
    totalPredictions: 1247,
    accuracy: 87.3,
    activePredictions: 23,
  });

  // Fetch predictions
  const { data: predictions, isLoading } = trpc.predictions.list.useQuery({
    category: selectedCategory,
  });

  // Simulate live metrics updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        totalPredictions: prev.totalPredictions + Math.floor(Math.random() * 3),
        accuracy: Math.min(99, Math.max(80, prev.accuracy + (Math.random() - 0.5) * 0.5)),
        activePredictions: Math.max(15, prev.activePredictions + Math.floor((Math.random() - 0.5) * 2)),
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const categories = [
    { 
      id: "sports" as PredictionCategory, 
      name: "Sports", 
      icon: Trophy, 
      color: "#3B82F6",
      agent: "Scout",
      description: "Game outcomes, player performance, championship predictions"
    },
    { 
      id: "economy" as PredictionCategory, 
      name: "Economy", 
      icon: TrendingUp, 
      color: "#10B981",
      agent: "Analyst",
      description: "GDP growth, inflation rates, market indicators"
    },
    { 
      id: "trends" as PredictionCategory, 
      name: "Trends", 
      icon: Sparkles, 
      color: "#F59E0B",
      agent: "Prophet",
      description: "Social trends, cultural shifts, viral phenomena"
    },
    { 
      id: "markets" as PredictionCategory, 
      name: "Markets", 
      icon: DollarSign, 
      color: "#8B5CF6",
      agent: "Strategist",
      description: "Stock movements, crypto trends, commodity prices"
    },
    { 
      id: "technology" as PredictionCategory, 
      name: "Technology", 
      icon: Zap, 
      color: "#EC4899",
      agent: "Architect",
      description: "Tech innovations, product launches, industry disruption"
    },
    { 
      id: "society" as PredictionCategory, 
      name: "Society", 
      icon: Users, 
      color: "#06B6D4",
      agent: "Philosopher",
      description: "Social movements, demographic shifts, policy changes"
    },
  ];

  const currentCategory = categories.find(c => c.id === selectedCategory);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "#10B981";
    if (confidence >= 60) return "#F59E0B";
    return "#EF4444";
  };

  return (
    <div className="min-h-screen w-full bg-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(139,92,246,0.1)_0%,_transparent_70%)]" />
      <FloatingParticles color={currentCategory?.color || "#8B5CF6"} />

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-white/10 bg-black/40 backdrop-blur-xl sticky top-0 z-20">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                  <Brain className="w-8 h-8 text-purple-400" />
                  Universal Predict
                </h1>
                <p className="text-sm text-white/60 mt-1">
                  AI Council-Powered Predictions • Vertex AI • Gemini Intelligence
                </p>
              </div>
              
              <div className="flex gap-4">
                <div className="px-4 py-2 rounded-xl bg-purple-500/20 border border-purple-500/50">
                  <div className="text-xs text-purple-400">Accuracy</div>
                  <div className="text-lg font-bold text-white">{liveMetrics.accuracy.toFixed(1)}%</div>
                </div>
                <div className="px-4 py-2 rounded-xl bg-blue-500/20 border border-blue-500/50">
                  <div className="text-xs text-blue-400">Active</div>
                  <div className="text-lg font-bold text-white">{liveMetrics.activePredictions}</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Category Selector */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {categories.map((category) => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.id;
              
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-6 rounded-2xl transition-all"
                  style={{
                    background: isSelected ? `${category.color}22` : 'rgba(0, 0, 0, 0.4)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${isSelected ? category.color : 'rgba(255, 255, 255, 0.1)'}`,
                    boxShadow: isSelected ? `0 0 30px ${category.color}44` : 'none',
                  }}
                >
                  <Icon className="w-8 h-8 mx-auto mb-2" style={{ color: category.color }} />
                  <div className="text-white font-medium text-sm">{category.name}</div>
                  <div className="text-white/40 text-xs mt-1">{category.agent}</div>
                </motion.button>
              );
            })}
          </div>

          {/* Category Info */}
          {currentCategory && (
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-6 rounded-2xl"
              style={{
                background: 'rgba(0, 0, 0, 0.4)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${currentCategory.color}33`,
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{currentCategory.name} Predictions</h2>
                  <p className="text-white/60">{currentCategory.description}</p>
                </div>
                <AgentBadge agent={currentCategory.agent} color={currentCategory.color} />
              </div>
            </motion.div>
          )}

          {/* Predictions Grid */}
          <div className="space-y-6">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
              </div>
            ) : predictions && predictions.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {predictions.map((pred, index) => (
                  <motion.div
                    key={pred.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-6 rounded-2xl"
                    style={{
                      background: 'rgba(0, 0, 0, 0.4)',
                      backdropFilter: 'blur(20px)',
                      border: `1px solid ${getConfidenceColor(pred.confidence)}33`,
                      boxShadow: `0 0 20px ${getConfidenceColor(pred.confidence)}22`,
                    }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-2">{pred.title}</h3>
                        <AgentBadge agent={pred.aiAgent} color={currentCategory?.color || "#8B5CF6"} />
                      </div>
                      <Badge 
                        className="border"
                        style={{
                          background: `${getConfidenceColor(pred.confidence)}22`,
                          color: getConfidenceColor(pred.confidence),
                          borderColor: `${getConfidenceColor(pred.confidence)}66`,
                        }}
                      >
                        {pred.confidence}% Confidence
                      </Badge>
                    </div>

                    <div className="mb-4 p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="text-sm text-white/60 mb-2">Prediction</div>
                      <div className="text-white font-medium">{pred.prediction}</div>
                    </div>

                    <div className="mb-4">
                      <div className="text-xs text-white/60 mb-2">Confidence Level</div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: getConfidenceColor(pred.confidence) }}
                          initial={{ width: 0 }}
                          animate={{ width: `${pred.confidence}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-xs text-white/60 mb-2">AI Reasoning</div>
                      <div className="text-sm text-white/80">
                        <Streamdown content={pred.reasoning} />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="text-xs text-white/60">
                        Timeframe: {pred.timeframe}
                      </div>
                      <Badge 
                        className={
                          pred.status === 'completed' ? 'bg-green-500/20 text-green-400 border-green-500/50' :
                          pred.status === 'failed' ? 'bg-red-500/20 text-red-400 border-red-500/50' :
                          'bg-blue-500/20 text-blue-400 border-blue-500/50'
                        }
                      >
                        {pred.status}
                      </Badge>
                    </div>

                    {pred.actualOutcome && (
                      <div className="mt-4 p-4 rounded-xl bg-green-500/10 border border-green-500/30">
                        <div className="text-xs text-green-400 mb-1">Actual Outcome</div>
                        <div className="text-sm text-white">{pred.actualOutcome}</div>
                        {pred.accuracy !== null && (
                          <div className="text-xs text-green-400 mt-2">
                            Accuracy: {pred.accuracy}%
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Brain className="w-16 h-16 mx-auto mb-4 text-white/20" />
                <div className="text-white/60 mb-4">
                  No predictions available for {currentCategory?.name}
                </div>
                <Button 
                  className="text-white"
                  style={{ background: currentCategory?.color }}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate New Predictions
                </Button>
              </div>
            )}
          </div>

          {/* Council Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-8 rounded-2xl"
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
            }}
          >
            <div className="text-center">
              <Brain className="w-12 h-12 mx-auto mb-4 text-purple-400" />
              <h3 className="text-2xl font-bold text-white mb-2">Powered by the Council of 10</h3>
              <p className="text-white/60 max-w-2xl mx-auto">
                Our predictions are generated by a council of specialized AI agents, each with unique expertise. 
                They analyze data using Vertex AI and Gemini, combining multiple perspectives for maximum accuracy.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
