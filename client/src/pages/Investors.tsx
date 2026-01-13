import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, TrendingUp, Map, Brain, Sparkles, Shield, Crown, Phone, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Trade {
  id: number;
  timestamp: string;
  action: string;
  asset: string;
  entry?: string;
  exit?: string;
  current?: string;
  roi: string;
  reasoning: string;
  confidence: number;
  status: string;
}

interface LogEntry {
  agent: string;
  message: string;
  priority: string;
  category: string;
}

const InvestorsPage = () => {
  const [accessCode, setAccessCode] = useState('');
  const [accessLevel, setAccessLevel] = useState<'none' | 'observer' | 'partner' | 'sovereign'>('none');
  const [isValidating, setIsValidating] = useState(false);
  const [liveFeeds, setLiveFeeds] = useState<(LogEntry & { id: number; timestamp: string })[]>([]);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [logIndex, setLogIndex] = useState(0);
  const [allLogs, setAllLogs] = useState<LogEntry[]>([]);

  // Load simulation data
  useEffect(() => {
    fetch('/trading_sim.json')
      .then(res => res.json())
      .then(data => setTrades(data.slice(0, 5)))
      .catch(err => console.error('Failed to load trades:', err));

    fetch('/vision_cortex_logs.json')
      .then(res => res.json())
      .then(data => setAllLogs(data))
      .catch(err => console.error('Failed to load logs:', err));
  }, []);

  // Simulate live log feed
  useEffect(() => {
    if (allLogs.length === 0) return;

    const interval = setInterval(() => {
      setLogIndex(prev => (prev + 1) % allLogs.length);
      const log = allLogs[logIndex];
      setLiveFeeds(prev => [...prev.slice(-8), {
        ...log,
        id: Date.now(),
        timestamp: new Date().toLocaleTimeString()
      }]);
    }, 2500);

    return () => clearInterval(interval);
  }, [allLogs, logIndex]);

  const validateAccessCode = async () => {
    setIsValidating(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const code = accessCode.toUpperCase();
    if (code.includes('GOLD') || code.includes('SOVEREIGN')) {
      setAccessLevel('sovereign');
    } else if (code.includes('PARTNER')) {
      setAccessLevel('partner');
    } else if (code.includes('OBSERVER')) {
      setAccessLevel('observer');
    } else {
      alert('Invalid access code. Try: INFINITY_GOLD_2026');
    }
    
    setIsValidating(false);
  };

  const calculatePortfolioROI = () => {
    if (trades.length === 0) return '0.0';
    const total = trades.reduce((sum, trade) => {
      const roi = parseFloat(trade.roi.replace('%', '').replace('+', ''));
      return sum + roi;
    }, 0);
    return (total / trades.length).toFixed(1);
  };

  if (accessLevel === 'none') {
    return (
      <div className="min-h-screen w-full bg-black relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(51,153,255,0.1)_0%,_transparent_70%)]" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 w-full max-w-md mx-4"
        >
          <div className="glass-panel p-8 rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(51,153,255,0.2)]">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-[#3399FF]/10 flex items-center justify-center">
                <Lock size={40} className="text-[#3399FF]" />
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-center mb-2 text-white">
              Investor Access
            </h1>
            <p className="text-white/60 text-center mb-8">
              Enter your exclusive access code
            </p>
            
            <div className="space-y-4">
              <motion.input
                type="text"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                placeholder="INFINITY_XXXX_2026"
                className="w-full px-6 py-4 bg-black/40 border border-white/20 rounded-xl text-white text-center text-lg tracking-widest uppercase focus:outline-none focus:border-[#3399FF] transition-all"
                whileFocus={{ scale: 1.02 }}
                onKeyPress={(e) => e.key === 'Enter' && validateAccessCode()}
              />
              
              <Button
                onClick={validateAccessCode}
                disabled={isValidating || !accessCode}
                className="w-full bg-[#3399FF] hover:bg-[#2288EE] text-white py-6 text-lg rounded-xl shadow-[0_0_20px_rgba(51,153,255,0.4)] disabled:opacity-50"
              >
                {isValidating ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles size={20} />
                  </motion.div>
                ) : (
                  'Validate Access'
                )}
              </Button>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white/40 text-sm text-center mb-4">Access Tiers:</p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 text-white/60">
                  <Shield size={14} className="text-white/40" />
                  <span>Observer: View-only data</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <Sparkles size={14} className="text-[#66FF33]" />
                  <span>Partner: Real-time voice interaction</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <Crown size={14} className="text-[#FFD700]" />
                  <span>Sovereign: Full system access</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-black relative overflow-hidden p-4 md:p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(51,153,255,0.05)_0%,_transparent_70%)]" />
      
      {/* Header */}
      <div className="relative z-10 max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Infinity X Intelligence
            </h1>
            <p className="text-white/60">
              Access Level: <span className="text-[#66FF33] font-bold uppercase">{accessLevel}</span>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#66FF33]/10 border border-[#66FF33]/30">
              <div className="w-2 h-2 rounded-full bg-[#66FF33] animate-pulse" />
              <span className="text-[#66FF33] text-sm font-mono">LIVE</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#3399FF]/10 border border-[#3399FF]/30">
              <DollarSign size={16} className="text-[#3399FF]" />
              <span className="text-[#3399FF] text-sm font-mono">+{calculatePortfolioROI()}% AVG ROI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        
        {/* Tile 1: SOL Avatar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1 lg:row-span-2 glass-panel p-6 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(51,153,255,0.1)] relative overflow-hidden"
        >
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#3399FF]/20 border border-[#3399FF]/30">
            <span className="text-[#3399FF] text-xs font-bold">SOL - VP OF COMMUNICATIONS</span>
          </div>
          
          {accessLevel === 'sovereign' && (
            <div className="absolute top-4 right-4">
              <Button
                size="sm"
                className="bg-[#66FF33] hover:bg-[#55EE22] text-black px-4 py-2 rounded-full flex items-center gap-2"
              >
                <Phone size={14} />
                Test AI Call
              </Button>
            </div>
          )}
          
          <div className="mt-12 aspect-[3/4] rounded-2xl bg-gradient-to-b from-[#3399FF]/10 to-transparent border border-white/5 flex items-center justify-center relative overflow-hidden">
            {/* HeyGen Avatar Container */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full bg-gradient-to-b from-[#3399FF]/5 to-black/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-[#3399FF]/20 border-4 border-[#3399FF]/40 flex items-center justify-center">
                    <Sparkles size={48} className="text-[#3399FF]" />
                  </div>
                  <p className="text-white/60 text-sm">SOL Avatar</p>
                  <p className="text-white/40 text-xs mt-1">HeyGen Integration Ready</p>
                </div>
              </div>
            </div>
            
            <div className="absolute bottom-6 left-6 right-6">
              <div className="glass-panel p-4 rounded-xl">
                <p className="text-white text-sm leading-relaxed mb-2">
                  "Good morning. The Prophet has executed 3 high-value trades in the past hour with an average ROI of {calculatePortfolioROI()}%. 
                  Our lead pipeline is operating at 94% efficiency."
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 h-4 bg-[#66FF33] rounded-full"
                        animate={{ scaleY: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                      />
                    ))}
                  </div>
                  <span className="text-[#66FF33] text-xs">ElevenLabs Echo Voice</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tile 2: Prophet's Ledger */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(102,255,51,0.1)]"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={20} className="text-[#66FF33]" />
              <h3 className="text-white font-bold">Prophet's Ledger</h3>
            </div>
            <div className="px-3 py-1 rounded-full bg-[#66FF33]/20">
              <span className="text-[#66FF33] text-xs font-mono">+{calculatePortfolioROI()}% AVG</span>
            </div>
          </div>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {trades.map((trade, i) => (
              <motion.div
                key={trade.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="glass-panel p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                    trade.action === 'BUY' ? 'bg-[#66FF33]/20 text-[#66FF33]' :
                    trade.action === 'SELL' ? 'bg-[#FF6633]/20 text-[#FF6633]' :
                    'bg-[#3399FF]/20 text-[#3399FF]'
                  }`}>
                    {trade.action}
                  </span>
                  <span className="text-[#66FF33] text-sm font-mono font-bold">{trade.roi}</span>
                </div>
                <p className="text-white text-sm font-medium mb-1">{trade.asset}</p>
                <p className="text-white/60 text-xs mb-2">{trade.reasoning}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/40">Entry: {trade.entry}</span>
                  <span className="text-white/60">Confidence: {trade.confidence}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tile 3: Lead Sniper Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-6 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(255,102,51,0.1)]"
        >
          <div className="flex items-center gap-2 mb-4">
            <Map size={20} className="text-[#FF6633]" />
            <h3 className="text-white font-bold">Lead Sniper Heatmap</h3>
          </div>
          
          <div className="aspect-video rounded-xl bg-black/40 border border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF6633]/10 via-transparent to-[#3399FF]/10" />
            
            {/* Animated property markers */}
            {[
              { x: 25, y: 35, city: 'London' },
              { x: 45, y: 55, city: 'Miami' },
              { x: 65, y: 40, city: 'Austin' },
              { x: 35, y: 65, city: 'Phoenix' },
              { x: 55, y: 30, city: 'Seattle' }
            ].map((marker, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
              >
                <motion.div
                  className="w-4 h-4 rounded-full bg-[#FF6633] relative"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.4
                  }}
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-white text-xs whitespace-nowrap bg-black/60 px-2 py-1 rounded">
                    {marker.city}
                  </div>
                </motion.div>
              </motion.div>
            ))}
            
            <div className="absolute bottom-4 left-4 right-4 glass-panel p-3 rounded-lg">
              <p className="text-white text-xs">
                <span className="text-[#FF6633] font-bold">{trades.filter(t => t.status === 'ACTIVE').length} active positions</span> across target markets
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tile 4: Vision Cortex Live Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-1 glass-panel p-6 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(217,70,239,0.1)]"
        >
          <div className="flex items-center gap-2 mb-4">
            <Brain size={20} className="text-[#D946EF]" />
            <h3 className="text-white font-bold">Vision Cortex Live Feed</h3>
          </div>
          
          <div className="space-y-2 max-h-96 overflow-y-auto">
            <AnimatePresence mode="popLayout">
              {liveFeeds.slice(-8).reverse().map((feed) => (
                <motion.div
                  key={feed.id}
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-panel p-3 rounded-lg border border-white/5"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[#D946EF] text-xs font-bold">{feed.agent}</span>
                    <span className="text-white/40 text-xs font-mono">{feed.timestamp}</span>
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed">{feed.message}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      feed.priority === 'high' ? 'bg-[#FF6633]/20 text-[#FF6633]' :
                      feed.priority === 'medium' ? 'bg-[#FFD700]/20 text-[#FFD700]' :
                      'bg-white/10 text-white/60'
                    }`}>
                      {feed.priority}
                    </span>
                    <span className="text-[10px] text-white/40">{feed.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default InvestorsPage;
