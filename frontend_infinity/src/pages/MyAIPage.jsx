
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, ArrowLeft, Check, User, MapPin, Mail, 
  Briefcase, HelpCircle, Layers, Activity, TrendingUp, 
  Home, Building2, Globe, Sparkles, Brain, Bot,
  ChevronRight, Loader2, Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';
import GlobalAutomationToggle from '@/components/GlobalAutomationToggle';

// --- Configuration & Data ---

const QUESTIONS = [
  {
    id: 'name',
    step: 1,
    category: "Identity Protocol",
    question: "What is your full name?",
    description: "We'll use this to personalize your neural interface.",
    type: 'text',
    placeholder: "Enter your full name",
    icon: User,
    color: "#39FF14"
  },
  {
    id: 'address',
    step: 2,
    category: "Geospatial Data",
    question: "Where are you located?",
    description: "Required for local market analysis and time-zone synchronization.",
    type: 'text',
    placeholder: "City, State, or Full Address",
    icon: MapPin,
    color: "#0066FF"
  },
  {
    id: 'email',
    step: 3,
    category: "Communication Node",
    question: "What is your email address?",
    description: "Primary channel for critical system alerts and reports.",
    type: 'email',
    placeholder: "name@company.com",
    icon: Mail,
    color: "#39FF14"
  },
  {
    id: 'business',
    step: 4,
    category: "Entity Structure",
    question: "What is your business name?",
    description: "If you don't have one, we can help you build it.",
    type: 'text_optional',
    placeholder: "Acme Corp / Project X",
    optionalText: "I need help defining my business entity",
    icon: Briefcase,
    color: "#D946EF"
  },
  {
    id: 'problemType',
    step: 5,
    category: "Diagnostic Classification",
    question: "What type of challenges are you facing?",
    description: "This helps us select the correct neural architecture.",
    type: 'selection',
    options: [
      { id: 'personal', label: 'Personal Growth', icon: User, color: '#39FF14' },
      { id: 'business', label: 'Business Scaling', icon: Briefcase, color: '#0066FF' },
      { id: 'both', label: 'Holistic (Both)', icon: Layers, color: '#D946EF' },
      { id: 'complicated', label: 'It\'s Complicated', icon: Activity, color: '#FF0055' }
    ],
    icon: HelpCircle,
    color: "#FFA500"
  },
  {
    id: 'problems',
    step: 6,
    category: "Deep Analysis",
    question: "What specific problems do you need to solve?",
    description: "The more detail you provide, the sharper the solution.",
    type: 'textarea',
    placeholder: "e.g., I'm struggling with automating my sales funnel and don't have time for content creation...",
    icon: Activity,
    color: "#FF0000"
  },
  {
    id: 'vision',
    step: 7,
    category: "Future Projection",
    question: "What is your ultimate vision?",
    description: "Define the scale of your ambition.",
    type: 'selection',
    options: [
      { id: 'wealth', label: 'Wealth Generation', icon: TrendingUp, color: '#39FF14' },
      { id: 'family', label: 'Family Legacy', icon: Home, color: '#FFA500' },
      { id: 'corporate', label: 'Corporate Empire', icon: Building2, color: '#0066FF' },
      { id: 'enterprise', label: 'Global Enterprise', icon: Globe, color: '#D946EF' }
    ],
    icon: Sparkles,
    color: "#39FF14"
  }
];

// Mock Architectures for Recommendation
const RECOMMENDED_AGENTS = {
  wealth: { name: 'Titan Advisor', role: 'Financial Strategist', color: '#39FF14', desc: 'Specialized in asset allocation, market prediction, and wealth compounding strategies.' },
  family: { name: 'Legacy Guardian', role: 'Estate Manager', color: '#FFA500', desc: 'Focuses on sustainable growth, legal protection, and multi-generational planning.' },
  corporate: { name: 'Nexus Prime', role: 'Chief Operations AI', color: '#0066FF', desc: 'Optimizes workflows, automates HR tasks, and streamlines operational efficiency.' },
  enterprise: { name: 'Global Overseer', role: 'Enterprise Architect', color: '#D946EF', desc: 'Manages cross-border compliance, large-scale logistics, and global market penetration.' },
  default: { name: 'Genesis Core', role: 'General Intelligence', color: '#FFFFFF', desc: 'An adaptable unit ready to be trained for any specific set of tasks.' }
};

// --- Main Component ---

