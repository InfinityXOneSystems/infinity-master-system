
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Brain, Search, Lightbulb, TrendingUp, Database, Zap, CheckCircle } from "lucide-react";

// Floating particles component
const Particles = () => {
  const particles = Array.from({ length: 30 });
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-cyan-500/50"
          initial={{ 
            x: Math.random() * 100 + 'vw',
            y: Math.random() * 100 + 'vh',
            scale: Math.random() * 0.5 + 0.5,
            opacity: Math.random() * 0.5,
          }}
          animate={{ 
            x: Math.random() * 100 + 'vw',
            y: Math.random() * 100 + 'vh',
          }}
          transition={{
            duration: Math.random() * 20 + 20,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'linear'
          }}
          style={{ 
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
          }}
        />
      ))}
    </div>
  );
};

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
    setSolution(`## Solution Analysis\n\n**Problem:** ${problem}\n\n**Recommended Approach:**\n\n1. **Immediate Actions:**\n   - Gather relevant data from intelligence library\n   - Analyze similar cases from historical data\n   - Identify key stakeholders and constraints\n\n2. **Strategic Framework:**\n   - Apply decision-making framework from leadership research\n   - Consider multiple scenarios (best case, worst case, most likely)\n   - Identify critical success factors\n\n3. **Implementation Plan:**\n   - Break down into actionable steps\n   - Assign resources and timeline\n   - Set measurable milestones\n\n4. **Risk Mitigation:**\n   - Identify potential obstacles\n   - Create contingency plans\n   - Monitor progress with key metrics\n\n**Confidence Level:** 85%\n\n**Sources:** Leadership research, business intelligence, historical case studies\n\n**Next Steps:** Review this analysis with your team and refine based on specific context.`);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-[#9D4EDD]/20 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-0 w-1/2 h-full bg-gradient-to-tl from-[#00E5FF]/20 via-transparent to-transparent blur-3xl" />
        <Particles />
      </div>

      <motion.div 
        className="relative z-10 container mx-auto px-4 py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 
            className="text-5xl font-bold bg-gradient-to-r from-[#00E5FF] to-[#FF1493] bg-clip-text text-transparent mb-4"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Intelligence & Problem Solver
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-400"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            AI-powered intelligence gathering and autonomous problem solving
          </motion.p>
        </div>

        <Tabs defaultValue="intelligence" className="max-w-7xl mx-auto">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 mb-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-1">
            <TabsTrigger value="intelligence" className="data-[state=active]:bg-gradient-to-r from-[#00E5FF]/80 to-[#00FF41]/80 data-[state=active]:text-black data-[state=active]:shadow-lg data-[state=active]:shadow-[#00E5FF]/20 rounded-xl transition-all duration-300">
              Intelligence Gathering
            </TabsTrigger>
            <TabsTrigger value="solver" className="data-[state=active]:bg-gradient-to-r from-[#FFD700]/80 to-[#FF6B35]/80 data-[state=active]:text-black data-[state=active]:shadow-lg data-[state=active]:shadow-[#FFD700]/20 rounded-xl transition-all duration-300">
              Problem Solver
            </TabsTrigger>
          </TabsList>

          {/* Intelligence Gathering */}
          <TabsContent value="intelligence">
            <motion.div 
              className="grid gap-8 lg:grid-cols-3"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div className="lg:col-span-2" variants={itemVariants}>
                <Card className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg shadow-[#00E5FF]/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#00FF41] bg-clip-text text-transparent text-2xl">
                      <Search className="w-6 h-6 text-[#00E5FF]" />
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
                        className="bg-black/50 border-white/10 text-white placeholder:text-gray-500 rounded-lg focus:ring-2 focus:ring-[#00E5FF] transition-all"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleSearch();
                          }
                        }}
                      />
                      <Button
                        onClick={handleSearch}
                        className="bg-gradient-to-r from-[#00E5FF] to-[#00FF41] text-black font-bold rounded-lg hover:scale-105 transition-transform duration-300 shadow-md shadow-[#00E5FF]/30"
                      >
                        Search
                      </Button>
                    </div>

                    {results.length > 0 && (
                      <motion.div className="space-y-3 pt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <h3 className="font-semibold text-lg bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Search Results</h3>
                        {results.map((result, index) => (
                          <motion.div
                            key={result.id}
                            className="p-4 bg-black/30 rounded-2xl border border-white/10 hover:bg-white/5 hover:border-[#00E5FF] transition-all duration-300 shadow-md"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-medium text-white">{result.title}</h4>
                              <Badge className="bg-[#00FF41]/20 border border-[#00FF41]/50 text-[#00FF41] rounded-md">
                                {result.relevance}% match
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-300 mb-2">{result.snippet}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-400">
                              <span className="flex items-center gap-1">
                                <Database className="w-3 h-3 text-[#9D4EDD]" />
                                {result.category}
                              </span>
                              <span>{result.source}</span>
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Stats */}
              <motion.div className="space-y-6" variants={itemVariants}>
                <Card className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg shadow-[#9D4EDD]/10">
                  <CardHeader>
                    <CardTitle className="text-lg bg-gradient-to-r from-[#9D4EDD] to-pink-500 bg-clip-text text-transparent">Library Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[ 
                      {label: 'Total Records', value: '5,234'},
                      {label: 'Categories', value: '12'},
                      {label: 'Avg Relevance', value: '89%'},
                      {label: 'Last Updated', value: '2 min ago'}
                    ].map(stat => (
                      <div key={stat.label} className="flex justify-between text-sm mb-1 border-b border-white/5 pb-1">
                        <span className="text-gray-400">{stat.label}</span>
                        <span className="text-white font-bold">{stat.value}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg shadow-[#FFD700]/10">
                  <CardHeader>
                    <CardTitle className="text-lg bg-gradient-to-r from-[#FFD700] to-orange-500 bg-clip-text text-transparent">Top Categories</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {[
                      { name: "AI Research", count: 1245, color: "text-[#00E5FF]" },
                      { name: "Financial", count: 1089, color: "text-[#00FF41]" },
                      { name: "Business", count: 987, color: "text-[#9D4EDD]" },
                      { name: "Leadership", count: 756, color: "text-[#FFD700]" },
                      { name: "Technology", count: 1157, color: "text-[#FF6B35]" },
                    ].map((cat) => (
                      <div key={cat.name} className="flex items-center justify-between text-sm">
                        <span className={cat.color}>{cat.name}</span>
                        <span className="text-gray-400">{cat.count}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          {/* Problem Solver */}
          <TabsContent value="solver">
            <motion.div 
              className="grid gap-8 lg:grid-cols-3"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div className="lg:col-span-2" variants={itemVariants}>
                <Card className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg shadow-[#FFD700]/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-[#FFD700] to-[#FF6B35] bg-clip-text text-transparent text-2xl">
                      <Lightbulb className="w-6 h-6 text-[#FFD700]" />
                      AI Problem Solver
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                      Describe your problem and get AI-powered solutions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm mb-2 block font-semibold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Describe Your Problem or Challenge
                      </label>
                      <Textarea
                        value={problem}
                        onChange={(e) => setProblem(e.target.value)}
                        placeholder="Example: We need to increase customer retention by 20% in the next quarter while reducing support costs..."
                        className="bg-black/50 border-white/10 text-white placeholder:text-gray-500 rounded-lg h-36 focus:ring-2 focus:ring-[#FFD700] transition-all"
                      />
                    </div>
                    <Button
                      onClick={handleSolveProblem}
                      className="w-full bg-gradient-to-r from-[#FFD700] to-[#FF6B35] text-black font-bold rounded-lg hover:scale-105 transition-transform duration-300 shadow-md shadow-[#FFD700]/30"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Generate Solution
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg shadow-[#FF1493]/10 h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-[#FF1493] to-pink-400 bg-clip-text text-transparent text-xl">
                      <CheckCircle className="w-5 h-5 text-[#FF1493]" />
                      Solution Output
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {solution ? (
                      <motion.div 
                        className="prose prose-invert prose-sm text-gray-300"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <pre className="whitespace-pre-wrap bg-transparent p-0 font-sans">{solution}</pre>
                      </motion.div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <Brain className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>Your AI-generated solution will appear here.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
