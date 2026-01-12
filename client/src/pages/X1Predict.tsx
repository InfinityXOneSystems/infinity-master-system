import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Loader2, TrendingUp, TrendingDown, DollarSign, Trophy, 
  Target, Coins, Award, Star, Zap, ArrowUp, ArrowDown 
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

export default function X1Predict() {
  const { user, isAuthenticated } = useAuth();
  const [selectedAssetType, setSelectedAssetType] = useState<AssetType>("stocks");
  
  // Fetch financial predictions
  const { data: predictions, isLoading } = trpc.x1Predict.list.useQuery({
    assetType: selectedAssetType,
  });
  
  // Fetch user's predictions (paper trading)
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

  const assetTypes = [
    { id: "stocks", name: "Stocks", icon: TrendingUp },
    { id: "crypto", name: "Crypto", icon: Coins },
    { id: "forex", name: "Forex", icon: DollarSign },
    { id: "commodities", name: "Commodities", icon: Target },
  ];

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-400 bg-green-500/20 border-green-500";
    if (confidence >= 60) return "text-yellow-400 bg-yellow-500/20 border-yellow-500";
    return "text-red-400 bg-red-500/20 border-red-500";
  };

  const getPredictionColor = (change: number) => {
    return change > 0 ? "text-green-400" : "text-red-400";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001a33] via-[#002b4d] to-[#003d1a] text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500/20 to-transparent blur-3xl" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-500/20 to-transparent blur-3xl" />
      </div>
      <div className="relative z-10">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                X1 Predict
              </h1>
              <p className="text-sm text-gray-300 mt-1">
                Financial predictions • Paper trading • Earn InfinityCoins
              </p>
            </div>
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">InfinityCoins</div>
                    <div className="text-xl font-bold text-green-400 flex items-center gap-1">
                      <Coins className="w-5 h-5" />
                      {userStats?.totalCoins || 0}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">Win Rate</div>
                    <div className="text-xl font-bold text-green-400">
                      {userStats?.winRate || 0}%
                    </div>
                  </div>
                </>
              ) : (
                <Button asChild variant="default" className="bg-green-500 hover:bg-green-600 text-black">
                  <a href={getLoginUrl()}>Login to Trade</a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Predictions Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Asset Type Selection */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {assetTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <Button
                    key={type.id}
                    variant={selectedAssetType === type.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedAssetType(type.id as AssetType)}
                    className={`flex items-center gap-2 whitespace-nowrap ${
                      selectedAssetType === type.id 
                    ? "bg-green-500 hover:bg-green-600 text-black" 
                    : "border-white/20 text-white hover:bg-white/10"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {type.name}
                  </Button>
                );
              })}
            </div>

            {/* Predictions Grid */}
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-green-400" />
              </div>
            ) : predictions && predictions.length > 0 ? (
              <div className="grid gap-4">
                {predictions.map((prediction: FinancialPrediction) => (
                  <Card key={prediction.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-white flex items-center gap-2">
                            {prediction.symbol}
                            <Badge variant="outline" className="text-xs border-white/20 text-gray-300">
                              {prediction.assetName}
                            </Badge>
                          </CardTitle>
                          <CardDescription className="text-gray-400 text-xs mt-1">
                            {prediction.timeframe}
                          </CardDescription>
                        </div>
                        <Badge className={getConfidenceColor(prediction.confidence)}>
                          {prediction.confidence}% confidence
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {/* Price Info */}
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <div className="text-xs text-gray-400">Current</div>
                            <div className="text-lg font-bold">${prediction.currentPrice.toFixed(2)}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-400">Predicted</div>
                            <div className="text-lg font-bold">${prediction.predictedPrice.toFixed(2)}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-400">Change</div>
                            <div className={`text-lg font-bold flex items-center gap-1 ${getPredictionColor(prediction.predictedChange)}`}>
                              {prediction.predictedChange > 0 ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                              {Math.abs(prediction.predictedChange).toFixed(1)}%
                            </div>
                          </div>
                        </div>

                        {/* Reasoning */}
                        <div>
                          <div className="text-xs text-gray-400 mb-1">AI Analysis:</div>
                          <p className="text-sm text-gray-300">{prediction.reasoning}</p>
                        </div>

                        {/* Action Buttons */}
                        {isAuthenticated && prediction.status === "active" && (
                          <div className="flex gap-2 pt-2">
                            <Button 
                              className="flex-1 bg-green-600 hover:bg-green-700"
                              size="sm"
                            >
                              <TrendingUp className="w-4 h-4 mr-1" />
                              Predict UP
                            </Button>
                            <Button 
                              className="flex-1 bg-red-600 hover:bg-red-700"
                              size="sm"
                            >
                              <TrendingDown className="w-4 h-4 mr-1" />
                              Predict DOWN
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-white/5 border-white/10 py-12">
                <CardContent className="text-center">
                  <Target className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-semibold mb-2">No predictions yet</h3>
                  <p className="text-sm text-gray-400">
                    AI is analyzing {selectedAssetType} to generate predictions.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Leaderboard */}
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-green-400" />
                  Top Predictors
                </CardTitle>
              </CardHeader>
              <CardContent>
                {leaderboard && leaderboard.length > 0 ? (
                  <div className="space-y-3">
                    {leaderboard.slice(0, 10).map((entry: any, index: number) => (
                      <div key={entry.userId} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        index === 0 ? "bg-green-500 text-black" :
                        index === 1 ? "bg-blue-400 text-black" :
                        index === 2 ? "bg-cyan-400 text-black" :
                        "bg-white/10 text-gray-400"
                      }`}>
                            {index + 1}
                          </div>
                          <span className="text-sm text-white">{entry.userName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400">{entry.winRate}%</span>
                          <span className="text-sm font-bold text-green-400 flex items-center gap-1">
                            <Coins className="w-3 h-3" />
                            {entry.totalCoins}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 text-center py-4">
                    Be the first to start predicting!
                  </p>
                )}
              </CardContent>
            </Card>

            {/* User Stats */}
            {isAuthenticated && userStats && (
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Star className="w-5 h-5 text-green-400" />
                    Your Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Total Predictions</span>
                      <span>{userStats.totalPredictions}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Wins</span>
                      <span className="text-green-400">{userStats.wins}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Losses</span>
                      <span className="text-red-400">{userStats.losses}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Win Rate</span>
                      <span className="text-green-400">{userStats.winRate}%</span>
                    </div>
                    <Progress value={userStats.winRate} className="h-2" />
                  </div>
                  <div className="pt-2 border-t border-white/10">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Total Coins Earned</span>
                      <span className="text-lg font-bold text-green-400 flex items-center gap-1">
                        <Coins className="w-4 h-4" />
                        {userStats.totalCoins}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* How It Works */}
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-green-400" />
                  How It Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-gray-300">
                <p>1. AI analyzes financial markets 24/7</p>
                <p>2. Make predictions (paper trading - no real money)</p>
                <p>3. Earn InfinityCoins when you're right</p>
                <p>4. Climb the leaderboard</p>
                <p>5. 80%+ accuracy unlocks real recommendations</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
