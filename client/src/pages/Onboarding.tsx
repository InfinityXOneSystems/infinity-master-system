import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Loader2, Sparkles, ArrowRight, Check } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

const QUESTIONS = [
  {
    id: 1,
    question: "What's your biggest challenge or goal right now?",
    placeholder: "Tell me about what you're trying to achieve or overcome...",
  },
  {
    id: 2,
    question: "What industry or field are you in?",
    placeholder: "E.g., technology, finance, healthcare, education...",
  },
  {
    id: 3,
    question: "What's your role or what do you do?",
    placeholder: "E.g., entrepreneur, executive, developer, investor...",
  },
  {
    id: 4,
    question: "What kind of help would be most valuable to you?",
    placeholder: "E.g., strategy, execution, technical guidance, growth...",
  },
  {
    id: 5,
    question: "If you could have a conversation with any expert, who would it be and why?",
    placeholder: "Think about the type of guidance you're seeking...",
  },
];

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

    // Save current answer
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = currentAnswer;
    setAnswers(newAnswers);

    // Simulate AI thinking
    setIsThinking(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Generate AI response based on question
    const responses = [
      "I hear you. That's a significant challenge, and it's great that you're being proactive about it. Let's find the right expertise to help you break through.",
      "Interesting! That industry has unique dynamics. I'm thinking about which expert would understand those nuances best.",
      "Got it. Your role requires a specific blend of skills and perspective. Let me match you with someone who's walked that path.",
      "Perfect. That kind of support can make all the difference. I'm narrowing down the ideal advisor for you.",
      "Excellent insight! That tells me exactly what kind of guidance will resonate with you. Let me show you who can help.",
    ];
    
    setAiResponse(responses[currentQuestion]);
    setIsThinking(false);

    // Move to next question or finish
    if (currentQuestion < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
        setCurrentAnswer("");
        setAiResponse("");
      }, 2000);
    } else {
      // Save to database and redirect to agent builder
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

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#001a33] via-[#002b4d] to-[#003d1a] text-white relative overflow-hidden flex items-center justify-center">
        {/* Background Glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500/20 to-transparent blur-3xl" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-500/20 to-transparent blur-3xl" />
        </div>
        
        <Card className="bg-white/5 border-white/10 max-w-md w-full mx-4 relative z-10">
          <CardHeader className="text-center">
            <Sparkles className="w-12 h-12 mx-auto mb-4 text-green-400" />
            <CardTitle className="text-2xl text-white">Welcome to InfinityXAI</CardTitle>
            <CardDescription className="text-gray-300">
              Please log in to start your personalized onboarding experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full bg-green-500 hover:bg-green-600 text-black">
              <a href={getLoginUrl()}>Login to Continue</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001a33] via-[#002b4d] to-[#003d1a] text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500/20 to-transparent blur-3xl" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-500/20 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Let's Get to Know You
            </h1>
            <p className="text-gray-300">
              Answer a few questions so we can match you with the perfect AI agent
            </p>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Question {currentQuestion + 1} of {QUESTIONS.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question Card */}
          <Card className="bg-white/5 border-white/10 mb-6">
            <CardHeader>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl text-white mb-2">
                    {QUESTIONS[currentQuestion].question}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Take your time and be as specific as you'd like
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder={QUESTIONS[currentQuestion].placeholder}
                className="min-h-[120px] bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                disabled={isThinking}
              />

              {/* AI Response */}
              {aiResponse && (
                <div className="flex items-start gap-3 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-300">{aiResponse}</p>
                </div>
              )}

              <div className="flex justify-between items-center pt-4">
                <div className="text-sm text-gray-400">
                  {currentQuestion > 0 && (
                    <span>{currentQuestion} question{currentQuestion > 1 ? 's' : ''} answered</span>
                  )}
                </div>
                <Button
                  onClick={handleNext}
                  disabled={!currentAnswer.trim() || isThinking}
                  className="bg-green-500 hover:bg-green-600 text-black"
                >
                  {isThinking ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Thinking...
                    </>
                  ) : currentQuestion < QUESTIONS.length - 1 ? (
                    <>
                      Next Question
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  ) : (
                    <>
                      Find My Agent
                      <Sparkles className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Completed Questions */}
          {currentQuestion > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                Your Answers
              </h3>
              {answers.slice(0, currentQuestion).map((answer, index) => (
                answer && (
                  <Card key={index} className="bg-white/5 border-white/10">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-green-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-400 mb-1">
                            {QUESTIONS[index].question}
                          </p>
                          <p className="text-sm text-white">{answer}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
