import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Loader2, Sparkles, ArrowRight, Check, Shield, Zap, Brain } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

const QUESTIONS = [
  {
    id: 1,
    question: "What's your biggest challenge or goal right now?",
    placeholder: "Tell me about what you're trying to achieve or overcome...",
    icon: Brain,
    color: "#3B82F6"
  },
  {
    id: 2,
    question: "What industry or field are you in?",
    placeholder: "E.g., technology, finance, healthcare, education...",
    icon: Zap,
    color: "#8B5CF6"
  },
  {
    id: 3,
    question: "What's your role or what do you do?",
    placeholder: "E.g., entrepreneur, executive, developer, investor...",
    icon: Shield,
    color: "#EC4899"
  },
  {
    id: 4,
    question: "What kind of help would be most valuable to you?",
    placeholder: "E.g., strategy, execution, technical guidance, growth...",
    icon: Sparkles,
    color: "#10B981"
  },
  {
    id: 5,
    question: "If you could have a conversation with any expert, who would it be and why?",
    placeholder: "Think about the type of guidance you're seeking...",
    icon: Brain,
    color: "#F59E0B"
  },
];

// Floating particles component
const FloatingParticles = ({ color }: { color: string }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: color,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            boxShadow: `0 0 10px ${color}`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

export default function Onboarding() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>(["", "", "", "", ""]);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const saveResponse = trpc.onboarding.saveResponses.useMutation();

  const handleNext = async () => {
    if (!currentAnswer.trim()) return;

    const newAnswers = [...answers];
    newAnswers[currentQuestion] = currentAnswer;
    setAnswers(newAnswers);

    setIsThinking(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const responses = [
      "I hear you. That's a significant challenge, and it's great that you're being proactive about it. Let's find the right expertise to help you break through.",
      "Interesting! That industry has unique dynamics. I'm thinking about which expert would understand those nuances best.",
      "Got it. Your role requires a specific blend of skills and perspective. Let me match you with someone who's walked that path.",
      "Perfect. That kind of support can make all the difference. I'm narrowing down the ideal advisor for you.",
      "Excellent insight! That tells me exactly what kind of guidance will resonate with you. Let me show you who can help.",
    ];
    
    setAiResponse(responses[currentQuestion]);
    setIsThinking(false);

    if (currentQuestion < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
        setCurrentAnswer("");
        setAiResponse("");
      }, 2000);
    } else {
      if (isAuthenticated && user) {
        await saveResponse.mutateAsync({
          question1: newAnswers[0],
          question2: newAnswers[1],
          question3: newAnswers[2],
          question4: newAnswers[3],
          question5: newAnswers[4],
        });
      }
      
      setTimeout(() => {
        setLocation("/agent-builder");
      }, 2000);
    }
  };

  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;
  const currentQ = QUESTIONS[currentQuestion];
  const Icon = currentQ.icon;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen w-full bg-black relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.1)_0%,_transparent_70%)]" />
        <FloatingParticles color="#3B82F6" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 w-full max-w-md mx-4 p-8 rounded-2xl"
          style={{
            background: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/50">
              <Shield className="w-8 h-8 text-blue-400" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Welcome to Infinity X</h1>
            <p className="text-white/60 text-sm">Please log in to begin your journey</p>
          </div>

          <Button 
            asChild 
            className="w-full bg-blue-500 hover:bg-blue-600 text-white"
          >
            <a href={getLoginUrl()}>Login to Continue</a>
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-black relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.1)_0%,_transparent_70%)]" />
      
      {/* Floating particles */}
      <FloatingParticles color={currentQ.color} />

      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Let's Get to Know You
            </h1>
            <p className="text-white/60 text-lg">
              Answer a few questions so we can match you with the perfect AI agent
            </p>
          </motion.div>

          {/* Progress */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8"
          >
            <div className="flex justify-between text-sm text-white/60 mb-2">
              <span>Question {currentQuestion + 1} of {QUESTIONS.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${currentQ.color}, ${currentQ.color}dd)` }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="p-8 rounded-2xl mb-6"
              style={{
                background: 'rgba(0, 0, 0, 0.4)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${currentQ.color}33`,
                boxShadow: `0 0 30px ${currentQ.color}22`,
              }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${currentQ.color}22`,
                    border: `1px solid ${currentQ.color}66`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: currentQ.color }} />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {currentQ.question}
                  </h2>
                  <p className="text-white/60">
                    Take your time and be as specific as you'd like
                  </p>
                </div>
              </div>

              <Textarea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder={currentQ.placeholder}
                className="min-h-[150px] bg-black/40 border-white/10 text-white placeholder:text-white/40 focus:border-white/30 transition-colors mb-4"
                disabled={isThinking}
              />

              {/* AI Response */}
              <AnimatePresence>
                {aiResponse && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-start gap-3 p-4 rounded-xl mb-4"
                    style={{
                      background: `${currentQ.color}11`,
                      border: `1px solid ${currentQ.color}33`,
                    }}
                  >
                    <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: currentQ.color }} />
                    <p className="text-sm text-white/80">{aiResponse}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-between items-center pt-4">
                <div className="text-sm text-white/40">
                  {currentQuestion > 0 && (
                    <span>{currentQuestion} question{currentQuestion > 1 ? 's' : ''} answered</span>
                  )}
                </div>
                <Button
                  onClick={handleNext}
                  disabled={!currentAnswer.trim() || isThinking}
                  className="text-white font-medium"
                  style={{
                    background: currentAnswer.trim() && !isThinking ? currentQ.color : 'rgba(255,255,255,0.1)',
                    opacity: currentAnswer.trim() && !isThinking ? 1 : 0.5,
                  }}
                >
                  {isThinking ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Thinking...
                    </>
                  ) : currentQuestion === QUESTIONS.length - 1 ? (
                    <>
                      Complete
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Question indicators */}
          <div className="flex justify-center gap-2">
            {QUESTIONS.map((q, i) => (
              <motion.div
                key={q.id}
                className="w-2 h-2 rounded-full"
                style={{
                  background: i <= currentQuestion ? q.color : 'rgba(255,255,255,0.2)',
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
