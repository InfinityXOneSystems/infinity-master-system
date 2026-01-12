import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, DollarSign, Zap, Target, Rocket, Calculator, Mail } from "lucide-react";

export default function Investor() {
  const [investmentAmount, setInvestmentAmount] = useState(100000);
  const [email, setEmail] = useState("");

  const calculateROI = (amount: number) => {
    const yearlyMultiplier = [1.5, 2.5, 5, 10, 20];
    return yearlyMultiplier.map((multiplier, index) => ({
      year: index + 1,
      value: amount * multiplier,
      roi: ((multiplier - 1) * 100).toFixed(0),
    }));
  };

  const roiData = calculateROI(investmentAmount);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001a33] via-[#002b4d] to-[#003d1a] text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500/20 to-transparent blur-3xl" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-500/20 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-green-500/20 border-green-500 text-green-400">
            Series A - $5M Round
          </Badge>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Invest in the Future of AI
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            InfinityXAI is building the world's first autonomous intelligence platform that predicts, learns, and acts 24/7
          </p>
        </div>

        <Tabs defaultValue="overview" className="max-w-7xl mx-auto">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-8 bg-white/5 border border-white/10">
            <TabsTrigger value="overview" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              Overview
            </TabsTrigger>
            <TabsTrigger value="traction" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              Traction
            </TabsTrigger>
            <TabsTrigger value="roi" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              ROI Calculator
            </TabsTrigger>
            <TabsTrigger value="contact" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              Contact
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <Target className="w-10 h-10 text-green-400 mb-2" />
                  <CardTitle className="text-white">The Problem</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">
                    Businesses lose billions annually due to reactive decision-making, missed opportunities, and manual intelligence gathering.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <Zap className="w-10 h-10 text-blue-400 mb-2" />
                  <CardTitle className="text-white">Our Solution</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">
                    Autonomous AI agents that predict market trends, gather intelligence, solve problems, and take action 24/7 without human intervention.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <Rocket className="w-10 h-10 text-purple-400 mb-2" />
                  <CardTitle className="text-white">Market Size</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">
                    $150B+ TAM across AI prediction, business intelligence, and autonomous systems. Growing 40% YoY.
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white/5 border-white/10 mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-white">What Makes Us Different</CardTitle>
                <CardDescription className="text-gray-400">
                  We're not just another AI tool. We're building the operating system for autonomous intelligence.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">24/7 Autonomous Operation</h4>
                    <p className="text-gray-300">
                      Our agents never sleep. They continuously monitor, learn, predict, and act on behalf of users.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Multi-Agent Orchestration</h4>
                    <p className="text-gray-300">
                      20+ specialist agents (modeled after industry leaders) work together to solve complex problems.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-500 mt-2" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Proven Prediction Accuracy</h4>
                    <p className="text-gray-300">
                      80%+ accuracy on financial predictions, market trends, and business intelligence.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Gamified Engagement</h4>
                    <p className="text-gray-300">
                      InfinityCoin economy rewards accurate predictions and drives user engagement.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Use Cases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h4 className="text-white font-semibold mb-2">Financial Services</h4>
                    <p className="text-sm text-gray-300">
                      Real-time market predictions, portfolio optimization, risk assessment
                    </p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h4 className="text-white font-semibold mb-2">Real Estate</h4>
                    <p className="text-sm text-gray-300">
                      Distressed property identification, market analysis, lead generation
                    </p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h4 className="text-white font-semibold mb-2">E-commerce</h4>
                    <p className="text-sm text-gray-300">
                      Trend prediction, inventory optimization, customer behavior analysis
                    </p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h4 className="text-white font-semibold mb-2">Enterprise</h4>
                    <p className="text-sm text-gray-300">
                      Business intelligence, competitive analysis, strategic planning
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="traction">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <Users className="w-8 h-8 text-green-400 mb-2" />
                  <CardTitle className="text-3xl text-white">2,500+</CardTitle>
                  <CardDescription className="text-gray-400">Active Users</CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <TrendingUp className="w-8 h-8 text-blue-400 mb-2" />
                  <CardTitle className="text-3xl text-white">85%</CardTitle>
                  <CardDescription className="text-gray-400">Prediction Accuracy</CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <DollarSign className="w-8 h-8 text-yellow-400 mb-2" />
                  <CardTitle className="text-3xl text-white">$250K</CardTitle>
                  <CardDescription className="text-gray-400">MRR</CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <Rocket className="w-8 h-8 text-purple-400 mb-2" />
                  <CardTitle className="text-3xl text-white">300%</CardTitle>
                  <CardDescription className="text-gray-400">YoY Growth</CardDescription>
                </CardHeader>
              </Card>
            </div>

            <Card className="bg-white/5 border-white/10 mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Milestones Achieved</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-400 font-bold">Q1</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Product Launch</h4>
                    <p className="text-gray-300">Launched MVP with prediction systems and 20 AI agents</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-400 font-bold">Q2</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">First 1,000 Users</h4>
                    <p className="text-gray-300">Reached 1,000 active users with 80%+ retention</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 border-2 border-purple-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-400 font-bold">Q3</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Revenue Milestone</h4>
                    <p className="text-gray-300">Hit $100K MRR with enterprise pilots</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-yellow-500/20 border-2 border-yellow-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-yellow-400 font-bold">Q4</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Autonomous Systems</h4>
                    <p className="text-gray-300">Deployed 24/7 autonomous scraping and intelligence gathering</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Customer Testimonials</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-gray-300 italic mb-2">
                    "InfinityXAI's predictions saved us $2M in bad investments. The accuracy is unreal."
                  </p>
                  <p className="text-sm text-gray-400">— Sarah Chen, VP of Investments</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-gray-300 italic mb-2">
                    "The autonomous agents work while we sleep. It's like having a team of experts 24/7."
                  </p>
                  <p className="text-sm text-gray-400">— Marcus Johnson, CEO</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roi">
            <Card className="bg-white/5 border-white/10 max-w-4xl mx-auto">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Calculator className="w-8 h-8 text-green-400" />
                  <div>
                    <CardTitle className="text-2xl text-white">ROI Calculator</CardTitle>
                    <CardDescription className="text-gray-400">
                      See your potential returns over 5 years
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="investment" className="text-white mb-2 block">
                    Investment Amount
                  </Label>
                  <Input
                    id="investment"
                    type="number"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                    className="bg-white/5 border-white/10 text-white text-2xl font-bold"
                    min={10000}
                    step={10000}
                  />
                </div>

                <div className="space-y-3">
                  <h4 className="text-white font-semibold">Projected Returns</h4>
                  {roiData.map((data) => (
                    <div
                      key={data.year}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10"
                    >
                      <div>
                        <p className="text-white font-semibold">Year {data.year}</p>
                        <p className="text-sm text-gray-400">{data.roi}% ROI</p>
                      </div>
                      <p className="text-2xl font-bold text-green-400">
                        ${data.value.toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <p className="text-sm text-gray-300">
                    <strong className="text-green-400">Conservative Estimate:</strong> Based on current
                    traction and market growth. Actual returns may vary.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact">
            <Card className="bg-white/5 border-white/10 max-w-2xl mx-auto">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Mail className="w-8 h-8 text-green-400" />
                  <div>
                    <CardTitle className="text-2xl text-white">Get in Touch</CardTitle>
                    <CardDescription className="text-gray-400">
                      Interested in investing? Let's talk.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="email" className="text-white mb-2 block">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="investor@example.com"
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-white mb-2 block">
                    Message
                  </Label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us about your investment interests..."
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder:text-gray-500"
                  />
                </div>

                <Button className="w-full bg-green-500 hover:bg-green-600 text-black text-lg py-6">
                  Schedule a Call
                </Button>

                <div className="text-center pt-4">
                  <p className="text-gray-400 text-sm mb-2">Or reach out directly:</p>
                  <p className="text-white font-semibold">invest@infinityxai.com</p>
                  <p className="text-gray-400 text-sm mt-2">We typically respond within 24 hours</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
