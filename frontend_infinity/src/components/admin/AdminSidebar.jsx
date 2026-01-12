
import React from 'react';
import { 
  LayoutDashboard, Users, Code, Box, Settings, 
  LogOut, Globe, Bot, Shield, Container, ShipWheel,
  GitMerge, Mail, Calendar, Video, Grid, Table, FileText, ShoppingCart, 
  CreditCard, Cloud, Database, BarChart, List, UserPlus, Workflow,
  X, Zap, Terminal, TestTube, Sparkles, BookOpen, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAdmin } from '@/lib/AdminProvider';

const AdminSidebar = ({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen, handleLogout }) => {
  const { systemMode, toggleSystemMode } = useAdmin();

  const navigation = [
    { type: 'header', label: 'Command Center' },
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'live-ops', label: 'Live Operations', icon: Activity, highlight: true }, // NEW
    { id: 'analytics', label: 'Analytics', icon: BarChart },
    { id: 'api-lab', label: 'API Laboratory', icon: Terminal },
    { id: 'contract', label: 'Contract Viewer', icon: BookOpen },
    { id: 'llm-lab', label: 'LLM Laboratory', icon: Sparkles },
    { id: 'integration-hub', label: 'Integration Hub', icon: Box },
    
    { type: 'header', label: 'Agent Operations' },
    { id: 'agents', label: 'Agent Fleet', icon: Bot },
    { id: 'agent-creator', label: 'Agent Creator', icon: UserPlus },
    { id: 'workflow-builder', label: 'Workflows', icon: Workflow },
    { id: 'automation-logs', label: 'Logs', icon: List },
    
    { type: 'header', label: 'DevOps & Infra' },
    { id: 'cloud-console', label: 'Cloud Console', icon: Cloud },
    { id: 'docker', label: 'Docker Mirror', icon: Container },
    { id: 'kubernetes', label: 'Kubernetes', icon: ShipWheel },
    { id: 'redis', label: 'Redis Data', icon: Database },
    
    { type: 'header', label: 'Business' },
    { id: 'subscriptions', label: 'Billing', icon: CreditCard },
    { id: 'users', label: 'User Directory', icon: Users },
    
    { type: 'header', label: 'System' },
    { id: 'vault', label: 'Security Vault', icon: Shield },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <AnimatePresence>
        {sidebarOpen && window.innerWidth < 1024 && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 bg-black/90 backdrop-blur-3xl border-r-2 border-white/20 flex flex-col transition-all duration-300 ease-in-out shadow-2xl overflow-hidden",
          sidebarOpen ? "w-80 translate-x-0" : "-translate-x-full lg:translate-x-0 lg:w-20"
        )}
      >
        <div className="h-20 flex items-center px-6 border-b-2 border-white/20 justify-between lg:justify-start shrink-0 bg-black/40">
          <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
            <div className="w-10 h-10 rounded-xl bg-[#0066FF] flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(0,102,255,0.6)] border border-white/20">
               <Shield className="text-white" size={24} />
            </div>
            <motion.div 
              animate={{ opacity: sidebarOpen ? 1 : 0, width: sidebarOpen ? 'auto' : 0 }} 
              className={cn("font-bold tracking-wider text-lg overflow-hidden", !sidebarOpen && "lg:hidden")}
            >
              ADMIN<span className="text-[#0066FF]">OS</span>
            </motion.div>
          </div>
          <button className="lg:hidden text-white/60 hover:text-white" onClick={() => setSidebarOpen(false)}><X size={24} /></button>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">
          {navigation.map((item, idx) => {
            if (item.type === 'header') {
               if (!sidebarOpen) return <div key={idx} className="h-4 lg:block hidden" />;
               return <div key={idx} className="px-3 mt-8 mb-3 text-[10px] font-bold text-[#0066FF] uppercase tracking-[0.2em] opacity-100">{item.label}</div>;
            }
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); if(window.innerWidth < 1024) setSidebarOpen(false); }}
                className={cn(
                  "flex items-center gap-4 p-3.5 rounded-xl w-full transition-all group relative overflow-hidden border-2",
                  isActive 
                    ? "bg-[#0066FF]/20 border-[#39FF14] text-[#39FF14] shadow-[0_0_25px_rgba(57,255,20,0.15)]" 
                    : "text-white/60 hover:text-white hover:bg-white/10 hover:border-white/30 border-transparent",
                  item.highlight && !isActive && "border-[#39FF14]/30 text-[#39FF14]/80"
                )}
                title={!sidebarOpen ? item.label : ''}
              >
                <item.icon 
                  size={20} 
                  className={cn(
                    "shrink-0 transition-transform duration-300", 
                    !sidebarOpen && !isActive && "group-hover:scale-110",
                    isActive && "text-[#39FF14]"
                  )} 
                />
                <span className={cn("text-sm font-medium whitespace-nowrap transition-all duration-300", !sidebarOpen && "lg:opacity-0 lg:w-0 lg:overflow-hidden")}>{item.label}</span>
                {isActive && !sidebarOpen && <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#39FF14] rounded-l lg:block hidden" />}
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t-2 border-white/20 bg-black/40 shrink-0">
           <div className="flex flex-col gap-3">
              {sidebarOpen && <div className="text-[10px] uppercase font-bold text-white/50 tracking-wider">System Mode</div>}
              <div className={cn("flex bg-black/60 rounded-xl p-1.5 border-2 border-white/10", !sidebarOpen && "lg:flex-col lg:gap-1")}>
                 {['manual', 'hybrid', 'autonomous'].map(mode => (
                    <button 
                      key={mode} onClick={() => toggleSystemMode(mode)}
                      className={cn("flex-1 py-2 rounded-lg text-[10px] font-bold uppercase transition-all flex justify-center items-center gap-1", systemMode === mode ? "bg-[#0066FF] text-white shadow-lg border border-white/20" : "text-white/40 hover:text-white hover:bg-white/5")}
                      title={mode}
                    >
                       {mode === 'autonomous' ? <Zap size={12} /> : null}
                       {sidebarOpen ? mode : (mode === 'autonomous' ? '' : mode.slice(0, 1).toUpperCase())} 
                    </button>
                 ))}
              </div>
           </div>
        </div>

        <div className="p-6 pt-0 border-white/20 shrink-0 bg-black/40">
          <button onClick={handleLogout} className={cn("flex items-center gap-4 p-3.5 rounded-xl w-full transition-all text-white/50 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/30 border-2 border-transparent", !sidebarOpen && "lg:justify-center")}>
            <LogOut size={20} className="shrink-0" />
            <span className={cn("text-sm font-medium", !sidebarOpen && "lg:hidden")}>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
