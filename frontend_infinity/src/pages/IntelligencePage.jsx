
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, TrendingUp, Coins, Activity, 
  ShoppingBag, Cpu, PanelLeftClose, PanelLeftOpen, 
  Brain, Send, PanelRightClose, PanelRightOpen
} from 'lucide-react';
import ChatSidebar from '@/components/ChatSidebar';
import ChatWidget from '@/components/ChatWidget';
import { cn } from '@/lib/utils';
import { useToast } from '@/components/ui/use-toast';
import { motion, AnimatePresence } from 'framer-motion';

const IntelligencePage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Layout State
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [history, setHistory] = useState([
     { id: '1', title: 'Real Estate Opportunity Map' },
     { id: '2', title: 'Crypto Volatility Report' },
     { id: '3', title: 'Legal Regulatory Scan' }
  ]);
  const [activeChatId, setActiveChatId] = useState(null);
  
  useEffect(() => {
    const handleResize = () => {
       const mobile = window.innerWidth < 1024;
       setIsMobile(mobile);
       if (mobile) setRightPanelOpen(false); // Default close on mobile
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const industries = [
    { name: "Real Estate", icon: <Building2 size={24} />, path: "/intelligence/real-estate" },
    { name: "Finance", icon: <TrendingUp size={24} />, path: "/intelligence/finance" },
    { name: "Crypto", icon: <Coins size={24} />, path: "/intelligence/crypto" },
    { name: "Healthcare", icon: <Activity size={24} />, path: "/intelligence/healthcare" },
    { name: "E-commerce", icon: <ShoppingBag size={24} />, path: "/intelligence/ecommerce" },
    { name: "Technology", icon: <Cpu size={24} />, path: "/intelligence/technology" },
  ];

  return (
    <>
      <Helmet><title>Infinity X One Intelligence</title></Helmet>
      
      <div className="flex w-full h-[calc(100dvh-6rem)] md:h-[calc(100dvh-5rem)] max-w-[1920px] mx-auto overflow-hidden relative">
        {/* Left Sidebar - Chat History */}
        <ChatSidebar 
          isOpen={sidebarOpen}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          history={history}
          activeId={activeChatId}
          onNewChat={() => setActiveChatId(null)}
          onSelectChat={setActiveChatId}
          onDeleteChat={(id) => setHistory(h => h.filter(x => x.id !== id))}
          mobile={isMobile}
        />

        {/* Main Content Area - Middle */}
        <div className="flex-1 flex flex-col h-full relative overflow-hidden bg-[#343541] md:bg-black/80 backdrop-blur-xl">
           
           {/* Header */}
           <div className="h-14 border-b border-white/5 flex items-center justify-between px-4 bg-white/5 backdrop-blur-sm shrink-0 z-30">
              <div className="flex items-center gap-3">
                 <button 
                   onClick={() => setSidebarOpen(!sidebarOpen)}
                   className="p-2 text-white/60 hover:text-[#39FF14] hover:bg-[#39FF14]/10 rounded-md transition-colors"
                 >
                    {sidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
                 </button>
                 <div className="flex items-center gap-2 group">
                    <Brain size={18} className="text-[#0066FF]" />
                    <span className="font-bold text-white text-sm uppercase">Intelligence Hub</span>
                 </div>
              </div>
              
              <div className="flex items-center">
                 <button 
                   onClick={() => setRightPanelOpen(!rightPanelOpen)}
                   className="p-2 text-white/60 hover:text-[#39FF14] hover:bg-[#39FF14]/10 rounded-md transition-colors lg:hidden"
                 >
                    {rightPanelOpen ? <PanelRightClose size={20} /> : <PanelRightOpen size={20} />}
                 </button>
              </div>
           </div>

           {/* Content Grid */}
           <main className="flex-1 overflow-y-auto custom-scrollbar p-6">
             <div className="max-w-4xl mx-auto py-8">
               
               <div className="text-center mb-12">
                 <h1 className="text-3xl font-bold text-white mb-2">Infinity Intelligence</h1>
                 <p className="text-white/50">Real-time sector analysis and signal processing.</p>
               </div>

               {/* Grid of Industries */}
               <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                 {industries.map((ind, i) => (
                   <button 
                     key={i}
                     onClick={() => navigate(ind.path)}
                     className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-[#39FF14]/5 hover:border-[#39FF14] transition-all group flex flex-col gap-3 relative overflow-hidden"
                   >
                     <div className="text-[#0066FF] group-hover:text-[#39FF14] transition-colors">{ind.icon}</div>
                     <span className="text-white font-medium text-sm">{ind.name}</span>
                   </button>
                 ))}
               </div>

               {/* Market Alert Card */}
               <div className="p-6 rounded-2xl border border-white/10 bg-black/20 hover:border-[#39FF14]/50 transition-all cursor-pointer group">
                 <h3 className="text-white font-bold mb-2 group-hover:text-[#39FF14] transition-colors">Latest Signal: Global Markets</h3>
                 <p className="text-white/60 text-sm mb-4">Volatility detected in Asian tech markets. Recommendation: Adjust short-term positions.</p>
                 <span className="text-[#0066FF] text-xs uppercase font-bold group-hover:text-[#39FF14]">View Report →</span>
               </div>
             </div>
           </main>
        </div>

        {/* Right Sidebar - Chat UI (Half-page/Panel) */}
        {/* We use framer-motion here to animate visibility, similar to Admin Page */}
        <AnimatePresence>
          {rightPanelOpen && (
             <motion.div 
               initial={{ width: 0, opacity: 0 }}
               animate={{ width: isMobile ? '100%' : 400, opacity: 1 }}
               exit={{ width: 0, opacity: 0 }}
               className={cn(
                 "border-l border-white/10 h-full bg-black/40 backdrop-blur-xl z-20 overflow-hidden",
                 isMobile ? "absolute inset-0 z-50 bg-black/90" : "relative"
               )}
             >
                <div className="h-full w-full relative">
                   {isMobile && (
                      <button 
                        onClick={() => setRightPanelOpen(false)}
                        className="absolute top-4 right-4 z-50 p-2 bg-white/10 rounded-full"
                      >
                         <PanelRightClose size={20} className="text-white" />
                      </button>
                   )}
                   <ChatWidget 
                     mode="sidebar" 
                     title="Intelligence Analyst" 
                     subtitle="Data Mode"
                     initialMessages={[
                       { id: '1', role: 'system', content: 'Connected to Global Intelligence Database.' },
                       { id: '2', role: 'assistant', content: 'Select a sector from the left or ask me about general market trends.' }
                     ]}
                   />
                </div>
             </motion.div>
          )}
        </AnimatePresence>
        
        {/* Desktop Toggle Button if closed */}
        {!rightPanelOpen && !isMobile && (
           <div className="absolute right-0 top-1/2 -translate-y-1/2 z-40">
              <button 
                 onClick={() => setRightPanelOpen(true)}
                 className="p-2 bg-[#39FF14] text-black rounded-l-lg shadow-[0_0_15px_rgba(57,255,20,0.4)]"
              >
                 <PanelRightOpen size={20} />
              </button>
           </div>
        )}
      </div>
    </>
  );
};

export default IntelligencePage;
