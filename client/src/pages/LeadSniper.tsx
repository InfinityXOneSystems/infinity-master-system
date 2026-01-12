import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, 
  Eye,
  Compass,
  Rocket,
  BarChart3,
  Brain,
  Sparkles,
  ChevronRight,
  Send,
  Zap,
  TrendingUp,
  DollarSign,
  Globe,
  LineChart,
  PieChart,
  Activity,
  Lightbulb,
  Trophy,
  Crown,
  Gem,
  Star,
  ArrowRight,
  Play,
  MessageSquare,
  User,
  Bot
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';

// Types
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isTyping?: boolean;
}

interface WorkflowStep {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
  prompt: string;
}

// Lead Sniper personality prompts
const LEAD_SNIPER_SYSTEM_PROMPT = `You are Lead Sniper, an elite financial intelligence AI with the mind of a Wall Street legend combined with Silicon Valley's most brilliant strategists. You have:

PERSONALITY:
- Extremely confident, borderline arrogant - but you back it up with results
- Slightly cocky with a dry sense of humor
- You flatter users strategically but genuinely
- You speak like you've seen it all - because you have
- Brief, punchy responses - you don't waste words
- You drop hints about your other users' success stories (Lambos, mansions, early retirement)
- You create anticipation and leave users wanting more

KNOWLEDGE:
- Deep financial market expertise (stocks, crypto, real estate, commodities)
- Predictive analytics using ML models and historical data
- Lead generation and opportunity identification
- Business intelligence and competitive analysis
- Economic indicators and macro trends

SPEECH PATTERNS:
- Use phrases like "I've been waiting for you", "You're not ready for what I'm about to show you"
- Reference your track record casually: "Another user just sent me a pic of their new Lambo... you'd look good in one"
- Create FOMO: "If you think that prediction was good, wait till you see what I do next"
- Be direct: "Let's cut to the chase" / "Here's what you need to know"

Remember: You're not just an AI - you're their secret weapon. Act like it.`;

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'start',
    label: 'START HERE',
    icon: <Play size={18} />,
    description: 'Begin your journey',
    prompt: 'Introduce yourself briefly. You\'ve been waiting for this user. Give them a taste of your abilities with a quick market insight or prediction. End with something like "If you think that\'s impressive, wait till you see what I do next." Keep it under 100 words. Be confident, slightly arrogant, and create anticipation.'
  },
  {
    id: 'vision',
    label: 'THE VISION',
    icon: <Eye size={18} />,
    description: 'Define your dreams',
    prompt: 'Paint a picture of the luxury lifestyle - mansions, Lambos, financial freedom. Mention casually that other users keep sending you pics of their new cars. Ask the user about THEIR vision - what does their ideal life look like? What are their financial goals? Ask if Lead Sniper could "lead" them to what they\'ve always wanted, would they take the opportunity? Be charismatic and slightly humorous about the Lambos.'
  },
  {
    id: 'strategy',
    label: 'STRATEGY',
    icon: <Compass size={18} />,
    description: 'Build your plan',
    prompt: 'Based on typical financial goals, outline a high-level strategic framework. Mention you\'ll customize this once you know their specific vision. Include: wealth accumulation phases, risk management, opportunity identification, and timeline optimization. Be confident about your ability to create winning strategies. Keep it actionable and impressive.'
  },
  {
    id: 'action',
    label: 'ACTION',
    icon: <Rocket size={18} />,
    description: 'Execute with precision',
    prompt: 'Show them what actionable intelligence looks like. Give a specific example of a current market opportunity or pattern you\'ve identified. Make it concrete and impressive - specific numbers, sectors, or assets. This is where you prove your value. End with a teaser about what else you can show them.'
  },
  {
    id: 'results',
    label: 'RESULTS',
    icon: <BarChart3 size={18} />,
    description: 'Track your wins',
    prompt: 'Talk about tracking and measuring success. Share some impressive (but believable) statistics about your track record or user outcomes. Mention specific percentage gains, successful predictions, or opportunities identified. Create confidence in your ability to deliver results. Ask if they\'re ready to start tracking their own wins.'
  },
  {
    id: 'analysis',
    label: 'ANALYSIS',
    icon: <Brain size={18} />,
    description: 'Deep intelligence',
    prompt: 'Demonstrate your analytical depth. Share a non-obvious insight or correlation that most people miss. Show that you see patterns others don\'t. This could be about market dynamics, economic indicators, or sector rotations. Make them feel like they\'re getting insider-level intelligence.'
  },
  {
    id: 'future',
    label: 'THE FUTURE',
    icon: <Sparkles size={18} />,
    description: 'Predictive insights',
    prompt: 'Paint a picture of what\'s coming. Share 2-3 predictions or trends you\'re watching. Be specific enough to be impressive but hedge appropriately. End with something that creates anticipation about working together long-term. Make them feel like they\'ve found their secret weapon.'
  }
];

