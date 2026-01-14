import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Loader2, TrendingUp, TrendingDown, DollarSign, Trophy, 
  Target, Coins, Award, Star, Zap, ArrowUp, ArrowDown,
  Activity, BarChart3, LineChart, PieChart, Brain
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

type AssetType = "stocks" | "crypto" | "forex" | "commodities";

interface FinancialPrediction {
  id: number;
  assetType: AssetType;
  symbol: string;
  assetName: string;
  currentPrice: number;
  predictedPrice: number;
  predictedChange: number;
  confidence: number;
  timeframe: string;
  reasoning: string;
  accuracy: number | null;
  status: "active" | "completed" | "failed";
}

interface UserPrediction {
  id: number;
  predictionId: number;
  direction: "up" | "down";
  targetPrice: number;
  stakeAmount: number;
  potentialReward: number;
  status: "pending" | "won" | "lost";
}

// Floating particles
const FloatingParticles = ({ color }: { color: string }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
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

// Live chart component
const LiveChart = ({ data, color }: { data: number[], color: string }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;
  
  return (
    <div className="h-24 flex items-end gap-1">
      {data.map((value, i) => {
        const height = range > 0 ? ((value - min) / range) * 100 : 50;
        return (
          <motion.div
            key={i}
            className="flex-1 rounded-t"
            style={{
              background: `linear-gradient(180deg, ${color}, ${color}66)`,
              height: `${height}%`,
              minHeight: '4px',
            }}
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          />
        );
      })}
    </div>
  );
};

export default function X1Predict() {
  const { user, isAuthenticated } = useAuth();
  const [selectedAssetType, setSelectedAssetType] = useState<AssetType>("stocks");
  const [liveData, setLiveData] = useState<number[]>([]);
  
  // Fetch financial predictions
  const { data: predictions, isLoading } = trpc.x1Predict.list.useQuery({
    assetType: selectedAssetType,
  });
  
  // Fetch user's predictions
  const { data: userPredictions } = trpc.x1Predict.myPredictions.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );
  
  // Fetch leaderboard
  const { data: leaderboard } = trpc.x1Predict.leaderboard.useQuery();
  
  // Fetch user stats
  const { data: userStats } = trpc.x1Predict.myStats.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  // Simulate live data
  useEffect(() => {
    const generateData = () => {
      const base = 100;
      return Array.from({ length: 20 }, () => base + (Math.random() - 0.5) * 20);
    };
    setLiveData(generateData());
    
    const interval = setInterval(() => {
      setLiveData(prev => [...prev.slice(1), prev[prev.length - 1] + (Math.random() - 0.5) * 5]);
    }, 2000);
    
    return () => clearInterval(interval);
  }, [selectedAssetType]);

  const assetTypes = [
    { id: "stocks" as AssetType, name: "Stocks", icon: TrendingUp, color: "#3B82F6" },
    { id: "crypto" as AssetType, name: "Crypto", icon: Coins, color: "#8B5CF6" },
    { id: "forex" as AssetType, name: "Forex", icon: DollarSign, color: "#EC4899" },
    { id: "commodities" as AssetType, name: "Commodities", icon: Target, color: "#10B981" },
  ];

  const currentAsset = assetTypes.find(a => a.id === selectedAssetType);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "#10B981";
    if (confidence >= 60) return "#F59E0B";
    return "#EF4444";
  };

  const getPredictionColor = (change: number) => {
    return change > 0 ? "#10B981" : "#EF4444";
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen w-full bg-black relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(139,92,246,0.1)_0%,_transparent_70%)]" />
        <FloatingParticles color="#8B5CF6" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 w-full max-w-md mx-4 p-8 rounded-2xl"
          style={{
            background: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
          }}
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/50">
              <Brain className="w-8 h-8 text-purple-400" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">X1 Predict</h1>
            <p className="text-white/60 text-sm">Login to access AI-powered predictions</p>
          </div>

          <Button asChild className="w-full bg-purple-500 hover:bg-purple-600 text-white">
            <a href={getLoginUrl()}>Login to Continue</a>
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(139,92,246,0.1)_0%,_transparent_70%)]" />
      <FloatingParticles color={currentAsset?.color || "#8B5CF6"} />

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-white/10 bg-black/40 backdrop-blur-xl sticky top-0 z-20">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white">
                  X1 Predict
                </h1>
                <p className="text-sm text-white/60 mt-1">
                  AI-Powered Financial Predictions • Paper Trading • Earn Rewards
                </p>
              </div>
              
              {userStats && (
                <div className="flex gap-4">
                  <div className="px-4 py-2 rounded-xl bg-green-500/20 border border-green-500/50">
                    <div className="text-xs text-green-400">Win Rate</div>
                    <div className="text-lg font-bold text-white">{userStats.winRate}%</div>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-purple-500/20 border border-purple-500/50">
                    <div className="text-xs text-purple-400">Total Predictions</div>
                    <div className="text-lg font-bold text-white">{userStats.totalPredictions}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Asset Type Selector */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {assetTypes.map((asset) => {
              const Icon = asset.icon;
              const isSelected = selectedAssetType === asset.id;
              
              return (
                <motion.button
                  key={asset.id}
                  onClick={() => setSelectedAssetType(asset.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-6 rounded-2xl transition-all"
                  style={{
                    background: isSelected ? `${asset.color}22` : 'rgba(0, 0, 0, 0.4)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${isSelected ? asset.color : 'rgba(255, 255, 255, 0.1)'}`,
                    boxShadow: isSelected ? `0 0 30px ${asset.color}44` : 'none',
                  }}
                >
                  <Icon className="w-8 h-8 mx-auto mb-2" style={{ color: asset.color }} />
                  <div className="text-white font-medium">{asset.name}</div>
                </motion.button>
              );
            })}
          </div>

          {/* Live Market Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-6 rounded-2xl"
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(20px)',
              border: `1px solid ${currentAsset?.color}33`,
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5" style={{ color: currentAsset?.color }} />
                <h2 className="text-xl font-bold text-white">Live Market Data</h2>
              </div>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                <div className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse" />
                Live
              </Badge>
            </div>
            <LiveChart data={liveData} color={currentAsset?.color || "#8B5CF6"} />
          </motion.div>

          <Tabs defaultValue="predictions" className="space-y-6">
            <TabsList className="bg-black/40 border border-white/10 p-1">
              <TabsTrigger value="predictions" className="data-[state=active]:bg-white/10">
                AI Predictions
              </TabsTrigger>
              <TabsTrigger value="portfolio" className="data-[state=active]:bg-white/10">
                My Portfolio
              </TabsTrigger>
              <TabsTrigger value="leaderboard" className="data-[state=active]:bg-white/10">
                Leaderboard
              </TabsTrigger>
            </TabsList>

            <TabsContent value="predictions" className="space-y-4">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
                </div>
              ) : predictions && predictions.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {predictions.map((pred) => (
                    <motion.div
                      key={pred.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-6 rounded-2xl"
                      style={{
                        background: 'rgba(0, 0, 0, 0.4)',
                        backdropFilter: 'blur(20px)',
                        border: `1px solid ${getConfidenceColor(pred.confidence)}33`,
                      }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white">{pred.symbol}</h3>
                          <p className="text-sm text-white/60">{pred.assetName}</p>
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

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="text-xs text-white/60 mb-1">Current</div>
                          <div className="text-lg font-bold text-white">
                            ${pred.currentPrice.toFixed(2)}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-white/60 mb-1">Predicted</div>
                          <div 
                            className="text-lg font-bold flex items-center gap-1"
                            style={{ color: getPredictionColor(pred.predictedChange) }}
                          >
                            ${pred.predictedPrice.toFixed(2)}
                            {pred.predictedChange > 0 ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="text-xs text-white/60 mb-2">Change: {pred.predictedChange > 0 ? '+' : ''}{pred.predictedChange.toFixed(2)}%</div>
                        <Progress 
                          value={Math.abs(pred.predictedChange) * 10} 
                          className="h-2"
                          style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                          }}
                        />
                      </div>

                      <p className="text-sm text-white/80 mb-4">{pred.reasoning}</p>

                      <div className="flex gap-2">
                        <Button 
                          className="flex-1 text-white"
                          style={{ background: '#10B981' }}
                        >
                          Predict Up
                        </Button>
                        <Button 
                          className="flex-1 text-white"
                          style={{ background: '#EF4444' }}
                        >
                          Predict Down
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-white/60">
                  No predictions available for {selectedAssetType}
                </div>
              )}
            </TabsContent>

            <TabsContent value="portfolio">
              <div className="space-y-4">
                {userPredictions && userPredictions.length > 0 ? (
                  userPredictions.map((pred) => (
                    <motion.div
                      key={pred.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-6 rounded-2xl"
                      style={{
                        background: 'rgba(0, 0, 0, 0.4)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-white font-medium">Prediction #{pred.predictionId}</div>
                          <div className="text-sm text-white/60">
                            {pred.direction === 'up' ? '↑ Bullish' : '↓ Bearish'} • Target: ${pred.targetPrice}
                          </div>
                        </div>
                        <Badge
                          className={
                            pred.status === 'won' ? 'bg-green-500/20 text-green-400 border-green-500/50' :
                            pred.status === 'lost' ? 'bg-red-500/20 text-red-400 border-red-500/50' :
                            'bg-yellow-500/20 text-yellow-400 border-yellow-500/50'
                          }
                        >
                          {pred.status}
                        </Badge>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12 text-white/60">
                    No active predictions. Start predicting to build your portfolio!
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="leaderboard">
              <div className="space-y-4">
                {leaderboard && leaderboard.length > 0 ? (
                  leaderboard.map((entry, index) => (
                    <motion.div
                      key={entry.userId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-6 rounded-2xl flex items-center justify-between"
                      style={{
                        background: index < 3 ? `rgba(139, 92, 246, ${0.2 - index * 0.05})` : 'rgba(0, 0, 0, 0.4)',
                        backdropFilter: 'blur(20px)',
                        border: index < 3 ? '1px solid rgba(139, 92, 246, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/50 flex items-center justify-center">
                          <span className="text-white font-bold">#{index + 1}</span>
                        </div>
                        <div>
                          <div className="text-white font-medium">{entry.userName}</div>
                          <div className="text-sm text-white/60">{entry.totalPredictions} predictions</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-bold">{entry.winRate}%</div>
                        <div className="text-xs text-white/60">Win Rate</div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12 text-white/60">
                    No leaderboard data available yet
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
