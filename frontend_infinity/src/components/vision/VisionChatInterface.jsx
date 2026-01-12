
import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Paperclip, Bot, User, Sparkles, StopCircle, RefreshCw, Copy, ThumbsUp, ThumbsDown, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown'; 

const VisionChatInterface = ({ 
  messages, 
  isProcessing, 
  onSendMessage, 
  input, 
  setInput,
  activeSystem,
  sidebarOpen,
  setSidebarOpen
}) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isProcessing]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSendMessage();
    }
  };

  const systemConfig = {
    prediction: { name: 'Vision Cortex v4 (Prediction)', color: '#39FF14', icon: <Sparkles size={14} /> },
    simulation: { name: 'Simulation Engine (Quantum)', color: '#0066FF', icon: <RefreshCw size={14} /> },
    solver: { name: 'Problem Solver (Analyst)', color: '#D946EF', icon: <Bot size={14} /> },
  };

  const activeConfig = systemConfig[activeSystem] || systemConfig.prediction;

  return (
    // Updated background to transparent to show global energy
    <div className="flex flex-col h-full w-full bg-transparent relative">
      
      {/* Header - Glass effect */}
      <div className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-white/10 bg-[#020410]/50 backdrop-blur-md shrink-0">
         <div className="flex items-center gap-3">
            {!sidebarOpen && (
               <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="md:hidden text-white/60 hover:text-white">
                  <Menu size={20} />
               </Button>
            )}
            {!sidebarOpen && (
               <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="hidden md:flex text-white/60 hover:text-white">
                  <Menu size={20} />
               </Button>
            )}
            
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
               <span style={{ color: activeConfig.color }} className="drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]">{activeConfig.icon}</span>
               <span className="text-sm font-medium text-white">{activeConfig.name}</span>
            </div>
         </div>
         
         <div className="flex items-center gap-2">
            <span className="text-[10px] text-white/30 uppercase tracking-widest hidden md:inline-block">Status: Online</span>
            <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-pulse shadow-[0_0_8px_#39FF14]" />
         </div>
      </div>

      {/* Messages Area - Transparent */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 md:px-0" ref={scrollRef}>
         <div className="max-w-3xl mx-auto py-8 space-y-8">
            {messages.length === 0 && (
               <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-6 opacity-0 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shadow-[0_0_30px_rgba(57,255,20,0.1)]">
                     <Bot size={40} className="text-white/20" />
                  </div>
                  <div>
                     <h2 className="text-2xl font-bold text-white mb-2">How can I help you today?</h2>
                     <p className="text-white/40 max-w-md">
                        I am connected to {activeConfig.name}. Ask me to analyze markets, simulate scenarios, or debug code.
                     </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-lg">
                     {['Analyze current crypto trends', 'Simulate a market crash', 'Optimize Python script', 'Draft an investor email'].map((hint, i) => (
                        <button 
                           key={i} 
                           onClick={() => setInput(hint)}
                           className="text-xs text-white/50 border border-white/10 p-3 rounded-lg hover:bg-white/5 hover:border-[#39FF14]/50 hover:text-white transition-all text-left truncate shadow-[0_0_0_transparent] hover:shadow-[0_0_10px_rgba(57,255,20,0.1)]"
                        >
                           "{hint}"
                        </button>
                     ))}
                  </div>
               </div>
            )}

            {messages.map((msg) => (
               <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                     "flex gap-4 md:gap-6 group", 
                     msg.role === 'user' ? "flex-row-reverse" : ""
                  )}
               >
                  <div className={cn(
                     "w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shrink-0 border text-sm font-bold shadow-lg",
                     msg.role === 'assistant' 
                        ? "bg-[#39FF14]/10 border-[#39FF14]/30 text-[#39FF14] shadow-[0_0_15px_rgba(57,255,20,0.1)]" 
                        : "bg-white/10 border-white/20 text-white"
                  )}>
                     {msg.role === 'assistant' ? <Bot size={18} /> : <User size={18} />}
                  </div>
                  
                  <div className={cn(
                     "flex flex-col max-w-[85%] md:max-w-[75%]",
                     msg.role === 'user' ? "items-end" : "items-start"
                  )}>
                     <div className={cn(
                        "text-sm md:text-base leading-relaxed p-4 rounded-2xl whitespace-pre-wrap backdrop-blur-sm",
                        msg.role === 'user' 
                           ? "bg-[#0066FF] text-white rounded-tr-sm shadow-[0_4px_15px_rgba(0,102,255,0.3)]" 
                           : "bg-[#white]/5 text-white/90 border border-white/5"
                     )}>
                        {msg.content}
                     </div>
                     
                     {/* Message Actions */}
                     {msg.role === 'assistant' && (
                        <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity px-2">
                           <button className="p-1.5 hover:bg-white/10 rounded text-white/40 hover:text-white transition-colors"><Copy size={12} /></button>
                           <button className="p-1.5 hover:bg-white/10 rounded text-white/40 hover:text-white transition-colors"><ThumbsUp size={12} /></button>
                           <button className="p-1.5 hover:bg-white/10 rounded text-white/40 hover:text-white transition-colors"><ThumbsDown size={12} /></button>
                        </div>
                     )}
                  </div>
               </motion.div>
            ))}

            {isProcessing && (
               <div className="flex gap-6">
                  <div className="w-10 h-10 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30 flex items-center justify-center shrink-0">
                     <Bot size={18} className="text-[#39FF14] animate-pulse" />
                  </div>
                  <div className="flex items-center gap-2 h-10">
                     <span className="w-2 h-2 bg-[#39FF14] rounded-full animate-bounce [animation-delay:-0.3s]" />
                     <span className="w-2 h-2 bg-[#39FF14] rounded-full animate-bounce [animation-delay:-0.15s]" />
                     <span className="w-2 h-2 bg-[#39FF14] rounded-full animate-bounce" />
                  </div>
               </div>
            )}
         </div>
      </div>

      {/* Input Area - Fixed Bottom with updated gradient */}
      <div className="p-4 md:p-6 bg-gradient-to-t from-[#020410] via-[#020410]/80 to-transparent shrink-0">
         <div className="max-w-3xl mx-auto relative group">
            <textarea
               value={input}
               onChange={(e) => setInput(e.target.value)}
               onKeyDown={handleKeyDown}
               placeholder={`Message ${activeConfig.name}...`}
               className="w-full bg-[#1a1b26]/50 backdrop-blur-xl border border-white/20 rounded-xl px-4 py-4 pr-12 md:pr-14 min-h-[60px] max-h-[200px] focus:border-[#39FF14] focus:ring-1 focus:ring-[#39FF14] outline-none transition-all text-white placeholder:text-white/30 resize-none shadow-2xl custom-scrollbar"
               rows={1}
               style={{ height: 'auto', minHeight: '60px' }}
            />
            
            <div className="absolute right-2 bottom-2 md:right-3 md:bottom-3 flex items-center gap-2">
               <Button 
                  size="icon" 
                  variant="ghost" 
                  className="h-8 w-8 text-white/40 hover:text-white hover:bg-white/10 rounded-lg"
               >
                  <Paperclip size={18} />
               </Button>
               <Button 
                  onClick={onSendMessage} 
                  disabled={!input.trim() || isProcessing}
                  className={cn(
                     "h-8 w-8 md:h-10 md:w-10 rounded-lg transition-all duration-300",
                     input.trim() 
                        ? "bg-[#39FF14] text-black hover:bg-[#32cc12] shadow-[0_0_15px_rgba(57,255,20,0.4)]" 
                        : "bg-white/10 text-white/30 cursor-not-allowed"
                  )}
               >
                  {isProcessing ? <StopCircle size={18} className="animate-pulse" /> : <Send size={18} />}
               </Button>
            </div>
         </div>
         <div className="text-center mt-2 text-[10px] text-white/20">
            Vision Cortex can make mistakes. Verify important information.
         </div>
      </div>
    </div>
  );
};

export default VisionChatInterface;
