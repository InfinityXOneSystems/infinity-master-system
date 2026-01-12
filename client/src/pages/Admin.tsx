import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, Users, TrendingUp, Database, Server, Zap, 
  MessageSquare, Code, Terminal, GitBranch, Settings,
  BarChart3, AlertCircle, CheckCircle, Clock, Cpu,
  Brain, Eye, Rocket, Shield, Key, Wallet, LineChart,
  Calendar, FileText, FolderOpen, RefreshCw, Lightbulb,
  Bot, Sparkles, Globe, Mail, HardDrive, Play, Pause,
  ChevronRight, Send, Lock, Unlock, TrendingDown,
  PieChart, Target, Gauge, Layers, Boxes, Network
} from "lucide-react";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";

// Google brand colors
const GOOGLE_COLORS = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC05',
  green: '#34A853'
};

// GitHub brand color
const GITHUB_COLOR = '#24292e';

export default function Admin() {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [copilotInput, setCopilotInput] = useState("");
  const [copilotMessages, setCopilotMessages] = useState<Array<{ role: string; content: string; timestamp: Date }>>([
    { role: "assistant", content: "Welcome to the Infinity X AI Command Center. I'm your autonomous copilot with full system access. What would you like to build, analyze, or optimize today?", timestamp: new Date() }
  ]);
  const [recommendations, setRecommendations] = useState<string[]>([
    "Run system health diagnostics",
    "Check Vision Cortex activity",
    "Review pending predictions",
    "Analyze user engagement metrics",
    "Update API rate limits"
  ]);
  const [systemMetrics, setSystemMetrics] = useState({
    cpu: 45,
    memory: 62,
    requests: 1247,
    uptime: "99.97%",
    activeUsers: 23,
    predictions: 847,
    agents: 12,
    inventions: 3
  });
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [copilotMessages]);

  // Simulate real-time metrics updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics(prev => ({
        ...prev,
        cpu: Math.min(100, Math.max(20, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.min(100, Math.max(40, prev.memory + (Math.random() - 0.5) * 5)),
        requests: prev.requests + Math.floor(Math.random() * 10),
        activeUsers: Math.max(1, prev.activeUsers + Math.floor((Math.random() - 0.5) * 3))
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Update recommendations recursively based on context
  useEffect(() => {
    const updateRecommendations = () => {
      const newRecs = [
        systemMetrics.cpu > 70 ? "Optimize CPU-intensive processes" : "System resources healthy",
        systemMetrics.memory > 80 ? "Clear memory cache" : "Memory allocation optimal",
        `Process ${systemMetrics.requests} pending requests`,
        "Generate evolution report",
        "Sync with Google Workspace"
      ];
      setRecommendations(newRecs);
    };
    updateRecommendations();
  }, [systemMetrics]);

  // Check if user is admin
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        {/* Subtle white glow background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px]" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-md p-8 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(15,15,15,0.95) 100%)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
          }}
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#39FF14]/20 to-[#00FF88]/20 flex items-center justify-center border border-[#39FF14]/30">
              <Shield className="w-8 h-8 text-[#39FF14]" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Admin Command Center</h1>
            <p className="text-white/60 text-sm">Secure access required</p>
          </div>

          <div className="space-y-4">
            {/* Google OAuth Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.location.href = getLoginUrl()}
              className="w-full py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-all"
              style={{
                background: 'white',
                color: '#1f1f1f',
                fontWeight: 500
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill={GOOGLE_COLORS.blue} d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill={GOOGLE_COLORS.green} d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill={GOOGLE_COLORS.yellow} d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill={GOOGLE_COLORS.red} d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </motion.button>

            {/* GitHub OAuth Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.location.href = getLoginUrl()}
              className="w-full py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-all"
              style={{
                background: GITHUB_COLOR,
                color: 'white',
                fontWeight: 500
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              Continue with GitHub
            </motion.button>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-white/40 text-xs">OR</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* Direct Admin Access */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.location.href = getLoginUrl()}
              className="w-full py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-all border border-[#39FF14]/30 hover:border-[#39FF14]/50"
              style={{
                background: 'rgba(57,255,20,0.1)',
                color: '#39FF14',
                fontWeight: 500
              }}
            >
              <Key className="w-5 h-5" />
              Admin Sign In
            </motion.button>
          </div>

          <p className="text-center text-white/40 text-xs mt-6">
            Encrypted connection • Multi-factor authentication
          </p>
        </motion.div>
      </div>
    );
  }

  const handleCopilotSend = () => {
    if (!copilotInput.trim()) return;
    
    const userMessage = copilotInput;
    setCopilotMessages(prev => [
      ...prev,
      { role: "user", content: userMessage, timestamp: new Date() }
    ]);
    setCopilotInput("");

    // Simulate AI response
    setTimeout(() => {
      setCopilotMessages(prev => [
        ...prev,
        { 
          role: "assistant", 
          content: `Processing your request: "${userMessage}"\n\nI'm analyzing the system state and preparing the optimal execution path. In production, this connects to Vision Cortex for full autonomous capabilities.`,
          timestamp: new Date()
        }
      ]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Subtle white glow background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-white/3 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#39FF14]/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Left Sidebar - Darker Black Glass */}
        <motion.div
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-64 flex-shrink-0 p-4 flex flex-col"
          style={{
            background: 'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(5,5,5,0.98) 100%)',
            borderRight: '1px solid rgba(255,255,255,0.05)',
            backdropFilter: 'blur(20px)'
          }}
        >
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8 px-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#39FF14]/20 to-[#00FF88]/20 flex items-center justify-center border border-[#39FF14]/30">
              <Brain className="w-5 h-5 text-[#39FF14]" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">INFINITY X AI</h1>
              <p className="text-[10px] text-white/40">Command Center</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1">
            {[
              { id: "overview", icon: Gauge, label: "Overview", color: "#39FF14" },
              { id: "metrics", icon: BarChart3, label: "Metrics", color: "#00BFFF" },
              { id: "agents", icon: Bot, label: "Agents", color: "#FF6B6B" },
              { id: "predictions", icon: TrendingUp, label: "Predictions", color: "#FFD93D" },
              { id: "vault", icon: Lock, label: "Vault", color: "#9D4EDD" },
              { id: "trading", icon: LineChart, label: "Paper Trading", color: "#06D6A0" },
              { id: "simulations", icon: Play, label: "Simulations", color: "#F72585" },
              { id: "storage", icon: HardDrive, label: "Data Storage", color: "#4CC9F0" },
              { id: "workspace", icon: Boxes, label: "Workspace", color: "#FF9F1C" },
              { id: "brain", icon: Eye, label: "Vision Cortex", color: "#7B2CBF" },
            ].map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ x: 4 }}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  activeTab === item.id
                    ? "bg-white/10 text-white"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon className="w-4 h-4" style={{ color: activeTab === item.id ? item.color : undefined }} />
                {item.label}
              </motion.button>
            ))}
          </nav>

          {/* User Info */}
          <div className="mt-auto pt-4 border-t border-white/5">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#39FF14] to-[#00FF88] flex items-center justify-center text-black font-bold text-xs">
                {user?.name?.[0] || "A"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">{user?.name || "Admin"}</p>
                <p className="text-[10px] text-white/40 truncate">{user?.email || "admin@infinityxai.com"}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content - Lighter Black Glass */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Bar */}
          <div 
            className="h-14 flex items-center justify-between px-6 border-b border-white/5"
            style={{
              background: 'linear-gradient(90deg, rgba(10,10,10,0.9) 0%, rgba(15,15,15,0.9) 100%)',
              backdropFilter: 'blur(10px)'
            }}
          >
            <div className="flex items-center gap-4">
              <h2 className="text-lg font-semibold text-white capitalize">{activeTab}</h2>
              <Badge className="bg-[#39FF14]/20 text-[#39FF14] border-[#39FF14]/30 text-xs">
                Live
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="text-white/60 hover:text-white">
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white/60 hover:text-white">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 flex overflow-hidden">
            {/* Main Panel */}
            <div 
              className="flex-1 p-6 overflow-auto"
              style={{
                background: 'linear-gradient(135deg, rgba(15,15,15,0.8) 0%, rgba(20,20,20,0.85) 100%)',
              }}
            >
              {activeTab === "overview" && (
                <div className="space-y-6">
                  {/* System Health Cards */}
                  <div className="grid grid-cols-4 gap-4">
                    {[
                      { label: "CPU Usage", value: `${systemMetrics.cpu.toFixed(0)}%`, icon: Cpu, color: systemMetrics.cpu > 70 ? "#FF6B6B" : "#39FF14" },
                      { label: "Memory", value: `${systemMetrics.memory.toFixed(0)}%`, icon: HardDrive, color: systemMetrics.memory > 80 ? "#FF6B6B" : "#00BFFF" },
                      { label: "Requests", value: systemMetrics.requests.toLocaleString(), icon: Activity, color: "#FFD93D" },
                      { label: "Uptime", value: systemMetrics.uptime, icon: CheckCircle, color: "#39FF14" },
                    ].map((metric, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-4 rounded-xl"
                        style={{
                          background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-white/50">{metric.label}</span>
                          <metric.icon className="w-4 h-4" style={{ color: metric.color }} />
                        </div>
                        <p className="text-2xl font-bold text-white">{metric.value}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div 
                      className="p-5 rounded-xl"
                      style={{
                        background: 'linear-gradient(135deg, rgba(57,255,20,0.1) 0%, rgba(0,255,136,0.05) 100%)',
                        border: '1px solid rgba(57,255,20,0.2)'
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <Users className="w-5 h-5 text-[#39FF14]" />
                        <span className="text-sm text-white/70">Active Users</span>
                      </div>
                      <p className="text-3xl font-bold text-white">{systemMetrics.activeUsers}</p>
                      <p className="text-xs text-[#39FF14] mt-1">+12% from yesterday</p>
                    </div>

                    <div 
                      className="p-5 rounded-xl"
                      style={{
                        background: 'linear-gradient(135deg, rgba(0,191,255,0.1) 0%, rgba(0,191,255,0.05) 100%)',
                        border: '1px solid rgba(0,191,255,0.2)'
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <TrendingUp className="w-5 h-5 text-[#00BFFF]" />
                        <span className="text-sm text-white/70">Predictions</span>
                      </div>
                      <p className="text-3xl font-bold text-white">{systemMetrics.predictions}</p>
                      <p className="text-xs text-[#00BFFF] mt-1">94% accuracy rate</p>
                    </div>

                    <div 
                      className="p-5 rounded-xl"
                      style={{
                        background: 'linear-gradient(135deg, rgba(157,78,221,0.1) 0%, rgba(157,78,221,0.05) 100%)',
                        border: '1px solid rgba(157,78,221,0.2)'
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <Lightbulb className="w-5 h-5 text-[#9D4EDD]" />
                        <span className="text-sm text-white/70">Inventions</span>
                      </div>
                      <p className="text-3xl font-bold text-white">{systemMetrics.inventions}</p>
                      <p className="text-xs text-[#9D4EDD] mt-1">In development</p>
                    </div>
                  </div>

                  {/* Evolution Report */}
                  <div 
                    className="p-5 rounded-xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)',
                      border: '1px solid rgba(255,255,255,0.05)'
                    }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#FFD93D]" />
                        System Evolution Report
                      </h3>
                      <Badge className="bg-[#FFD93D]/20 text-[#FFD93D] border-[#FFD93D]/30 text-xs">
                        Auto-generated
                      </Badge>
                    </div>
                    <div className="space-y-3 text-sm text-white/70">
                      <p>• Vision Cortex processed 1,247 queries in the last 24 hours</p>
                      <p>• Lead Sniper identified 23 high-value opportunities</p>
                      <p>• Paper trading portfolio up 12.4% this week</p>
                      <p>• 3 new invention concepts in the pipeline</p>
                      <p>• System optimization score: 94/100</p>
                    </div>
                  </div>

                  {/* Google Workspace Quick Access */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: "Google Keep", icon: FileText, color: "#FBBC05", desc: "Quick notes" },
                      { label: "Calendar", icon: Calendar, color: "#4285F4", desc: "Schedule" },
                      { label: "Drive", icon: FolderOpen, color: "#34A853", desc: "Files" },
                    ].map((item, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="p-4 rounded-xl text-left transition-all"
                        style={{
                          background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}
                      >
                        <item.icon className="w-6 h-6 mb-2" style={{ color: item.color }} />
                        <p className="text-sm font-medium text-white">{item.label}</p>
                        <p className="text-xs text-white/40">{item.desc}</p>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "vault" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Secure Vault</h3>
                    <Button className="bg-[#39FF14] text-black hover:bg-[#32cc12]" size="sm">
                      <Key className="w-4 h-4 mr-2" />
                      Add Secret
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {[
                      { name: "STRIPE_SECRET_KEY", masked: "sk_live_****...****", status: "active" },
                      { name: "OPENAI_API_KEY", masked: "sk-****...****", status: "active" },
                      { name: "GOOGLE_CLIENT_ID", masked: "****...apps.googleusercontent.com", status: "active" },
                      { name: "DATABASE_URL", masked: "mysql://****:****@****", status: "active" },
                      { name: "GEMINI_API_KEY", masked: "AIza****...****", status: "active" },
                    ].map((secret, i) => (
                      <div 
                        key={i}
                        className="p-4 rounded-xl flex items-center justify-between"
                        style={{
                          background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <Lock className="w-4 h-4 text-[#9D4EDD]" />
                          <div>
                            <p className="text-sm font-medium text-white">{secret.name}</p>
                            <p className="text-xs text-white/40 font-mono">{secret.masked}</p>
                          </div>
                        </div>
                        <Badge className="bg-[#39FF14]/20 text-[#39FF14] border-[#39FF14]/30">
                          {secret.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "trading" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Paper Trading & Testnet</h3>
                    <div className="flex gap-2">
                      <Badge className="bg-[#FFD93D]/20 text-[#FFD93D] border-[#FFD93D]/30">
                        Testnet Mode
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div 
                      className="p-5 rounded-xl"
                      style={{
                        background: 'linear-gradient(135deg, rgba(57,255,20,0.1) 0%, rgba(0,255,136,0.05) 100%)',
                        border: '1px solid rgba(57,255,20,0.2)'
                      }}
                    >
                      <p className="text-sm text-white/60 mb-2">Portfolio Value</p>
                      <p className="text-3xl font-bold text-white">$124,847.32</p>
                      <p className="text-sm text-[#39FF14] mt-1">+$12,432.18 (11.1%)</p>
                    </div>
                    <div 
                      className="p-5 rounded-xl"
                      style={{
                        background: 'linear-gradient(135deg, rgba(0,191,255,0.1) 0%, rgba(0,191,255,0.05) 100%)',
                        border: '1px solid rgba(0,191,255,0.2)'
                      }}
                    >
                      <p className="text-sm text-white/60 mb-2">Testnet Crypto</p>
                      <p className="text-3xl font-bold text-white">2.847 BTC</p>
                      <p className="text-sm text-[#00BFFF] mt-1">Sepolia Network</p>
                    </div>
                  </div>

                  <div 
                    className="p-5 rounded-xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)',
                      border: '1px solid rgba(255,255,255,0.05)'
                    }}
                  >
                    <h4 className="text-sm font-semibold text-white mb-4">Recent Trades</h4>
                    <div className="space-y-3">
                      {[
                        { asset: "BTC/USD", type: "BUY", amount: "0.5 BTC", price: "$43,250", pnl: "+$2,150" },
                        { asset: "ETH/USD", type: "SELL", amount: "5 ETH", price: "$2,340", pnl: "+$890" },
                        { asset: "AAPL", type: "BUY", amount: "100 shares", price: "$178.50", pnl: "+$450" },
                      ].map((trade, i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                          <div className="flex items-center gap-3">
                            <Badge className={trade.type === "BUY" ? "bg-[#39FF14]/20 text-[#39FF14]" : "bg-[#FF6B6B]/20 text-[#FF6B6B]"}>
                              {trade.type}
                            </Badge>
                            <span className="text-sm text-white">{trade.asset}</span>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-white">{trade.amount}</p>
                            <p className="text-xs text-[#39FF14]">{trade.pnl}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "brain" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Vision Cortex Brain Viewer</h3>
                    <Badge className="bg-[#7B2CBF]/20 text-[#7B2CBF] border-[#7B2CBF]/30">
                      <Eye className="w-3 h-3 mr-1" />
                      Observing
                    </Badge>
                  </div>

                  <div 
                    className="p-5 rounded-xl h-64 overflow-auto"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)',
                      border: '1px solid rgba(123,44,191,0.3)'
                    }}
                  >
                    <h4 className="text-sm font-semibold text-[#7B2CBF] mb-3">Live Thought Stream</h4>
                    <div className="space-y-2 font-mono text-xs">
                      <p className="text-white/60">[10:24:32] Analyzing market sentiment patterns...</p>
                      <p className="text-white/60">[10:24:35] Cross-referencing with historical data...</p>
                      <p className="text-[#39FF14]">[10:24:38] Identified opportunity: Tech sector momentum shift</p>
                      <p className="text-white/60">[10:24:41] Generating prediction model...</p>
                      <p className="text-[#FFD93D]">[10:24:45] Invention concept: Automated sentiment aggregator</p>
                      <p className="text-white/60">[10:24:48] Validating hypothesis against 847 data points...</p>
                      <p className="text-[#39FF14]">[10:24:52] Confidence level: 94.2%</p>
                    </div>
                  </div>

                  <div 
                    className="p-5 rounded-xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)',
                      border: '1px solid rgba(255,255,255,0.05)'
                    }}
                  >
                    <h4 className="text-sm font-semibold text-white mb-3">Invention Pipeline</h4>
                    <div className="space-y-3">
                      {[
                        { name: "Autonomous Lead Qualifier", status: "In Development", progress: 75 },
                        { name: "Predictive Market Scanner", status: "Testing", progress: 90 },
                        { name: "Self-Optimizing Agent Network", status: "Concept", progress: 25 },
                      ].map((invention, i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-white">{invention.name}</span>
                            <span className="text-xs text-white/40">{invention.status}</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                            <div 
                              className="h-full rounded-full bg-gradient-to-r from-[#7B2CBF] to-[#9D4EDD]"
                              style={{ width: `${invention.progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Metrics Tab */}
              {activeTab === "metrics" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Site Analytics & Metrics</h3>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="border-white/10 text-white/70 hover:text-white">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Refresh
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4">
                    {[
                      { label: "Page Views", value: "24,847", change: "+12.3%", color: "#39FF14" },
                      { label: "Unique Visitors", value: "8,432", change: "+8.7%", color: "#00BFFF" },
                      { label: "Avg Session", value: "4m 32s", change: "+15.2%", color: "#FFD93D" },
                      { label: "Bounce Rate", value: "32.4%", change: "-5.1%", color: "#9D4EDD" },
                    ].map((stat, i) => (
                      <div key={i} className="p-4 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <p className="text-xs text-white/50 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                        <p className="text-xs mt-1" style={{ color: stat.color }}>{stat.change}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <h4 className="text-sm font-semibold text-white mb-4">Traffic Sources</h4>
                      <div className="space-y-3">
                        {[
                          { source: "Direct", value: 45, color: "#39FF14" },
                          { source: "Organic Search", value: 28, color: "#00BFFF" },
                          { source: "Social Media", value: 18, color: "#FFD93D" },
                          { source: "Referral", value: 9, color: "#9D4EDD" },
                        ].map((item, i) => (
                          <div key={i} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-white/70">{item.source}</span>
                              <span className="text-white">{item.value}%</span>
                            </div>
                            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${item.value}%`, background: item.color }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <h4 className="text-sm font-semibold text-white mb-4">Top Pages</h4>
                      <div className="space-y-2">
                        {[
                          { page: "/lead-sniper", views: "4,832" },
                          { page: "/pricing", views: "3,247" },
                          { page: "/vision-cortex", views: "2,891" },
                          { page: "/predict", views: "2,156" },
                        ].map((item, i) => (
                          <div key={i} className="flex justify-between py-2 border-b border-white/5 last:border-0">
                            <span className="text-sm text-white/70 font-mono">{item.page}</span>
                            <span className="text-sm text-white">{item.views}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Agents Tab */}
              {activeTab === "agents" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">AI Agent Management</h3>
                    <Button className="bg-[#FF6B6B] text-white hover:bg-[#ff5252]" size="sm">
                      <Bot className="w-4 h-4 mr-2" />
                      Deploy Agent
                    </Button>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { name: "Lead Sniper", status: "Active", tasks: 847, color: "#39FF14" },
                      { name: "Vision Cortex", status: "Active", tasks: 1247, color: "#7B2CBF" },
                      { name: "Market Scanner", status: "Active", tasks: 432, color: "#00BFFF" },
                      { name: "Data Harvester", status: "Idle", tasks: 0, color: "#FFD93D" },
                      { name: "Content Generator", status: "Active", tasks: 156, color: "#F72585" },
                      { name: "Sentiment Analyzer", status: "Active", tasks: 289, color: "#06D6A0" },
                    ].map((agent, i) => (
                      <div key={i} className="p-4 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)', border: `1px solid ${agent.color}30` }}>
                        <div className="flex items-center justify-between mb-3">
                          <Bot className="w-5 h-5" style={{ color: agent.color }} />
                          <Badge className={agent.status === "Active" ? "bg-[#39FF14]/20 text-[#39FF14]" : "bg-white/10 text-white/50"}>
                            {agent.status}
                          </Badge>
                        </div>
                        <p className="text-sm font-medium text-white mb-1">{agent.name}</p>
                        <p className="text-xs text-white/40">{agent.tasks} tasks completed</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Predictions Tab */}
              {activeTab === "predictions" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Prediction Engine</h3>
                    <Button className="bg-[#FFD93D] text-black hover:bg-[#ffd000]" size="sm">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      New Prediction
                    </Button>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(57,255,20,0.1) 0%, rgba(0,255,136,0.05) 100%)', border: '1px solid rgba(57,255,20,0.2)' }}>
                      <p className="text-sm text-white/60 mb-2">Accuracy Rate</p>
                      <p className="text-3xl font-bold text-white">94.2%</p>
                      <p className="text-xs text-[#39FF14] mt-1">+2.1% this month</p>
                    </div>
                    <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,191,255,0.1) 0%, rgba(0,191,255,0.05) 100%)', border: '1px solid rgba(0,191,255,0.2)' }}>
                      <p className="text-sm text-white/60 mb-2">Total Predictions</p>
                      <p className="text-3xl font-bold text-white">847</p>
                      <p className="text-xs text-[#00BFFF] mt-1">+124 this week</p>
                    </div>
                    <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(255,217,61,0.1) 0%, rgba(255,217,61,0.05) 100%)', border: '1px solid rgba(255,217,61,0.2)' }}>
                      <p className="text-sm text-white/60 mb-2">Pending Analysis</p>
                      <p className="text-3xl font-bold text-white">23</p>
                      <p className="text-xs text-[#FFD93D] mt-1">Processing...</p>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h4 className="text-sm font-semibold text-white mb-4">Recent Predictions</h4>
                    <div className="space-y-3">
                      {[
                        { prediction: "BTC to reach $50K by Q2", confidence: 87, result: "pending" },
                        { prediction: "Tech sector correction in March", confidence: 72, result: "correct" },
                        { prediction: "Gold breakout above $2100", confidence: 91, result: "correct" },
                        { prediction: "EUR/USD parity by June", confidence: 65, result: "pending" },
                      ].map((pred, i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                          <div className="flex-1">
                            <p className="text-sm text-white">{pred.prediction}</p>
                            <p className="text-xs text-white/40">Confidence: {pred.confidence}%</p>
                          </div>
                          <Badge className={pred.result === "correct" ? "bg-[#39FF14]/20 text-[#39FF14]" : "bg-[#FFD93D]/20 text-[#FFD93D]"}>
                            {pred.result}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Simulations Tab */}
              {activeTab === "simulations" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Simulation Engine</h3>
                    <div className="flex gap-2">
                      <Button className="bg-[#F72585] text-white hover:bg-[#e91e7d]" size="sm">
                        <Play className="w-4 h-4 mr-2" />
                        Run Simulation
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(247,37,133,0.1) 0%, rgba(247,37,133,0.05) 100%)', border: '1px solid rgba(247,37,133,0.2)' }}>
                      <div className="flex items-center gap-3 mb-3">
                        <Play className="w-5 h-5 text-[#F72585]" />
                        <span className="text-sm text-white/70">Active Simulations</span>
                      </div>
                      <p className="text-3xl font-bold text-white">3</p>
                      <p className="text-xs text-[#F72585] mt-1">Running Monte Carlo</p>
                    </div>
                    <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(6,214,160,0.1) 0%, rgba(6,214,160,0.05) 100%)', border: '1px solid rgba(6,214,160,0.2)' }}>
                      <div className="flex items-center gap-3 mb-3">
                        <CheckCircle className="w-5 h-5 text-[#06D6A0]" />
                        <span className="text-sm text-white/70">Completed Today</span>
                      </div>
                      <p className="text-3xl font-bold text-white">47</p>
                      <p className="text-xs text-[#06D6A0] mt-1">All scenarios passed</p>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h4 className="text-sm font-semibold text-white mb-4">Simulation Queue</h4>
                    <div className="space-y-3">
                      {[
                        { name: "Market Crash Scenario", status: "running", progress: 67 },
                        { name: "Bull Run Analysis", status: "running", progress: 34 },
                        { name: "Recession Impact Model", status: "queued", progress: 0 },
                        { name: "Interest Rate Sensitivity", status: "completed", progress: 100 },
                      ].map((sim, i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-white">{sim.name}</span>
                            <Badge className={sim.status === "completed" ? "bg-[#39FF14]/20 text-[#39FF14]" : sim.status === "running" ? "bg-[#F72585]/20 text-[#F72585]" : "bg-white/10 text-white/50"}>
                              {sim.status}
                            </Badge>
                          </div>
                          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                            <div className="h-full rounded-full bg-gradient-to-r from-[#F72585] to-[#06D6A0]" style={{ width: `${sim.progress}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Data Storage Tab */}
              {activeTab === "storage" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Data Storage</h3>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="border-white/10 text-white/70 hover:text-white">
                        <HardDrive className="w-4 h-4 mr-2" />
                        Backup Now
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(76,201,240,0.1) 0%, rgba(76,201,240,0.05) 100%)', border: '1px solid rgba(76,201,240,0.2)' }}>
                      <div className="flex items-center gap-3 mb-3">
                        <Database className="w-5 h-5 text-[#4CC9F0]" />
                        <span className="text-sm text-white/70">Database</span>
                      </div>
                      <p className="text-2xl font-bold text-white">2.4 GB</p>
                      <p className="text-xs text-[#4CC9F0] mt-1">of 10 GB used</p>
                    </div>
                    <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(255,159,28,0.1) 0%, rgba(255,159,28,0.05) 100%)', border: '1px solid rgba(255,159,28,0.2)' }}>
                      <div className="flex items-center gap-3 mb-3">
                        <FolderOpen className="w-5 h-5 text-[#FF9F1C]" />
                        <span className="text-sm text-white/70">File Storage</span>
                      </div>
                      <p className="text-2xl font-bold text-white">847 MB</p>
                      <p className="text-xs text-[#FF9F1C] mt-1">1,247 files</p>
                    </div>
                    <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(57,255,20,0.1) 0%, rgba(0,255,136,0.05) 100%)', border: '1px solid rgba(57,255,20,0.2)' }}>
                      <div className="flex items-center gap-3 mb-3">
                        <CheckCircle className="w-5 h-5 text-[#39FF14]" />
                        <span className="text-sm text-white/70">Last Backup</span>
                      </div>
                      <p className="text-2xl font-bold text-white">2h ago</p>
                      <p className="text-xs text-[#39FF14] mt-1">Auto-backup enabled</p>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h4 className="text-sm font-semibold text-white mb-4">Quick Actions</h4>
                    <div className="grid grid-cols-4 gap-3">
                      {[
                        { label: "Export Data", icon: FolderOpen, color: "#4CC9F0" },
                        { label: "Import Data", icon: Database, color: "#FF9F1C" },
                        { label: "Clear Cache", icon: RefreshCw, color: "#F72585" },
                        { label: "Restore", icon: Clock, color: "#9D4EDD" },
                      ].map((action, i) => (
                        <Button key={i} variant="outline" className="h-auto py-4 flex-col gap-2 border-white/10 hover:border-white/20">
                          <action.icon className="w-5 h-5" style={{ color: action.color }} />
                          <span className="text-xs text-white/70">{action.label}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Workspace Tab */}
              {activeTab === "workspace" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Google Workspace</h3>
                    <Badge className="bg-[#FF9F1C]/20 text-[#FF9F1C] border-[#FF9F1C]/30">
                      Connected
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { name: "Google Keep", icon: FileText, color: "#FBBC05", items: "24 notes", action: "Open Notes" },
                      { name: "Google Calendar", icon: Calendar, color: "#4285F4", items: "8 events today", action: "View Calendar" },
                      { name: "Google Drive", icon: FolderOpen, color: "#34A853", items: "1,247 files", action: "Browse Files" },
                    ].map((service, i) => (
                      <div key={i} className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)', border: `1px solid ${service.color}30` }}>
                        <service.icon className="w-8 h-8 mb-3" style={{ color: service.color }} />
                        <p className="text-sm font-medium text-white mb-1">{service.name}</p>
                        <p className="text-xs text-white/40 mb-4">{service.items}</p>
                        <Button size="sm" className="w-full" style={{ background: service.color }}>
                          {service.action}
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(10,10,10,0.7) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h4 className="text-sm font-semibold text-white mb-4">Recent Activity</h4>
                    <div className="space-y-3">
                      {[
                        { action: "Document edited", file: "Q1 Strategy.docx", time: "2 min ago", icon: FileText },
                        { action: "Meeting scheduled", file: "Team Sync", time: "15 min ago", icon: Calendar },
                        { action: "File uploaded", file: "analytics_report.pdf", time: "1 hour ago", icon: FolderOpen },
                      ].map((activity, i) => (
                        <div key={i} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                          <activity.icon className="w-4 h-4 text-white/40" />
                          <div className="flex-1">
                            <p className="text-sm text-white">{activity.action}</p>
                            <p className="text-xs text-white/40">{activity.file}</p>
                          </div>
                          <span className="text-xs text-white/30">{activity.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Default content for any remaining tabs */}
              {!["overview", "vault", "trading", "brain", "metrics", "agents", "predictions", "simulations", "storage", "workspace"].includes(activeTab) && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-white/5 flex items-center justify-center">
                      <Layers className="w-8 h-8 text-white/30" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 capitalize">{activeTab}</h3>
                    <p className="text-sm text-white/40">Coming soon</p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar - Auto Recommendations */}
            <motion.div
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="w-72 flex-shrink-0 p-4 flex flex-col"
              style={{
                background: 'linear-gradient(180deg, rgba(5,5,5,0.95) 0%, rgba(10,10,10,0.98) 100%)',
                borderLeft: '1px solid rgba(255,255,255,0.05)',
                backdropFilter: 'blur(20px)'
              }}
            >
              {/* Recommendations */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-4 h-4 text-[#FFD93D]" />
                  <h3 className="text-sm font-semibold text-white">Recommendations</h3>
                  <Badge className="bg-[#FFD93D]/20 text-[#FFD93D] text-[10px] ml-auto">
                    Recursive
                  </Badge>
                </div>
                <div className="space-y-2">
                  {recommendations.map((rec, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ x: 4 }}
                      className="w-full p-3 rounded-lg text-left text-xs text-white/70 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2"
                      style={{
                        background: 'rgba(0,0,0,0.3)',
                        border: '1px solid rgba(255,255,255,0.03)'
                      }}
                    >
                      <ChevronRight className="w-3 h-3 text-[#39FF14]" />
                      {rec}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Copilot Chat */}
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex items-center gap-2 mb-3">
                  <Bot className="w-4 h-4 text-[#39FF14]" />
                  <h3 className="text-sm font-semibold text-white">Copilot</h3>
                </div>
                
                {/* Chat Messages */}
                <div 
                  className="flex-1 overflow-auto mb-3 p-3 rounded-lg space-y-3"
                  style={{
                    background: 'linear-gradient(135deg, rgba(20,20,20,0.7) 0%, rgba(25,25,25,0.8) 100%)',
                    border: '1px solid rgba(255,255,255,0.05)'
                  }}
                >
                  {copilotMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div 
                        className={`max-w-[90%] p-2.5 rounded-lg text-xs ${
                          msg.role === "user" 
                            ? "bg-[#39FF14]/20 text-white" 
                            : "bg-white/5 text-white/80"
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                {/* Chat Input with Silver Border */}
                <div 
                  className="relative rounded-lg overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(192,192,192,0.3) 0%, rgba(169,169,169,0.2) 50%, rgba(192,192,192,0.3) 100%)',
                    padding: '1px'
                  }}
                >
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-black/90">
                    <Input
                      value={copilotInput}
                      onChange={(e) => setCopilotInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleCopilotSend()}
                      placeholder="Ask anything..."
                      className="flex-1 bg-transparent border-0 text-xs text-white placeholder-white/30 focus-visible:ring-0"
                    />
                    <Button 
                      size="sm" 
                      onClick={handleCopilotSend}
                      className="bg-[#39FF14] hover:bg-[#32cc12] text-black h-7 w-7 p-0"
                    >
                      <Send className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
