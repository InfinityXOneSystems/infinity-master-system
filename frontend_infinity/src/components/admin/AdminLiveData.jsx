
import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, Server, Database, Zap, AlertTriangle, 
  Download, RefreshCw, Cpu, Wifi, TrendingUp, 
  TrendingDown, Globe, Shield, Terminal, Clock,
  ChevronDown, Filter, Play, Pause, FileJson, FileText,
  BrainCircuit as Brain
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';

// --- MOCK DATA GENERATORS ---

const ASSETS = ['BTC', 'ETH', 'SOL', 'ADA', 'DOT', 'XRP', 'LINK', 'AVAX'];
const ACTIONS = ['BUY', 'SELL', 'HOLD'];
const LLM_MODELS = ['GPT-4', 'Claude-3-Opus', 'Gemini-Pro', 'Llama-3'];
const LOG_LEVELS = ['INFO', 'WARN', 'ERROR', 'SUCCESS'];

const generateMarketData = () => {
  return ASSETS.map(asset => ({
    symbol: asset,
    price: Math.random() * 1000 + 10,
    change: (Math.random() * 5 - 2.5).toFixed(2),
    volume: Math.floor(Math.random() * 1000000)
  }));
};

// --- CHART COMPONENT ---
const Sparkline = ({ data, color = "#39FF14", height = 40 }) => {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min;
  
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((val - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width="100%" height={height} viewBox="0 0 100 100" preserveAspectRatio="none" className="overflow-visible">
      <defs>
         <linearGradient id={`grad-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.5" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
         </linearGradient>
      </defs>
      <path d={`M0,100 L0,${100 - ((data[0] - min) / range) * 100} ${points.split(' ').map((p, i) => `L${p}`).join(' ')} L100,100 Z`} fill={`url(#grad-${color})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
};

const MetricCard = ({ label, value, subtext, trend, chartData, color = "green" }) => {
  const colorMap = {
    green: "text-[#39FF14] border-[#39FF14]",
    blue: "text-[#0066FF] border-[#0066FF]",
    red: "text-red-500 border-red-500",
    yellow: "text-yellow-500 border-yellow-500"
  };
  
  const themeColor = colorMap[color].split(" ")[0].replace("text-", ""); // extraction hack for SVGs

  return (
    <div className={`p-4 rounded-xl bg-[#111] border border-white/10 relative overflow-hidden group`}>
       <div className="flex justify-between items-start mb-2 relative z-10">
          <div>
             <div className="text-white/40 text-xs uppercase font-bold tracking-wider">{label}</div>
             <div className="text-2xl font-bold text-white mt-1">{value}</div>
          </div>
          <div className={cn("px-2 py-0.5 rounded text-[10px] font-bold border bg-opacity-10", colorMap[color])}>
             {trend}
          </div>
       </div>
       <div className="text-[10px] text-white/30 font-mono mb-3 relative z-10">{subtext}</div>
       
       {/* Chart */}
       <div className="h-10 w-full opacity-50 group-hover:opacity-100 transition-opacity relative z-10">
          <Sparkline data={chartData} color={color === 'green' ? '#39FF14' : (color === 'blue' ? '#0066FF' : (color === 'red' ? '#EF4444' : '#EAB308'))} />
       </div>

       {/* Background Glow */}
       <div className={`absolute -right-10 -bottom-10 w-32 h-32 bg-${themeColor}/5 blur-3xl rounded-full group-hover:bg-${themeColor}/10 transition-colors`} />
    </div>
  );
};

const AdminLiveData = () => {
  const { toast } = useToast();
  const [isLive, setIsLive] = useState(true);
  
  // -- STATE --
  const [metrics, setMetrics] = useState({
    apiRequests: 0,
    errorRate: 0,
    latency: 0,
    activeUsers: 0
  });

  const [charts, setCharts] = useState({
    requests: Array(20).fill(0),
    latency: Array(20).fill(0),
    errors: Array(20).fill(0)
  });

  const [marketFeed, setMarketFeed] = useState(generateMarketData());
  const [tradeFeed, setTradeFeed] = useState([]);
  const [llmFeed, setLlmFeed] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // -- SIMULATION ENGINE --
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // 1. Update Metrics
      const newRequests = Math.floor(Math.random() * 500) + 1200;
      const newLatency = Math.floor(Math.random() * 50) + 20;
      const newErrorRate = (Math.random() * 0.5).toFixed(2);
      
      setMetrics({
        apiRequests: newRequests,
        latency: newLatency,
        errorRate: newErrorRate,
        activeUsers: Math.floor(Math.random() * 50) + 850
      });

      setCharts(prev => ({
        requests: [...prev.requests.slice(1), newRequests],
        latency: [...prev.latency.slice(1), newLatency],
        errors: [...prev.errors.slice(1), parseFloat(newErrorRate)]
      }));

      // 2. Market Ticker
      setMarketFeed(prev => prev.map(asset => ({
        ...asset,
        price: asset.price * (1 + (Math.random() * 0.02 - 0.01)),
        change: (parseFloat(asset.change) + (Math.random() * 0.2 - 0.1)).toFixed(2)
      })));

      // 3. Trade Feed (Randomly add)
      if (Math.random() > 0.6) {
        const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
        const asset = ASSETS[Math.floor(Math.random() * ASSETS.length)];
        const trade = {
           id: Date.now(),
           time: new Date().toLocaleTimeString(),
           action,
           asset,
           amount: (Math.random() * 2).toFixed(4),
           price: (Math.random() * 3000).toFixed(2),
           status: 'Executed'
        };
        setTradeFeed(prev => [trade, ...prev].slice(0, 8));
      }

      // 4. LLM Feed (Randomly add)
      if (Math.random() > 0.7) {
         const model = LLM_MODELS[Math.floor(Math.random() * LLM_MODELS.length)];
         const tokens = Math.floor(Math.random() * 500) + 50;
         const entry = {
            id: Date.now(),
            timestamp: new Date().toLocaleTimeString(),
            model,
            type: 'Inference',
            tokens,
            latency: Math.floor(Math.random() * 800) + 100,
            status: '200 OK'
         };
         setLlmFeed(prev => [entry, ...prev].slice(0, 6));
      }

      // 5. Alerts (Rare)
      if (Math.random() > 0.98) {
         setAlerts(prev => [{
            id: Date.now(),
            level: 'WARN',
            message: `High latency detected on ${LLM_MODELS[0]} node`,
            time: new Date().toLocaleTimeString()
         }, ...prev].slice(0, 5));
      }

    }, 1000);

    return () => clearInterval(interval);
  }, [isLive]);

  const handleExport = (format) => {
     const data = {
        metrics,
        tradeHistory: tradeFeed,
        llmLogs: llmFeed,
        alerts
     };
     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
     const url = URL.createObjectURL(blob);
     const a = document.createElement('a');
     a.href = url;
     a.download = `live_ops_dump_${Date.now()}.${format}`;
     a.click();
     toast({ title: "Data Exported", description: `Live data snapshot saved as ${format.toUpperCase()}` });
  };

  return (
    <div className="h-full flex flex-col bg-transparent text-white overflow-hidden rounded-tl-2xl border-l-2 border-t-2 border-white/20">
       
       {/* HEADER */}
       <div className="h-20 border-b-2 border-white/20 flex items-center px-8 justify-between bg-black/40 backdrop-blur-xl shrink-0">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#39FF14]/10 rounded-xl flex items-center justify-center border-2 border-[#39FF14] shadow-[0_0_20px_rgba(57,255,20,0.3)]">
               <Activity className="text-[#39FF14] animate-pulse" size={28} />
            </div>
            <div>
               <h1 className="font-bold text-2xl tracking-wide text-white">Live<span className="text-[#39FF14]">Operations</span></h1>
               <div className="flex items-center gap-2 text-xs font-mono text-[#39FF14]/80">
                  <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-[#39FF14] animate-pulse' : 'bg-red-500'}`} />
                  {isLive ? 'SYSTEM ONLINE • STREAMING DATA' : 'FEED PAUSED'}
               </div>
            </div>
         </div>
         <div className="flex items-center gap-3">
             <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setIsLive(!isLive)}
                className={cn("border-white/20 gap-2", isLive ? "text-[#39FF14]" : "text-yellow-500")}
             >
                {isLive ? <Pause size={14} /> : <Play size={14} />}
                {isLive ? 'Pause Feed' : 'Resume Feed'}
             </Button>
             <div className="h-6 w-px bg-white/10 mx-2" />
             <Button variant="ghost" size="sm" onClick={() => handleExport('json')}><FileJson size={16} /></Button>
             <Button variant="ghost" size="sm" onClick={() => handleExport('csv')}><FileText size={16} /></Button>
         </div>
       </div>

       {/* DASHBOARD CONTENT */}
       <div className="flex-1 overflow-y-auto p-6 bg-transparent custom-scrollbar space-y-6">
          
          {/* TOP METRICS ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             <MetricCard 
                label="API Requests / sec" 
                value={metrics.apiRequests} 
                subtext="Total inbound traffic" 
                trend="+12%" 
                chartData={charts.requests} 
                color="blue"
             />
             <MetricCard 
                label="Avg Latency (ms)" 
                value={metrics.latency} 
                subtext="Global edge response" 
                trend="-5ms" 
                chartData={charts.latency} 
                color="green"
             />
             <MetricCard 
                label="Error Rate (%)" 
                value={metrics.errorRate} 
                subtext="5xx Server Errors" 
                trend="Stable" 
                chartData={charts.errors} 
                color="red"
             />
             <MetricCard 
                label="Active Users" 
                value={metrics.activeUsers} 
                subtext="Currently Online" 
                trend="+45" 
                chartData={charts.requests} 
                color="yellow"
             />
          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[500px]">
             
             {/* LEFT: Market Intelligence */}
             <div className="glass-panel rounded-xl border border-white/10 bg-black/40 flex flex-col overflow-hidden">
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                   <h3 className="font-bold text-sm text-white flex items-center gap-2"><Globe size={16} className="text-[#0066FF]" /> Market Intelligence</h3>
                   <span className="text-[10px] bg-[#0066FF]/20 text-[#0066FF] px-2 py-0.5 rounded border border-[#0066FF]/30">LIVE</span>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
                   <table className="w-full text-xs">
                      <thead>
                         <tr className="text-white/40 text-left">
                            <th className="p-2">Asset</th>
                            <th className="p-2 text-right">Price</th>
                            <th className="p-2 text-right">Change</th>
                         </tr>
                      </thead>
                      <tbody>
                         {marketFeed.map((asset) => (
                            <tr key={asset.symbol} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                               <td className="p-3 font-bold text-white">{asset.symbol}</td>
                               <td className="p-3 text-right font-mono text-white/80">${asset.price.toFixed(2)}</td>
                               <td className={cn("p-3 text-right font-mono font-bold flex items-center justify-end gap-1", parseFloat(asset.change) > 0 ? "text-[#39FF14]" : "text-red-500")}>
                                  {parseFloat(asset.change) > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                  {asset.change}%
                               </td>
                            </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
             </div>

             {/* CENTER: Trade Execution */}
             <div className="glass-panel rounded-xl border border-white/10 bg-black/40 flex flex-col overflow-hidden">
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                   <h3 className="font-bold text-sm text-white flex items-center gap-2"><Zap size={16} className="text-yellow-400" /> Trade Execution</h3>
                   <span className="text-[10px] bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded border border-yellow-500/30">REALTIME</span>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2">
                   <AnimatePresence initial={false}>
                      {tradeFeed.map((trade) => (
                         <motion.div 
                            key={trade.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-3 rounded bg-white/5 border border-white/5 flex items-center justify-between hover:bg-white/10 transition-colors"
                         >
                            <div className="flex items-center gap-3">
                               <div className={cn("w-1 h-8 rounded-full", trade.action === 'BUY' ? "bg-[#39FF14]" : "bg-red-500")} />
                               <div>
                                  <div className="text-xs font-bold text-white flex items-center gap-2">
                                     <span className={trade.action === 'BUY' ? "text-[#39FF14]" : "text-red-500"}>{trade.action}</span>
                                     {trade.asset}
                                  </div>
                                  <div className="text-[10px] text-white/40">{trade.time}</div>
                               </div>
                            </div>
                            <div className="text-right">
                               <div className="text-xs font-mono text-white">{trade.amount} @ {trade.price}</div>
                               <div className="text-[10px] text-white/30 uppercase">{trade.status}</div>
                            </div>
                         </motion.div>
                      ))}
                   </AnimatePresence>
                </div>
             </div>

             {/* RIGHT: Neural Operations */}
             <div className="glass-panel rounded-xl border border-white/10 bg-black/40 flex flex-col overflow-hidden">
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                   <h3 className="font-bold text-sm text-white flex items-center gap-2"><Brain size={16} className="text-purple-400" /> Neural Operations</h3>
                   <span className="text-[10px] bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded border border-purple-500/30">STREAM</span>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2">
                   <AnimatePresence initial={false}>
                      {llmFeed.map((log) => (
                         <motion.div 
                            key={log.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="p-3 rounded bg-white/5 border border-white/5 text-xs group hover:bg-white/10"
                         >
                            <div className="flex justify-between mb-1">
                               <span className="font-bold text-purple-300">{log.model}</span>
                               <span className="text-[10px] text-white/30">{log.time}</span>
                            </div>
                            <div className="flex justify-between items-center text-white/60">
                               <span>{log.type}</span>
                               <span className="font-mono text-white/40">{log.latency}ms</span>
                            </div>
                            <div className="mt-2 pt-2 border-t border-white/5 flex justify-between items-center">
                               <span className="text-[10px] text-white/30">{log.tokens} tokens</span>
                               <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-500/10 text-green-400 border border-green-500/20">{log.status}</span>
                            </div>
                         </motion.div>
                      ))}
                   </AnimatePresence>
                </div>
             </div>

          </div>

          {/* BOTTOM ROW: Alerts & Health */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="glass-panel p-6 rounded-xl border border-white/10 bg-black/40">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                   <Shield className="text-red-500" size={18} /> Security & Alerts
                </h3>
                <div className="space-y-2 h-32 overflow-y-auto custom-scrollbar">
                   {alerts.length === 0 ? (
                      <div className="h-full flex items-center justify-center text-white/30 italic text-sm">
                         No active alerts. System nominal.
                      </div>
                   ) : (
                      alerts.map(alert => (
                         <div key={alert.id} className="p-2 rounded bg-red-500/10 border border-red-500/20 text-red-200 text-xs flex items-center gap-3">
                            <AlertTriangle size={14} className="shrink-0" />
                            <span className="font-bold">[{alert.level}]</span>
                            <span>{alert.message}</span>
                            <span className="ml-auto text-white/30">{alert.time}</span>
                         </div>
                      ))
                   )}
                </div>
             </div>
             
             <div className="glass-panel p-6 rounded-xl border border-white/10 bg-black/40">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                   <Server className="text-[#39FF14]" size={18} /> Infrastructure Health
                </h3>
                <div className="grid grid-cols-3 gap-4">
                   <div className="text-center p-3 rounded bg-white/5 border border-white/5">
                      <div className="text-xs text-white/40 mb-1">CPU Usage</div>
                      <div className="text-xl font-bold text-white">42%</div>
                      <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden"><div className="h-full bg-[#39FF14]" style={{width: '42%'}}/></div>
                   </div>
                   <div className="text-center p-3 rounded bg-white/5 border border-white/5">
                      <div className="text-xs text-white/40 mb-1">Memory</div>
                      <div className="text-xl font-bold text-white">6.2GB</div>
                      <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden"><div className="h-full bg-[#0066FF]" style={{width: '65%'}}/></div>
                   </div>
                   <div className="text-center p-3 rounded bg-white/5 border border-white/5">
                      <div className="text-xs text-white/40 mb-1">Network</div>
                      <div className="text-xl font-bold text-white">1.2Gbps</div>
                      <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden"><div className="h-full bg-yellow-500" style={{width: '30%'}}/></div>
                   </div>
                </div>
             </div>
          </div>

       </div>
    </div>
  );
};

export default AdminLiveData;
