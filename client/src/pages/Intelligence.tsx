import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Brain, Search, Lightbulb, TrendingUp, Database, Zap, CheckCircle } from "lucide-react";

export default function Intelligence() {
  const [query, setQuery] = useState("");
  const [problem, setProblem] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [solution, setSolution] = useState<string | null>(null);

  const handleSearch = () => {
    // Mock search results
    setResults([
      {
        id: 1,
        title: "Latest AI Model Architectures",
        category: "ai_research",
        relevance: 95,
        source: "https://arxiv.org",
        snippet: "Comprehensive analysis of transformer architectures and emerging AI paradigms...",
      },
      {
        id: 2,
        title: "Market Trend Analysis Q1 2026",
        category: "financial",
        relevance: 90,
        source: "Bloomberg",
        snippet: "Deep dive into financial markets showing bullish trends in AI sector...",
      },
      {
        id: 3,
        title: "Enterprise AI Adoption Strategies",
        category: "business",
        relevance: 88,
        source: "McKinsey",
        snippet: "Best practices for integrating AI into enterprise workflows...",
      },
    ]);
  };

  const handleSolveProblem = () => {
    // Mock AI solution
    setSolution(`## Solution Analysis

**Problem:** ${problem}

**Recommended Approach:**

1. **Immediate Actions:**
   - Gather relevant data from intelligence library
   - Analyze similar cases from historical data
   - Identify key stakeholders and constraints

2. **Strategic Framework:**
   - Apply decision-making framework from leadership research
   - Consider multiple scenarios (best case, worst case, most likely)
   - Identify critical success factors

3. **Implementation Plan:**
   - Break down into actionable steps
   - Assign resources and timeline
   - Set measurable milestones

4. **Risk Mitigation:**
   - Identify potential obstacles
   - Create contingency plans
   - Monitor progress with key metrics

**Confidence Level:** 85%

**Sources:** Leadership research, business intelligence, historical case studies

**Next Steps:** Review this analysis with your team and refine based on specific context.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001a33] via-[#002b4d] to-[#003d1a] text-white">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500/20 to-transparent blur-3xl" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-500/20 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Intelligence & Problem Solver
          </h1>
          <p className="text-xl text-gray-300">
            AI-powered intelligence gathering and autonomous problem solving
          </p>
        </div>

        <Tabs defaultValue="intelligence" className="max-w-7xl mx-auto">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 mb-8 bg-white/5 border border-white/10">
            <TabsTrigger value="intelligence" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              Intelligence Gathering
            </TabsTrigger>
            <TabsTrigger value="solver" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              Problem Solver
            </TabsTrigger>
          </TabsList>

          {/* Intelligence Gathering */}
          <TabsContent value="intelligence">
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2 bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Search className="w-5 h-5 text-green-400" />
                    Search Intelligence Library
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Query our continuously updated knowledge base
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search for AI research, market trends, business strategies..."
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleSearch();
                        }
                      }}
                    />
                    <Button
                      onClick={handleSearch}
                      className="bg-green-500 hover:bg-green-600 text-black"
                    >
                      Search
                    </Button>
                  </div>

                  {results.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-white font-semibold">Search Results</h3>
                      {results.map((result) => (
                        <div
                          key={result.id}
                          className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-white font-medium">{result.title}</h4>
                            <Badge className="bg-green-500/20 border-green-500 text-green-400">
                              {result.relevance}% match
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-300 mb-2">{result.snippet}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-400">
                            <span className="flex items-center gap-1">
                              <Database className="w-3 h-3" />
                              {result.category}
                            </span>
                            <span>{result.source}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {results.length === 0 && query && (
                    <div className="text-center py-8 text-gray-400">
                      <Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Enter a search query to find relevant intelligence</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Stats */}
              <div className="space-y-4">
                <Card className="bg-white/5 border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">Library Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Total Records</span>
                        <span className="text-white font-bold">5,234</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Categories</span>
                        <span className="text-white font-bold">12</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Avg Relevance</span>
                        <span className="text-white font-bold">89%</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Last Updated</span>
                        <span className="text-white font-bold">2 min ago</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">Top Categories</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {[
                      { name: "AI Research", count: 1245, color: "text-blue-400" },
                      { name: "Financial", count: 1089, color: "text-green-400" },
                      { name: "Business", count: 987, color: "text-purple-400" },
                      { name: "Leadership", count: 756, color: "text-yellow-400" },
                      { name: "Technology", count: 1157, color: "text-cyan-400" },
                    ].map((cat) => (
                      <div key={cat.name} className="flex items-center justify-between text-sm">
                        <span className={cat.color}>{cat.name}</span>
                        <span className="text-gray-400">{cat.count}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Problem Solver */}
          <TabsContent value="solver">
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2 bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                    AI Problem Solver
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Describe your problem and get AI-powered solutions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-white text-sm mb-2 block">
                      Describe Your Problem or Challenge
                    </label>
                    <Textarea
                      value={problem}
                      onChange={(e) => setProblem(e.target.value)}
                      placeholder="Example: We need to increase customer retention by 20% in the next quarter while reducing support costs..."
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                      rows={6}
                    />
                  </div>

                  <Button
                    onClick={handleSolveProblem}
                    disabled={!problem}
                    className="w-full bg-green-500 hover:bg-green-600 text-black text-lg py-6"
                  >
                    <Brain className="w-5 h-5 mr-2" />
                    Analyze & Solve
                  </Button>

                  {solution && (
                    <div className="p-6 bg-white/5 rounded-lg border border-green-500/20">
                      <div className="flex items-center gap-2 mb-4">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <h3 className="text-white font-semibold">Solution Generated</h3>
                      </div>
                      <div className="prose prose-invert max-w-none">
                        <pre className="whitespace-pre-wrap text-sm text-gray-300 font-sans">
                          {solution}
                        </pre>
                      </div>
                    </div>
                  )}

                  {!solution && (
                    <div className="text-center py-12 text-gray-400">
                      <Brain className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg mb-2">AI Problem Solver Ready</p>
                      <p className="text-sm">
                        Describe any business problem, strategic challenge, or decision you're facing
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* How It Works */}
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white text-sm">How It Works</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-400 font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1">Analyze</h4>
                      <p className="text-xs text-gray-400">
                        AI analyzes your problem using intelligence library
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-green-400 font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1">Research</h4>
                      <p className="text-xs text-gray-400">
                        Searches historical cases and best practices
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 border-2 border-purple-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-purple-400 font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1">Generate</h4>
                      <p className="text-xs text-gray-400">
                        Creates actionable solution framework
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-yellow-500/20 border-2 border-yellow-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-yellow-400 font-bold text-sm">4</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1">Refine</h4>
                      <p className="text-xs text-gray-400">
                        Iterates based on your feedback
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
