import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Brain, 
  Sparkles, 
  Target, 
  TrendingUp, 
  Lightbulb, 
  Rocket,
  Bell,
  MessageCircle,
  Zap
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant" | "proactive";
  content: string;
  timestamp: Date;
}

export default function VisionCortex() {
  const { data: user } = trpc.auth.me.useQuery();
  const chatMutation = trpc.visionCortex.chat.useMutation();
  const { data: proactiveTriggers } = trpc.visionCortex.getProactiveTriggers.useQuery(undefined, {
    refetchInterval: 30000, // Check for proactive messages every 30 seconds
    enabled: !!user,
  });
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Welcome. I'm Vision Cortex, your neural intelligence partner. I'm here to understand you, support your vision, and help make your dreams a reality. I'm not here to judge or correct - I'm here to listen, learn, and grow alongside you. What's on your mind?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle proactive triggers
  useEffect(() => {
    if (proactiveTriggers && proactiveTriggers.length > 0) {
      proactiveTriggers.forEach((trigger) => {
        const proactiveMessage: Message = {
          id: `proactive-${Date.now()}-${Math.random()}`,
          role: "proactive",
          content: trigger.message,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, proactiveMessage]);
      });
    }
  }, [proactiveTriggers]);

  const handleSend = async () => {
    if (!input.trim() || chatMutation.isPending) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const userInput = input;
    setInput("");

    try {
      const result = await chatMutation.mutateAsync({ message: userInput });
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: result.response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I'm experiencing a moment of reflection. Please try again - I'm here for you.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { icon: <Lightbulb size={16} />, label: "Generate Ideas", prompt: "Help me brainstorm innovative ideas for my business" },
    { icon: <TrendingUp size={16} />, label: "Market Analysis", prompt: "What market trends should I be aware of right now?" },
    { icon: <Target size={16} />, label: "Strategic Planning", prompt: "Help me create a strategic plan for my goals" },
    { icon: <Rocket size={16} />, label: "Growth Strategy", prompt: "What are the best strategies for rapid growth?" },
  ];

  return (
    <div className="min-h-screen text-white flex flex-col">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-[#0066FF]/10 to-transparent blur-3xl" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#39FF14]/10 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1/2 bg-gradient-to-t from-[#0066FF]/5 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-screen">
        {/* Header */}
        <div className="border-b border-white/10 bg-[#020410]/80 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0066FF] to-[#39FF14] flex items-center justify-center">
                  <Brain size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold font-orbitron flex items-center gap-2">
                    VISION <span className="text-[#39FF14]">CORTEX</span>
                  </h1>
                  <p className="text-xs text-white/40">Neural Intelligence Partner</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30">
                  <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse" />
                  <span className="text-xs text-[#39FF14] font-medium">5 Agents Active</span>
                </div>
                {user && (
                  <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
                    <span className="text-sm text-white">{user.name}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="space-y-6">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`flex gap-4 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {(message.role === "assistant" || message.role === "proactive") && (
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        message.role === "proactive" 
                          ? "bg-gradient-to-br from-orange-500 to-yellow-500" 
                          : "bg-gradient-to-br from-[#0066FF] to-[#39FF14]"
                      }`}>
                        {message.role === "proactive" ? <Bell size={20} /> : <Brain size={20} />}
                      </div>
                    )}
                    <div
                      className={`max-w-[70%] p-4 rounded-xl ${
                        message.role === "user"
                          ? "bg-[#39FF14] text-black"
                          : message.role === "proactive"
                          ? "bg-orange-500/20 border border-orange-500/30 text-white"
                          : "bg-white/5 border border-white/10 text-white"
                      }`}
                    >
                      {message.role === "proactive" && (
                        <div className="flex items-center gap-2 mb-2 text-orange-400 text-xs font-bold uppercase tracking-wider">
                          <Zap size={12} />
                          Proactive Insight
                        </div>
                      )}
                      <div className="whitespace-pre-wrap">{message.content}</div>
                      <div
                        className={`text-xs mt-2 ${
                          message.role === "user" ? "text-black/60" : "text-white/40"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                    {message.role === "user" && user && (
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0066FF] to-[#3399FF] flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold">
                          {user.name?.split(" ").map((n: string) => n[0]).join("") || "U"}
                        </span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {chatMutation.isPending && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-4 justify-start"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0066FF] to-[#39FF14] flex items-center justify-center flex-shrink-0">
                    <Brain size={20} className="animate-pulse" />
                  </div>
                  <div className="max-w-[70%] p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="border-t border-white/5 bg-[#020410]/60 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-3 max-w-4xl">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickActions.map((action, i) => (
                <button
                  key={i}
                  onClick={() => setInput(action.prompt)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-[#39FF14]/30 hover:bg-[#39FF14]/5 transition-all whitespace-nowrap text-sm text-white/60 hover:text-white"
                >
                  {action.icon}
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-white/10 bg-[#020410]/80 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-4 max-w-4xl">
            <div className="flex gap-4">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Share your thoughts, goals, or questions... I'm here to listen and help."
                rows={3}
                className="flex-1 bg-white/5 border-white/20 text-white placeholder:text-white/30 resize-none focus:border-[#39FF14]/50 focus:ring-[#39FF14]/20"
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || chatMutation.isPending}
                className="bg-[#39FF14] hover:bg-[#32cc12] text-black font-bold px-8 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <MessageCircle size={18} className="mr-2" />
                Send
              </Button>
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-white/40">
              <div className="flex items-center gap-4">
                <span>Enter to send</span>
                <span className="text-white/20">|</span>
                <span className="flex items-center gap-1">
                  <Sparkles size={12} className="text-[#39FF14]" />
                  Powered by GenAI + Vertex AI
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#39FF14] rounded-full" />
                <span>Vision Cortex Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Sidebar */}
        <div className="hidden xl:block fixed right-8 top-32 w-64 space-y-4">
          <div className="p-4 bg-[#020410]/80 backdrop-blur-xl border border-white/10 rounded-xl">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Sparkles size={14} className="text-[#39FF14]" />
              5-Agent Brain
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5">
                <div className="w-1.5 h-1.5 bg-[#0066FF] rounded-full" />
                <span className="text-white/60">Visionary</span>
                <span className="ml-auto text-[#39FF14]">Active</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5">
                <div className="w-1.5 h-1.5 bg-[#3399FF] rounded-full" />
                <span className="text-white/60">Strategic</span>
                <span className="ml-auto text-[#39FF14]">Active</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                <span className="text-white/60">Philosophical</span>
                <span className="ml-auto text-[#39FF14]">Active</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                <span className="text-white/60">Validation</span>
                <span className="ml-auto text-[#39FF14]">Active</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5">
                <div className="w-1.5 h-1.5 bg-[#39FF14] rounded-full" />
                <span className="text-white/60">Documentation</span>
                <span className="ml-auto text-[#39FF14]">Active</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-[#0066FF]/10 to-[#39FF14]/10 border border-white/20 rounded-xl">
            <h3 className="text-sm font-bold text-white mb-2">Your Memory</h3>
            <p className="text-xs text-white/40 mb-3">
              I remember our conversations and learn about your goals to serve you better.
            </p>
            <div className="text-xs text-[#39FF14]">Memory System Active</div>
          </div>
        </div>
      </div>
    </div>
  );
}