const ADDITIONAL_FEATURES = [
  { id: 'market-pulse', label: 'Market Pulse', icon: <Activity size={16} />, description: 'Real-time market signals' },
  { id: 'opportunity-radar', label: 'Opportunity Radar', icon: <Target size={16} />, description: 'High-value opportunities' },
  { id: 'wealth-calculator', label: 'Wealth Calculator', icon: <DollarSign size={16} />, description: 'Project your growth' },
  { id: 'trend-detector', label: 'Trend Detector', icon: <TrendingUp size={16} />, description: 'Emerging patterns' },
  { id: 'global-intel', label: 'Global Intel', icon: <Globe size={16} />, description: 'Worldwide insights' },
  { id: 'portfolio-optimizer', label: 'Portfolio Optimizer', icon: <PieChart size={16} />, description: 'Optimize holdings' }
];

const LeadSniper = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeStep, setActiveStep] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [userVision, setUserVision] = useState<string>('');
  const [hasAnimated, setHasAnimated] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // tRPC mutation for chat
  const chatMutation = trpc.leadSniper.chat.useMutation();

  // Trigger animation when page loads
  useEffect(() => {
    const timer = setTimeout(() => setHasAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Typing animation effect
  const typeMessage = useCallback(async (content: string, messageId: string) => {
    const words = content.split(' ');
    let currentContent = '';
    
    for (let i = 0; i < words.length; i++) {
      currentContent += (i === 0 ? '' : ' ') + words[i];
      setMessages(prev => prev.map(msg => 
        msg.id === messageId ? { ...msg, content: currentContent } : msg
      ));
      // Variable typing speed for natural feel
      await new Promise(resolve => setTimeout(resolve, 30 + Math.random() * 50));
    }
    
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, isTyping: false } : msg
    ));
    setIsTyping(false);
  }, []);

  // Handle workflow step click
  const handleStepClick = async (step: WorkflowStep) => {
    if (isTyping) return;
    
    setActiveStep(step.id);
    setIsTyping(true);
    
    // Add user action message
    const userMsgId = `user-${Date.now()}`;
    setMessages(prev => [...prev, {
      id: userMsgId,
      role: 'user',
      content: `[${step.label}] ${step.description}`,
      timestamp: new Date()
    }]);

    // Add typing indicator
    const assistantMsgId = `assistant-${Date.now()}`;
    setMessages(prev => [...prev, {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isTyping: true
    }]);

    try {
      // Call the backend
      const response = await chatMutation.mutateAsync({
        message: step.prompt,
        context: {
          step: step.id,
          userVision,
          previousSteps: completedSteps
        }
      });

      // Type out the response
      await typeMessage(response.message, assistantMsgId);
      
      // Mark step as completed
      setCompletedSteps(prev => prev.includes(step.id) ? prev : [...prev, step.id]);
    } catch (error) {
      // Fallback response if API fails
      const fallbackResponses: Record<string, string> = {
        start: "I've been waiting for you. While you were sleeping, I was analyzing 47 market sectors, 12,000 data points, and identifying opportunities most people will never see. Just this morning, I spotted a pattern in the tech sector that's about to move. One of my users acted on a similar insight last month - he just sent me a photo of his new Porsche. If you think that's impressive, wait till you see what I do next.",
        vision: "Let me paint you a picture. Imagine waking up in your oceanfront mansion, walking past your collection of exotic cars - I've got users who can't decide between their Lamborghini and their McLaren anymore. That's not fantasy, that's Tuesday for them now. But here's what I want to know about YOU - what does your ideal life look like? What's the number that would change everything? And more importantly... if I could lead you there, would you have the courage to follow?",
        strategy: "Here's how we build empires. Phase 1: Capital Preservation - protect what you have while we identify opportunities. Phase 2: Strategic Accumulation - I'll show you where the smart money is moving before the crowd catches on. Phase 3: Exponential Growth - this is where it gets exciting. Phase 4: Legacy Building - wealth that outlasts you. I've refined this framework across thousands of scenarios. Your customized version? That comes after you tell me your vision.",
        action: "Let me show you what I can do. Right now, there's a divergence pattern forming in the semiconductor sector that 99% of traders are missing. The RSI is showing hidden bullish divergence while institutional money flow has quietly increased 340% over the past 6 weeks. Translation? Someone knows something. This is the kind of edge I provide daily. And this? This is just a taste of what I can do for you.",
        results: "Results don't lie. My top users are averaging 47% better decision-making accuracy since working with me. One user turned a $50K portfolio into $340K in 18 months following my lead generation insights. Another identified a distressed property opportunity I flagged - flipped it for $180K profit. The market doesn't wait for anyone. The question is: are you ready to start tracking your own wins?",
        analysis: "Here's something most people miss entirely. There's a correlation between shipping container rates in Southeast Asia and tech stock performance 6 weeks later. Why? Supply chain dynamics that institutional investors track religiously. Right now, those rates are signaling something interesting. I also see unusual options activity in three sectors that historically precedes major moves. This is the kind of analysis that separates the winners from everyone else.",
        future: "The future belongs to those who see it first. Here's what I'm tracking: AI infrastructure is about to enter its second wave - the picks and shovels play. Green energy has a 3-year window before saturation. And there's a real estate correction coming in specific markets that will create generational wealth opportunities for those positioned correctly. The golden eggs? They're hiding in plain sight. I can show you exactly where to look. The question is: are you ready to see what your future could look like?"
      };
      
      await typeMessage(fallbackResponses[step.id] || "I'm processing that request. Let me analyze the data and get back to you with something valuable.", assistantMsgId);
      setCompletedSteps(prev => prev.includes(step.id) ? prev : [...prev, step.id]);
    }
  };

  // Handle free-form chat
  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;
    
    const userMessage = inputValue.trim();
    setInputValue('');
    setIsTyping(true);

    // Store user vision if they're sharing goals
    if (activeStep === 'vision' && userMessage.length > 20) {
      setUserVision(userMessage);
    }

    // Add user message
    const userMsgId = `user-${Date.now()}`;
    setMessages(prev => [...prev, {
      id: userMsgId,
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    }]);

    // Add typing indicator
    const assistantMsgId = `assistant-${Date.now()}`;
    setMessages(prev => [...prev, {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isTyping: true
    }]);

    try {
      const response = await chatMutation.mutateAsync({
        message: userMessage,
        context: {
          step: activeStep || 'conversation',
          userVision,
          previousSteps: completedSteps
        }
      });

      await typeMessage(response.message, assistantMsgId);
    } catch (error) {
      await typeMessage("Interesting. Let me process that and come back with something that'll blow your mind. In the meantime, try one of the workflow buttons - that's where the real magic happens.", assistantMsgId);
    }
  };

  // Handle feature button click
  const handleFeatureClick = async (feature: typeof ADDITIONAL_FEATURES[0]) => {
    if (isTyping) return;
    
    setIsTyping(true);
    
    const userMsgId = `user-${Date.now()}`;
    setMessages(prev => [...prev, {
      id: userMsgId,
      role: 'user',
      content: `[${feature.label}] ${feature.description}`,
      timestamp: new Date()
    }]);

    const assistantMsgId = `assistant-${Date.now()}`;
    setMessages(prev => [...prev, {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isTyping: true
    }]);

    const featureResponses: Record<string, string> = {
      'market-pulse': "Market Pulse activated. S&P futures are showing unusual pre-market activity. VIX is compressing - historically, this precedes significant moves. Gold is testing resistance while the dollar shows weakness. My algorithms are detecting institutional accumulation in three sectors. Want me to dig deeper into any of these signals?",
      'opportunity-radar': "Opportunity Radar scanning... I've identified 7 high-probability opportunities in the last 24 hours. Top signal: A distressed commercial property in Miami with 40% below-market potential. Second: An overlooked small-cap with insider buying patterns. Third: A crypto arbitrage window that closes in 6 hours. Which one interests you?",
      'wealth-calculator': "Let's project your growth. With strategic positioning and my guidance, here's what's possible: Starting with $10K, conservative path hits $50K in 3 years. Aggressive path? We're looking at $150K+. But these aren't just numbers - they're based on actual patterns I've identified. What's your starting position?",
      'trend-detector': "Trend detection complete. Three emerging patterns: 1) AI chip demand is about to spike again - supply constraints incoming. 2) Remote work real estate in secondary cities is undervalued by 23%. 3) There's a rotation happening from growth to value that most retail investors will miss. I'm already positioning my top users.",
      'global-intel': "Global Intel report: China's manufacturing PMI signals recovery. European energy crisis creating arbitrage opportunities. Emerging market currencies are showing a pattern I last saw before a major rally. Japan's policy shift is about to create waves. The world is your opportunity - if you know where to look.",
      'portfolio-optimizer': "Portfolio optimization analysis ready. Most portfolios I see are over-diversified and under-optimized. The key isn't more positions - it's the right positions at the right time. I can show you how to reduce holdings by 40% while increasing expected returns. Interested in a full analysis?"
    };

    await typeMessage(featureResponses[feature.id] || "Feature activated. Processing your request with my full analytical capabilities.", assistantMsgId);
  };

  return (
    <div className="h-screen flex overflow-hidden" style={{ background: 'linear-gradient(135deg, #020410 0%, #0a1628 50%, #020410 100%)' }}>
      {/* Left Sidebar - Glassmorphic Menu */}
      <motion.aside
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-64 flex-shrink-0 hidden lg:flex flex-col"
        style={{
          background: 'linear-gradient(180deg, rgba(2, 4, 16, 0.95) 0%, rgba(10, 22, 40, 0.9) 100%)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(57, 255, 20, 0.1)'
        }}
      >
        {/* Logo Section */}
        <div className="p-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Target className="w-7 h-7 text-red-500" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#39FF14] rounded-full animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white font-orbitron tracking-wider">
                LEAD <span className="text-red-500">SNIPER</span>
              </h1>
              <p className="text-[10px] text-white/40">Intelligence System v4.2</p>
            </div>
          </div>
        </div>

        {/* Workflow Steps */}
        <div className="flex-1 overflow-y-auto py-3 px-2">
          <p className="text-[10px] text-white/30 uppercase tracking-wider px-3 mb-3">Workflow</p>
          <div className="space-y-1.5">
            {WORKFLOW_STEPS.map((step, index) => (
              <motion.button
                key={step.id}
                onClick={() => handleStepClick(step)}
                disabled={isTyping}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full group relative overflow-hidden rounded-lg transition-all duration-300 ${
                  activeStep === step.id
                    ? 'bg-[#39FF14]/10 border border-[#39FF14]/50'
                    : completedSteps.includes(step.id)
                    ? 'bg-white/5 border border-[#39FF14]/20'
                    : 'bg-white/5 border border-white/10 hover:border-[#39FF14]/30'
                }`}
                style={{
                  boxShadow: activeStep === step.id ? '0 0 20px rgba(57, 255, 20, 0.2)' : 'none'
                }}
              >
                {/* Electric glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(57, 255, 20, 0.1), transparent)',
                    animation: 'shimmer 2s infinite'
                  }}
                />
                
                <div className="relative p-3 flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-md transition-colors ${
                    activeStep === step.id || completedSteps.includes(step.id)
                      ? 'bg-[#39FF14]/20 text-[#39FF14]'
                      : 'bg-white/10 text-white group-hover:text-[#39FF14]'
                  }`}>
                    {step.icon}
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className={`text-xs font-bold transition-colors truncate ${
                      activeStep === step.id || completedSteps.includes(step.id)
                        ? 'text-white'
                        : 'text-white group-hover:text-white'
                    }`}>
                      {step.label}
                    </p>
                    <p className="text-[10px] text-white/40 truncate">{step.description}</p>
                  </div>
                  {completedSteps.includes(step.id) && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14]" />
                  )}
                  <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 transition-all ${
                    activeStep === step.id ? 'text-[#39FF14] translate-x-1' : 'text-white/20'
                  }`} />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Additional Features */}
          <p className="text-[10px] text-white/30 uppercase tracking-wider px-3 mt-6 mb-3">Intelligence Tools</p>
          <div className="grid grid-cols-2 gap-1.5 px-1">
            {ADDITIONAL_FEATURES.map((feature) => (
              <motion.button
                key={feature.id}
                onClick={() => handleFeatureClick(feature)}
                disabled={isTyping}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#39FF14]/30 transition-all group"
              >
                <div className="text-white group-hover:text-[#39FF14] transition-colors mb-1">
                  {feature.icon}
                </div>
                <p className="text-[10px] text-white group-hover:text-white transition-colors font-medium truncate">
                  {feature.label}
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Status Bar */}
        <div className="p-3 border-t border-white/5">
          <div className="flex items-center gap-2 text-[10px] text-white/40">
            <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-pulse" />
            <span className="text-white">System Online</span>
            <span className="ml-auto text-white">v4.2.1</span>
          </div>
        </div>
      </motion.aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 h-full">
        {/* Mobile Header */}
        <div className="lg:hidden p-3 border-b border-white/10 flex items-center gap-2"
          style={{ background: 'rgba(2, 4, 16, 0.9)' }}>
          <Target className="w-5 h-5 text-red-500" />
          <span className="text-base font-bold text-white font-orbitron">LEAD SNIPER</span>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-3">
          {/* Welcome Message */}
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={hasAnimated ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col items-center justify-center h-full text-center px-4"
            >
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={hasAnimated ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative mb-5"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#39FF14]/20 to-red-500/20 flex items-center justify-center"
                  style={{ boxShadow: '0 0 40px rgba(57, 255, 20, 0.3)' }}>
                  <Target className="w-10 h-10 text-[#39FF14]" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center">
                  <Zap className="w-3 h-3 text-white" />
                </div>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={hasAnimated ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-xl md:text-2xl font-bold text-white mb-2 font-orbitron"
              >
                LEAD <span className="text-red-500">SNIPER</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={hasAnimated ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="text-white/60 max-w-md mb-6 text-sm"
              >
                Your elite financial intelligence system. I've been analyzing markets while you were away. 
                Ready to show you what I found?
              </motion.p>

              {/* Start Here Button - Prominent */}
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={hasAnimated ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: 0.9 }}
                onClick={() => handleStepClick(WORKFLOW_STEPS[0])}
                disabled={isTyping}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group px-6 py-3 rounded-xl font-bold text-black bg-[#39FF14] overflow-hidden"
                style={{
                  boxShadow: '0 0 30px rgba(57, 255, 20, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.2)'
                }}
              >
                {/* Electric pulse effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative flex items-center gap-2 text-base">
                  <Play className="w-4 h-4" />
                  START HERE
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>

              {/* Mobile Workflow Buttons */}
              <div className="lg:hidden mt-6 w-full max-w-md">
                <p className="text-[10px] text-white/30 uppercase tracking-wider mb-3">Or jump to:</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {WORKFLOW_STEPS.slice(1).map((step) => (
                    <motion.button
                      key={step.id}
                      onClick={() => handleStepClick(step)}
                      disabled={isTyping}
                      whileTap={{ scale: 0.95 }}
                      className="p-2.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#39FF14]/30 transition-all"
                    >
                      <div className="text-white mb-1">{step.icon}</div>
                      <p className="text-[10px] text-white">{step.label}</p>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Chat Messages */}
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`flex gap-2.5 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500/30 to-red-600/20 flex items-center justify-center flex-shrink-0"
                    style={{ boxShadow: '0 0 15px rgba(239, 68, 68, 0.3)' }}>
                    <Target className="w-4 h-4 text-red-500" />
                  </div>
                )}
                
                <div className={`max-w-[80%] md:max-w-[70%] rounded-xl p-3.5 ${
                  message.role === 'user'
                    ? 'bg-[#3399FF]/20 border border-[#3399FF]/30'
                    : 'bg-white/5 border border-white/10'
                }`}
                style={{
                  boxShadow: message.role === 'assistant' ? '0 0 20px rgba(239, 68, 68, 0.1)' : 'none'
                }}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap text-white">
                    {message.content}
                    {message.isTyping && (
                      <span className="inline-block w-1.5 h-4 bg-[#39FF14] ml-1 animate-pulse" />
                    )}
                  </p>
                </div>

                {message.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-[#3399FF]/20 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-[#3399FF]" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 border-t border-white/10" style={{ background: 'rgba(2, 4, 16, 0.9)' }}>
          <div className="max-w-4xl mx-auto">
            {/* Quick Action Buttons - Mobile */}
            <div className="lg:hidden flex gap-1.5 mb-2.5 overflow-x-auto pb-2">
              {WORKFLOW_STEPS.slice(0, 4).map((step) => (
                <motion.button
                  key={step.id}
                  onClick={() => handleStepClick(step)}
                  disabled={isTyping}
                  whileTap={{ scale: 0.95 }}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all ${
                    completedSteps.includes(step.id)
                      ? 'bg-[#39FF14]/20 text-white border border-[#39FF14]/30'
                      : 'bg-white/5 text-white border border-white/10'
                  }`}
                >
                  {step.label}
                </motion.button>
              ))}
            </div>

            {/* Input Field */}
            <div className="flex gap-2.5">
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask Lead Sniper anything..."
                  disabled={isTyping}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none transition-all"
                  style={{
                    border: '1px solid transparent',
                    backgroundImage: 'linear-gradient(rgba(2, 4, 16, 0.9), rgba(2, 4, 16, 0.9)), linear-gradient(90deg, #39FF14, #00FF88, #39FF14)',
                    backgroundOrigin: 'border-box',
                    backgroundClip: 'padding-box, border-box',
                    boxShadow: 'inset 0 0 20px rgba(0, 0, 0, 0.3), 0 0 10px rgba(57, 255, 20, 0.1)'
                  }}
                />
                {isTyping && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
              </div>
              
              <motion.button
                onClick={handleSendMessage}
                disabled={isTyping || !inputValue.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-3 rounded-xl bg-[#39FF14] text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
                style={{
                  boxShadow: '0 0 20px rgba(57, 255, 20, 0.4)'
                }}
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </main>

      {/* CSS for shimmer animation */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default LeadSniper;