const MyAIPage = () => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  
  // Load progress from localStorage
  useEffect(() => {
    const savedAnswers = localStorage.getItem('my_ai_questionnaire');
    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers));
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem('my_ai_questionnaire', JSON.stringify(answers));
  }, [answers]);

  const handleAnswer = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    const currentQ = QUESTIONS[currentStep];
    
    // Validation
    if (!answers[currentQ.id] && currentQ.type !== 'text_optional') {
      toast({
        title: "Input Required",
        description: "Please provide an answer to proceed.",
        variant: "destructive"
      });
      return;
    }

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      finishQuestionnaire();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const finishQuestionnaire = () => {
    setIsAnalyzing(true);
    
    // Simulate AI Analysis
    setTimeout(() => {
      const vision = answers.vision || 'default';
      const agent = RECOMMENDED_AGENTS[vision] || RECOMMENDED_AGENTS.default;
      setRecommendation(agent);
      setIsAnalyzing(false);
    }, 2500);
  };

  const handleRestart = () => {
    setRecommendation(null);
    setCurrentStep(0);
    setAnswers({});
    localStorage.removeItem('my_ai_questionnaire');
  };

  const renderInput = (question) => {
    switch (question.type) {
      case 'text':
      case 'email':
        return (
          <Input 
            autoFocus
            type={question.type}
            placeholder={question.placeholder}
            value={answers[question.id] || ''}
            onChange={(e) => handleAnswer(question.id, e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleNext()}
            className="h-14 text-lg bg-black/40 border-white/20 focus:border-[#39FF14] transition-all"
          />
        );
      case 'text_optional':
        return (
          <div className="space-y-4">
            <Input 
              autoFocus
              placeholder={question.placeholder}
              value={answers[question.id] || ''}
              onChange={(e) => handleAnswer(question.id, e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleNext()}
              className="h-14 text-lg bg-black/40 border-white/20 focus:border-[#39FF14] transition-all"
            />
            <div className="flex items-center gap-2">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs text-white/30 uppercase font-bold">OR</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <button 
              onClick={() => {
                handleAnswer(question.id, "NEEDS_DEFINITION");
                handleNext();
              }}
              className="w-full py-3 rounded-lg border border-[#0066FF]/30 bg-[#0066FF]/10 text-[#0066FF] hover:bg-[#0066FF]/20 hover:border-[#0066FF] transition-all text-sm font-bold uppercase tracking-wider"
            >
              {question.optionalText}
            </button>
          </div>
        );
      case 'textarea':
        return (
          <textarea 
            autoFocus
            placeholder={question.placeholder}
            value={answers[question.id] || ''}
            onChange={(e) => handleAnswer(question.id, e.target.value)}
            className="w-full h-40 rounded-xl bg-black/40 border border-white/20 p-4 text-white focus:outline-none focus:border-[#39FF14] resize-none transition-all"
          />
        );
      case 'selection':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => {
                  handleAnswer(question.id, opt.id);
                  // Auto advance for selection
                  if (currentStep < QUESTIONS.length - 1) {
                    setTimeout(() => setCurrentStep(prev => prev + 1), 200);
                  } else {
                    finishQuestionnaire();
                  }
                }}
                className={cn(
                  "p-6 rounded-xl border flex flex-col items-center gap-3 transition-all duration-300 group",
                  answers[question.id] === opt.id 
                    ? `bg-[${opt.color}]/10 border-[${opt.color}] shadow-[0_0_20px_${opt.color}40]`
                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30"
                )}
                style={{
                  borderColor: answers[question.id] === opt.id ? opt.color : undefined
                }}
              >
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ 
                    backgroundColor: `${opt.color}20`,
                    color: opt.color 
                  }}
                >
                  <opt.icon size={24} />
                </div>
                <span 
                  className="font-bold text-white group-hover:text-white transition-colors"
                  style={{ color: answers[question.id] === opt.id ? opt.color : 'white' }}
                >
                  {opt.label}
                </span>
              </button>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  // --- Render Result View ---
  if (recommendation) {
    return (
      <div className="min-h-screen bg-[#020410] pt-24 pb-12 px-4 flex items-center justify-center">
        <Helmet><title>Analysis Complete | Infinity X</title></Helmet>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-4xl w-full"
        >
          <div className="glass-panel p-8 md:p-12 rounded-3xl border border-[#39FF14]/30 shadow-[0_0_50px_rgba(57,255,20,0.15)] relative overflow-hidden text-center">
             {/* Background Glow */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-[#39FF14]/10 to-transparent blur-3xl pointer-events-none" />

             <motion.div 
               initial={{ y: -20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.2 }}
               className="mb-8 inline-flex items-center justify-center p-4 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/50 text-[#39FF14] shadow-[0_0_30px_rgba(57,255,20,0.3)]"
             >
                <Brain size={48} />
             </motion.div>

             <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
               ANALYSIS <span className="text-[#39FF14]">COMPLETE</span>
             </h2>
             
             <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
               Based on your profile, we have identified the optimal neural architecture to accelerate your vision.
             </p>

             <div className="bg-black/40 border border-white/10 rounded-2xl p-6 md:p-8 max-w-xl mx-auto mb-10 transform hover:scale-105 transition-transform duration-500 hover:border-[#39FF14]/50 group">
                <div className="text-sm font-bold text-white/40 uppercase tracking-widest mb-2">Recommended Unit</div>
                <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-[#39FF14] transition-colors">
                  {recommendation.name}
                </h3>
                <div 
                  className="inline-block px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-4"
                  style={{ backgroundColor: `${recommendation.color}20`, color: recommendation.color }}
                >
                  {recommendation.role}
                </div>
                <p className="text-white/70 leading-relaxed">
                  {recommendation.desc}
                </p>
             </div>

             <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => toast({ title: "Agent Provisioned", description: "Initialization sequence started.", className: "bg-[#39FF14] text-black" })}
                  className="h-14 px-8 bg-[#39FF14] text-black text-lg font-bold hover:bg-[#32cc12] shadow-[0_0_20px_rgba(57,255,20,0.4)]"
                >
                  Initialize Agent
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleRestart}
                  className="h-14 px-8 border-white/20 text-white hover:bg-white/10"
                >
                  Restart Analysis
                </Button>
             </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // --- Render Loading View ---
  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-[#020410] flex flex-col items-center justify-center p-4">
        <Helmet><title>Processing... | Infinity X</title></Helmet>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="mb-8 text-[#39FF14]"
        >
          <Loader2 size={64} />
        </motion.div>
        <h2 className="text-2xl font-bold text-white mb-2 animate-pulse">Processing Neural Data...</h2>
        <p className="text-white/40 font-mono">Aligning your requirements with 20+ archetype vectors.</p>
      </div>
    );
  }

  // --- Render Questionnaire View ---
  const currentQ = QUESTIONS[currentStep];
  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-[#020410] pt-24 pb-12 px-4 md:px-8 flex flex-col">
      <Helmet><title>Setup Agent | Infinity X</title></Helmet>

      {/* Header with Automation Toggle */}
      <div className="max-w-5xl mx-auto w-full flex justify-between items-start mb-8 md:mb-12">
        <div className="hidden md:block">
           <h1 className="text-xl font-bold text-white tracking-widest flex items-center gap-2">
             <Bot size={24} className="text-[#39FF14]" /> AGENT BUILDER
           </h1>
           <p className="text-xs text-white/40 mt-1 uppercase tracking-wider">v2.1 Questionnaire Flow</p>
        </div>
        <GlobalAutomationToggle />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-2xl">
          
          {/* Progress Bar */}
          <div className="mb-8 md:mb-12">
             <div className="flex justify-between text-xs font-bold text-white/40 uppercase tracking-widest mb-3">
                <span>Step {currentStep + 1} of {QUESTIONS.length}</span>
                <span>{Math.round(progress)}% Complete</span>
             </div>
             <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                   className="h-full bg-gradient-to-r from-[#0066FF] to-[#39FF14]"
                   initial={{ width: 0 }}
                   animate={{ width: `${progress}%` }}
                   transition={{ duration: 0.5 }}
                />
             </div>
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
             <motion.div
               key={currentQ.id}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               transition={{ duration: 0.3 }}
               className="glass-panel p-6 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-xl"
             >
                {/* Decorative Icon Background */}
                <div className="absolute top-0 right-0 -mr-10 -mt-10 opacity-5 pointer-events-none">
                   <currentQ.icon size={200} />
                </div>

                <div className="relative z-10">
                   {/* Category Badge */}
                   <div 
                     className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6 border bg-opacity-10 backdrop-blur-sm"
                     style={{ 
                       borderColor: `${currentQ.color}40`, 
                       backgroundColor: `${currentQ.color}10`, 
                       color: currentQ.color 
                     }}
                   >
                      <currentQ.icon size={12} /> {currentQ.category}
                   </div>

                   {/* Question Title */}
                   <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                      {currentQ.question}
                   </h2>
                   
                   {/* Description */}
                   <p className="text-lg text-white/60 mb-8 font-light">
                      {currentQ.description}
                   </p>

                   {/* Input Area */}
                   <div className="mb-8">
                      {renderInput(currentQ)}
                   </div>

                   {/* Navigation */}
                   <div className="flex items-center justify-between pt-6 border-t border-white/5">
                      <Button
                        variant="ghost" 
                        onClick={handleBack}
                        disabled={currentStep === 0}
                        className={cn(
                          "text-white/40 hover:text-white px-0",
                          currentStep === 0 && "opacity-0 pointer-events-none"
                        )}
                      >
                         <ArrowLeft size={16} className="mr-2" /> Back
                      </Button>

                      {currentQ.type !== 'selection' && (
                        <Button 
                           onClick={handleNext}
                           className="bg-[#39FF14] text-black font-bold hover:bg-[#32cc12] px-8 h-12 shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:shadow-[0_0_30px_rgba(57,255,20,0.5)] transition-all"
                        >
                           {currentStep === QUESTIONS.length - 1 ? 'Analyze' : 'Next'} <ArrowRight size={16} className="ml-2" />
                        </Button>
                      )}
                   </div>
                </div>
             </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
};

export default MyAIPage;
