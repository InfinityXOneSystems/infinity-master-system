import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Loader2, TrendingUp, Globe, MapPin, Building2, Users } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Streamdown } from "streamdown";

type PredictionLevel = "global" | "national" | "state" | "local";

// Import Prediction type from schema via tRPC
type Prediction = {
  id: number;
  level: PredictionLevel;
  category: string;
  title: string;
  prediction: string;
  confidence: number;
  timeframe: string;
  reasoning: string;
  status: "active" | "completed" | "failed";
  actualOutcome: string | null;
  accuracy: number | null;
  createdAt: Date;
  updatedAt: Date;
};

export default function Predict() {
  const [selectedLevel, setSelectedLevel] = useState<PredictionLevel>("global");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Fetch predictions based on level and category
  const { data: predictions, isLoading } = trpc.predictions.list.useQuery({
    level: selectedLevel,
    category: selectedCategory === "all" ? undefined : selectedCategory,
  });

  const categories = [
    { id: "all", name: "All Categories", icon: Globe },
    { id: "economy", name: "Economy", icon: TrendingUp },
    { id: "technology", name: "Technology", icon: Building2 },
    { id: "society", name: "Society", icon: Users },
    { id: "politics", name: "Politics", icon: MapPin },
  ];

  const levels = [
    { id: "global", name: "Global", description: "Worldwide trends and predictions" },
    { id: "national", name: "National", description: "United States predictions" },
    { id: "state", name: "State", description: "State-level insights" },
    { id: "local", name: "Local", description: "Local community predictions" },
  ];

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-400 bg-green-500/20 border-green-500";
    if (confidence >= 60) return "text-yellow-400 bg-yellow-500/20 border-yellow-500";
    return "text-red-400 bg-red-500/20 border-red-500";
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
                InfinityXAI Predict
              </h1>
              <p className="text-sm text-gray-300 mt-1">
                Universal AI-powered predictions across all levels
              </p>
            </div>
            <Badge variant="outline" className="text-sm border-green-500 text-green-400">
              <TrendingUp className="w-4 h-4 mr-1 text-green-400" />
              Live Predictions
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Level Selection */}
        <Tabs value={selectedLevel} onValueChange={(v) => setSelectedLevel(v as PredictionLevel)} className="mb-8">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto">
            {levels.map((level) => (
              <TabsTrigger key={level.id} value={level.id} className="flex flex-col items-start py-3">
                <span className="font-semibold">{level.name}</span>
                <span className="text-xs text-muted-foreground hidden lg:block">{level.description}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center gap-2 whitespace-nowrap"
              >
                <Icon className="w-4 h-4" />
                {category.name}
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
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {predictions.map((prediction: Prediction) => (
              <Card key={prediction.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline">{prediction.category}</Badge>
                    <Badge className={getConfidenceColor(prediction.confidence)}>
                      {prediction.confidence}% confidence
                    </Badge>
                  </div>
                  <CardTitle className="text-lg text-white">{prediction.title}</CardTitle>
                  <CardDescription className="text-xs text-gray-400">
                    Timeframe: {prediction.timeframe}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-white">Prediction:</h4>
                      <p className="text-sm text-gray-300">{prediction.prediction}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-white">Reasoning:</h4>
                      <div className="text-sm text-gray-300 prose prose-sm max-w-none">
                        <Streamdown>{prediction.reasoning}</Streamdown>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="py-12 bg-white/5 border-white/10">
            <CardContent className="text-center">
              <Globe className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-semibold mb-2 text-white">No predictions yet</h3>
              <p className="text-sm text-gray-300">
                AI is analyzing data to generate predictions for this category.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
      </div>
    </div>
  );
}
