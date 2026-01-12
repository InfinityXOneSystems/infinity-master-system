/**
 * Infinity X Platform - Home Page
 * FAANG Enterprise-Grade Landing Page
 * Matches Lead Sniper branding: Dark theme, neon blue/green, glass morphism
 */

import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Brain, 
  Zap, 
  Target,
  TrendingUp,
  Code,
  Wallet,
  Shield,
  Sparkles
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      {/* Animated background grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#0066FF15_1px,transparent_1px),linear-gradient(to_bottom,#00FF0015_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      {/* Hero Section */}
      <div className="relative">
        <div className="container mx-auto px-4 pt-32 pb-20">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            {/* Logo/Brand */}
            <div className="inline-block">
              <h1 className="text-6xl md:text-8xl font-bold">
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text text-transparent">
                  INFINITY X
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-blue-400 font-semibold mt-2">
                AUTONOMOUS INTELLIGENCE PLATFORM
              </p>
            </div>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Elite financial intelligence AI that hunts opportunities while you sleep.
              <span className="text-green-400 font-semibold"> Lead Sniper</span> combined with
              <span className="text-cyan-400 font-semibold"> Workspace Automation</span> and
              <span className="text-blue-400 font-semibold"> Paper Trading</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Link href="/lead-sniper">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-bold text-lg px-8 py-6 shadow-[0_0_30px_rgba(0,255,0,0.3)] hover:shadow-[0_0_50px_rgba(0,255,0,0.5)] transition-all"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  START WITH LEAD SNIPER
                </Button>
              </Link>
              <Link href="/admin">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10 font-bold text-lg px-8 py-6"
                >
                  <Shield className="w-5 h-5 mr-2" />
                  ADMIN CONTROL CENTER
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="relative py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              AUTONOMOUS INTELLIGENCE SUITE
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {/* Lead Sniper */}
            <Link href="/lead-sniper">
              <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-green-500/30 hover:border-green-400 transition-all duration-300 cursor-pointer backdrop-blur-sm hover:shadow-[0_0_30px_rgba(0,255,0,0.2)] p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Lead Sniper</h3>
                  <p className="text-gray-400 mb-4">
                    Elite AI that hunts high-value opportunities 24/7. Confident, slightly arrogant, and backs it up with results.
                  </p>
                  <div className="flex items-center text-green-400 font-semibold">
                    Launch AI →
                  </div>
                </div>
              </Card>
            </Link>

            {/* Admin Panel */}
            <Link href="/admin">
              <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-blue-500/30 hover:border-blue-400 transition-all duration-300 cursor-pointer backdrop-blur-sm hover:shadow-[0_0_30px_rgba(0,102,255,0.2)] p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
                    <Brain className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Admin Control</h3>
                  <p className="text-gray-400 mb-4">
                    BigQuery data viewer, lead predictions, coding agent, GitHub sync, and Google Cloud monitoring.
                  </p>
                  <div className="flex items-center text-blue-400 font-semibold">
                    Open Admin →
                  </div>
                </div>
              </Card>
            </Link>

            {/* Paper Trading */}
            <Link href="/paper-trade">
              <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 cursor-pointer backdrop-blur-sm hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
                    <Wallet className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Paper Trading</h3>
                  <p className="text-gray-400 mb-4">
                    Risk-free crypto trading simulator with real-time prices and AI-powered trading suggestions.
                  </p>
                  <div className="flex items-center text-cyan-400 font-semibold">
                    Start Trading →
                  </div>
                </div>
              </Card>
            </Link>

            {/* Workspace Automation */}
            <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-purple-500/30 hover:border-purple-400 transition-all duration-300 backdrop-blur-sm p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Workspace AI</h3>
                <p className="text-gray-400 mb-4">
                  Google Calendar, Keep, and Drive automation. AI partner that organizes your digital life autonomously.
                </p>
                <div className="flex items-center text-purple-400 font-semibold">
                  Coming Soon
                </div>
              </div>
            </Card>

            {/* Coding Agent */}
            <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-orange-500/30 hover:border-orange-400 transition-all duration-300 backdrop-blur-sm p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center mb-4">
                  <Code className="w-6 h-6 text-orange-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Coding Agent</h3>
                <p className="text-gray-400 mb-4">
                  AI that writes, tests, and deploys production-ready code. Available in Admin panel.
                </p>
                <div className="flex items-center text-orange-400 font-semibold">
                  In Admin →
                </div>
              </div>
            </Card>

            {/* Analytics */}
            <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-yellow-500/30 hover:border-yellow-400 transition-all duration-300 backdrop-blur-sm p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-yellow-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Predictions</h3>
                <p className="text-gray-400 mb-4">
                  AutoML-powered lead scoring, market predictions, and opportunity forecasting from BigQuery data.
                </p>
                <div className="flex items-center text-yellow-400 font-semibold">
                  In Admin →
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative py-20 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-400 mb-2">24/7</div>
              <div className="text-gray-400">Autonomous Operation</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">110%</div>
              <div className="text-gray-400">FAANG Standard</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">∞</div>
              <div className="text-gray-400">Intelligence Scale</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-purple-400 mb-2">AI</div>
              <div className="text-gray-400">Powered Everything</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative py-12 border-t border-white/5">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500">
            © 2026 Infinity X AI. Autonomous Intelligence Platform.
          </p>
        </div>
      </div>
    </div>
  );
}
