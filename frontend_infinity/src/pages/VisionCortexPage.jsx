
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import VisionSidebar from '@/components/vision/VisionSidebar';
import VisionChatInterface from '@/components/vision/VisionChatInterface';
import { useToast } from '@/components/ui/use-toast';

const VisionCortexPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSystem, setActiveSystem] = useState('prediction');
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const { toast } = useToast();

  // Responsive check
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) setSidebarOpen(false);
      else setSidebarOpen(true);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsProcessing(true);

    // Mock AI Response
    setTimeout(() => {
      let response = "I've processed your request. ";
      
      if (activeSystem === 'prediction') {
        response += "Based on current market volatility indicators, I project a 14% upside in the tech sector over the next 48 hours. Confidence: 89%.";
      } else if (activeSystem === 'simulation') {
        response += "Running Monte Carlo simulation (n=10,000)... Result: 94% probability of success for the outlined strategy.";
      } else {
        response += "I've analyzed the problem constraints. The optimal solution path involves restructuring the data pipeline to reduce latency by 40%.";
      }

      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'assistant',
        content: response
      }]);
      setIsProcessing(false);
    }, 1500);
  };

  const handleNewChat = () => {
    setMessages([]);
    toast({
      description: "Started a new session context.",
      className: "bg-[#39FF14] text-black border-none font-bold"
    });
    if (isMobile) setSidebarOpen(false);
  };

  return (
    <>
      <Helmet>
        <title>Vision Cortex | Infinity X</title>
      </Helmet>

      {/* 
        Full Screen Container
        Removed bg-[#02040a] to let the global BackgroundEnergy show through.
        Added bg-transparent to be explicit.
      */}
      <div className="h-screen pt-[72px] md:pt-[88px] overflow-hidden bg-transparent flex flex-col">
         <div className="flex-1 flex overflow-hidden relative">
            
            <VisionSidebar 
              isOpen={sidebarOpen} 
              setIsOpen={setSidebarOpen}
              activeSystem={activeSystem}
              setActiveSystem={setActiveSystem}
              onNewChat={handleNewChat}
              isMobile={isMobile}
            />
            
            <div className="flex-1 min-w-0 relative z-10 flex flex-col h-full bg-transparent">
               <VisionChatInterface 
                  messages={messages}
                  isProcessing={isProcessing}
                  onSendMessage={handleSendMessage}
                  input={input}
                  setInput={setInput}
                  activeSystem={activeSystem}
                  sidebarOpen={sidebarOpen}
                  setSidebarOpen={setSidebarOpen}
               />
            </div>
         </div>
      </div>
    </>
  );
};

export default VisionCortexPage;
