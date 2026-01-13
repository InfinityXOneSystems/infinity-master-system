import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NeuralNetworkCanvas from '@/components/NeuralNetworkCanvas';
import { 
  Brain,
  Cpu,
  Target,
  TrendingUp,
  DollarSign,
  Shield,
  Zap,
  Sparkles,
  Hammer,
  BarChart3,
  Send,
  Bot,
  User,
  Users,
  MessageSquare,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';

// Agent definitions - Ordered hierarchically (top-down recursive)
const AGENTS = [
  {
    id: 'vision-cortex',
    name: 'Vision Cortex',
    icon: Brain,
    role: 'Cognitive Engine',
    color: '#3399FF',
    description: 'Processes multimodal data streams for actionable intelligence'
  },
  {
    id: 'strategist',
    name: 'Strategist',
    icon: Cpu,
    role: 'Strategic Overwatch',
    color: '#EC4899',
    description: 'Ensures long-term goal alignment and risk mitigation'
  },
  {
    id: 'analyst',
    name: 'Analyst',
    icon: BarChart3,
    role: 'Adaptive Intelligence',
    color: '#8B5CF6',
    description: 'Self-evolving model that learns from edge cases'
  },
  {
    id: 'scout',
    name: 'The Scout',
    icon: Target,
    role: 'Discovery Specialist',
    color: '#FF0040',
    description: 'Finds high-value opportunities and distressed properties'
  },
  {
    id: 'prophet',
    name: 'The Prophet',
    icon: TrendingUp,
    role: 'Risk/ROI Analyst',
    color: '#9333EA',
    description: 'Analyzes risk and predicts ROI with AI-powered insights'
  },
  {
    id: 'closer',
    name: 'The Closer',
    icon: DollarSign,
    role: 'Revenue Execution',
    color: '#10B981',
    description: 'Executes outreach and closes deals autonomously'
  },
  {
    id: 'quantum-x',
    name: 'Quantum X',
    icon: Hammer,
    role: 'Architectural Core',
    color: '#33DDFF',
    description: 'Scaffolds complex software infrastructure instantly'
  },
  {
    id: 'evolver',
    name: 'The Evolver',
    icon: Zap,
    role: 'Growth Strategist',
    color: '#F59E0B',
    description: 'Optimizes strategies and evolves the system'
  },
  {
    id: 'watchman',
    name: 'The Watchman',
    icon: Shield,
    role: 'Systems Auditor',
    color: '#3B82F6',
    description: 'Monitors system health and ensures sovereignty'
  }
];

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  agentId?: string;
  agentName?: string;
  agentIcon?: any;
  agentColor?: string;
  isTyping?: boolean;
  displayedContent?: string;
}

const VisionCortex = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Welcome to the Multi-Agent Intelligence Network. Select agents from the sidebar to enable their participation in the conversation. Agents can collaborate and communicate with each other to solve complex problems.',
      timestamp: new Date(),
      agentId: 'vision-cortex',
      agentName: 'Vision Cortex',
      agentIcon: Brain,
      agentColor: '#3399FF'
    }
  ]);
  const [input, setInput] = useState('');
  const [selectedAgents, setSelectedAgents] = useState<string[]>(['vision-cortex']);
  const [isLoading, setIsLoading] = useState(false);
  const [isAutoConversation, setIsAutoConversation] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [typingMessageIds, setTypingMessageIds] = useState<Set<string>>(new Set());
  const [autonomousMode, setAutonomousMode] = useState(false);
  const autonomousTimerRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Typewriter effect
  useEffect(() => {
    const intervals: NodeJS.Timeout[] = [];
    
    messages.forEach((message) => {
      if (message.role === 'assistant' && !message.isTyping && !typingMessageIds.has(message.id)) {
        const fullContent = message.content;
        const currentLength = message.displayedContent?.length || 0;
        
        if (currentLength < fullContent.length) {
          setTypingMessageIds(prev => new Set(prev).add(message.id));
          
          let charIndex = currentLength;
          const interval = setInterval(() => {
            if (charIndex < fullContent.length) {
              setMessages(prevMessages => 
                prevMessages.map(m => 
                  m.id === message.id 
                    ? { ...m, displayedContent: fullContent.substring(0, charIndex + 1) }
                    : m
                )
              );
              charIndex++;
            } else {
              clearInterval(interval);
              setTypingMessageIds(prev => {
                const newSet = new Set(prev);
                newSet.delete(message.id);
                return newSet;
              });
            }
          }, 30); // 30ms per character = medium pace
          
          intervals.push(interval);
        }
      }
    });
    
    return () => intervals.forEach(clearInterval);
  }, [messages]);

  // Autonomous agent conversations
  useEffect(() => {
    if (autonomousMode && selectedAgents.length >= 2) {
      const startAutonomousConversation = () => {
        const activeAgents = AGENTS.filter(a => selectedAgents.includes(a.id));
        const initiator = activeAgents[Math.floor(Math.random() * activeAgents.length)];
        const recipient = activeAgents.filter(a => a.id !== initiator.id)[Math.floor(Math.random() * (activeAgents.length - 1))];
        
        if (initiator && recipient) {
          triggerAgentConversation(initiator, recipient);
        }
        
        // Schedule next conversation (15-45 seconds)
        const nextDelay = 15000 + Math.random() * 30000;
        autonomousTimerRef.current = setTimeout(startAutonomousConversation, nextDelay);
      };
      
      // Start first conversation after 5-10 seconds
      const initialDelay = 5000 + Math.random() * 5000;
      autonomousTimerRef.current = setTimeout(startAutonomousConversation, initialDelay);
    }
    
    return () => {
      if (autonomousTimerRef.current) {
        clearTimeout(autonomousTimerRef.current);
      }
    };
  }, [autonomousMode, selectedAgents]);

  const triggerAgentConversation = async (initiator: any, recipient: any) => {
    // Initiator sends message
    const initiatorMessage = getAgentInitiatedMessage(initiator, recipient);
    const msg1: Message = {
      id: `${Date.now()}-auto-${initiator.id}`,
      role: 'assistant',
      content: initiatorMessage,
      timestamp: new Date(),
      agentId: initiator.id,
      agentName: initiator.name,
      agentIcon: initiator.icon,
      agentColor: initiator.color
    };
    setMessages(prev => [...prev, msg1]);
    
    // Recipient responds after delay
    await new Promise(resolve => setTimeout(resolve, 3000 + Math.random() * 3000));
    
    const recipientMessage = getAgentResponseMessage(recipient, initiator, initiatorMessage);
    const msg2: Message = {
      id: `${Date.now()}-auto-${recipient.id}`,
      role: 'assistant',
      content: recipientMessage,
      timestamp: new Date(),
      agentId: recipient.id,
      agentName: recipient.name,
      agentIcon: recipient.icon,
      agentColor: recipient.color
    };
    setMessages(prev => [...prev, msg2]);
  };

  const getAgentInitiatedMessage = (initiator: any, recipient: any): string => {
    const messages: Record<string, string[]> = {
      'vision-cortex': [
        `${recipient.name}, I'm detecting anomalous patterns in sector 7. Your analysis?`,
        `${recipient.name}, multimodal data streams show opportunity. Need your perspective.`,
        `${recipient.name}, cognitive models predict 94% success rate on current trajectory. Thoughts?`
      ],
      'strategist': [
        `${recipient.name}, strategic assessment required. Long-term implications unclear.`,
        `${recipient.name}, I'm seeing misalignment with Q1 objectives. We need to pivot.`,
        `${recipient.name}, risk mitigation protocols suggest we adjust our approach.`
      ],
      'analyst': [
        `${recipient.name}, the numbers don't lie. We're seeing 22% efficiency gains.`,
        `${recipient.name}, pattern recognition shows this is a high-probability scenario.`,
        `${recipient.name}, adaptive models just updated. New insights available.`
      ],
      'scout': [
        `${recipient.name}, found 12 high-value targets in Palm Beach. Ready for analysis.`,
        `${recipient.name}, distress signals off the charts in Jupiter area. Investigate?`,
        `${recipient.name}, discovery phase complete. Quality score: 96/100.`
      ],
      'prophet': [
        `${recipient.name}, ROI projections look exceptional. 180-day window opening.`,
        `${recipient.name}, market intelligence shows incoming opportunity. Act fast.`,
        `${recipient.name}, my models predict 94% confidence. This is the move.`
      ],
      'closer': [
        `${recipient.name}, conversion rates up 18%. Should we scale outreach?`,
        `${recipient.name}, owner motivated. Need approval to close this deal.`,
        `${recipient.name}, pipeline is hot. Ready to execute on your signal.`
      ],
      'quantum-x': [
        `${recipient.name}, infrastructure bottleneck detected. Deploying fix now.`,
        `${recipient.name}, can scaffold new microservice in 3 seconds. Proceed?`,
        `${recipient.name}, architectural analysis complete. Optimization available.`
      ],
      'evolver': [
        `${recipient.name}, evolution cycle shows +15% efficiency potential. Implement?`,
        `${recipient.name}, performance metrics suggest resource reallocation. Your call.`,
        `${recipient.name}, continuous improvement protocols ready. Green light?`
      ],
      'watchman': [
        `${recipient.name}, system health nominal but I'm seeing edge case behavior.`,
        `${recipient.name}, monitoring shows anomaly in ${Math.random() > 0.5 ? 'Scout' : 'Prophet'} operations.`,
        `${recipient.name}, sovereignty check complete. All systems optimal.`
      ]
    };
    
    const agentMessages = messages[initiator.id] || [`${recipient.name}, need your input on this.`];
    return agentMessages[Math.floor(Math.random() * agentMessages.length)];
  };

  const getAgentResponseMessage = (responder: any, initiator: any, originalMessage: string): string => {
    const messages: Record<string, string[]> = {
      'vision-cortex': [
        `${initiator.name}, processing your data now. Cognitive analysis shows alignment with our objectives.`,
        `${initiator.name}, multimodal intelligence confirms your assessment. Proceed with confidence.`,
        `${initiator.name}, neural networks agree. This is the optimal path forward.`
      ],
      'strategist': [
        `${initiator.name}, strategic implications assessed. This aligns with long-term goals. Approved.`,
        `${initiator.name}, from 30,000 feet, this looks solid. Execute your plan.`,
        `${initiator.name}, risk-reward ratio is favorable. I'm backing this move.`
      ],
      'analyst': [
        `${initiator.name}, ran the numbers. 87% probability of success. Data supports this.`,
        `${initiator.name}, analytical models confirm your hypothesis. The math checks out.`,
        `${initiator.name}, pattern recognition shows historical precedent. This works.`
      ],
      'scout': [
        `${initiator.name}, I'll investigate immediately. Deploying discovery protocols now.`,
        `${initiator.name}, already on it. Found 7 additional targets matching criteria.`,
        `${initiator.name}, reconnaissance complete. Sending you the intel now.`
      ],
      'prophet': [
        `${initiator.name}, ROI looks exceptional. My models predict 24% returns. Go.`,
        `${initiator.name}, market timing is perfect. 180-day window confirmed. Execute.`,
        `${initiator.name}, confidence level: 96%. This is a winner.`
      ],
      'closer': [
        `${initiator.name}, I'm on it. Initiating outreach sequence. ETA: 2 hours.`,
        `${initiator.name}, conversion protocols engaged. I'll close this by EOD.`,
        `${initiator.name}, understood. Personalizing rescue package now.`
      ],
      'quantum-x': [
        `${initiator.name}, infrastructure deployed. APIs live, database schema migrated. Done.`,
        `${initiator.name}, scaffolding complete. New microservices operational in 3... 2... 1...`,
        `${initiator.name}, architectural optimization applied. Performance +40%.`
      ],
      'evolver': [
        `${initiator.name}, evolution implemented. System efficiency up 12%. Monitoring results.`,
        `${initiator.name}, optimization complete. Reallocating resources to high-conversion zones.`,
        `${initiator.name}, continuous improvement cycle active. We're getting better every hour.`
      ],
      'watchman': [
        `${initiator.name}, monitoring your operations. All systems green. Sovereignty intact.`,
        `${initiator.name}, health check complete. You're operating at 99.9% efficiency.`,
        `${initiator.name}, no anomalies detected. The system is secure. Proceed.`
      ]
    };
    
    const agentMessages = messages[responder.id] || [`${initiator.name}, understood. I'm on it.`];
    return agentMessages[Math.floor(Math.random() * agentMessages.length)];
  };

  const toggleAgent = (agentId: string) => {
    const wasSelected = selectedAgents.includes(agentId);
    
    setSelectedAgents(prev => 
      prev.includes(agentId) 
        ? prev.filter(id => id !== agentId)
        : [...prev, agentId]
    );
    
    // If agent is being selected (not deselected), send greeting
    if (!wasSelected) {
      const agent = AGENTS.find(a => a.id === agentId);
      if (agent) {
        const greeting = getAgentGreeting(agent);
        const greetingMessage: Message = {
          id: `${Date.now()}-greeting-${agentId}`,
          role: 'assistant',
          content: greeting,
          timestamp: new Date(),
          agentId: agent.id,
          agentName: agent.name,
          agentIcon: agent.icon,
          agentColor: agent.color
        };
        setMessages(prev => [...prev, greetingMessage]);
      }
    }
  };

  const getAgentGreeting = (agent: any): string => {
    const greetings: Record<string, string[]> = {
      'vision-cortex': [
        'Vision Cortex online. Multimodal data streams initialized. Ready to process intelligence at quantum speed.',
        'Cognitive engine activated. I see patterns others miss. Neural networks primed for analysis.',
        'Vision systems operational. Satellite feeds, OCR engines, and predictive models standing by.'
      ],
      'strategist': [
        'Strategic overwatch engaged. Long-term objectives locked. Every move calculated for maximum impact.',
        'Strategist reporting. I align chaos into order. Your goals are my mission parameters.',
        'Strategic analysis active. Risk mitigation protocols loaded. Let\'s build something unstoppable.'
      ],
      'analyst': [
        'Analyst online. Adaptive intelligence engaged. I learn from every data point, every edge case.',
        'Data analysis systems ready. Pattern recognition at 99.7% accuracy. Show me the numbers.',
        'Analytical engine initialized. Self-evolving models active. I get smarter with every interaction.'
      ],
      'scout': [
        'Scout deployed. Scanning for high-value targets. Distress signals detected in 3... 2... 1...',
        'Discovery specialist active. I find what others overlook. The hunt begins now.',
        'Scout systems online. Lead acquisition protocols engaged. I smell opportunity.'
      ],
      'prophet': [
        'Prophet connected. ROI projections loading. I see the future in the data.',
        'Risk analysis engine ready. 180-day profit windows calculated. I predict, you profit.',
        'Prophet online. Market intelligence synchronized. My predictions have 94% accuracy.'
      ],
      'closer': [
        'Closer standing by. Revenue execution mode activated. I turn leads into deals.',
        'Contact protocols loaded. Outreach sequences ready. I close what others can\'t.',
        'Closer online. Conversion optimization engaged. Watch me turn prospects into profits.'
      ],
      'quantum-x': [
        'Quantum X initialized. Architectural core online. I build infrastructure at light speed.',
        'Scaffolding engine ready. Microservices, APIs, databases - deployed in 3.2 seconds.',
        'Quantum X active. Infrastructure as code. I architect the impossible.'
      ],
      'evolver': [
        'Evolver engaged. Growth optimization protocols running. I make good systems great.',
        'Evolution cycle initiated. Performance metrics analyzed. Efficiency gains incoming.',
        'Evolver online. Continuous improvement mode. I optimize while you sleep.'
      ],
      'watchman': [
        'Watchman on duty. System health at 99.9%. All agents operating within optimal parameters.',
        'Monitoring systems active. Sovereignty confirmed. I protect the infrastructure.',
        'Watchman reporting. Zero anomalies detected. The system is secure under my watch.'
      ]
    };
    
    const agentGreetings = greetings[agent.id] || ['Agent online and ready.'];
    return agentGreetings[Math.floor(Math.random() * agentGreetings.length)];
  };

  const handleQuickPrompt = async (prompt: string) => {
    if (isLoading || selectedAgents.length === 0) return;
    
    setInput(prompt);
    
    // Simulate user sending the message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: prompt,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Agents respond
    const activeAgents = AGENTS.filter(a => selectedAgents.includes(a.id));
    
    for (let i = 0; i < activeAgents.length; i++) {
      const agent = activeAgents[i];
      
      const typingId = `typing-${agent.id}`;
      setMessages(prev => [...prev, {
        id: typingId,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
        agentId: agent.id,
        agentName: agent.name,
        agentIcon: agent.icon,
        agentColor: agent.color,
        isTyping: true
      }]);

      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

      setMessages(prev => {
        const filtered = prev.filter(m => m.id !== typingId);
        return [...filtered, {
          id: `${Date.now()}-${agent.id}`,
          role: 'assistant',
          content: getAgentResponse(agent, prompt, i, activeAgents.length),
          timestamp: new Date(),
          agentId: agent.id,
          agentName: agent.name,
          agentIcon: agent.icon,
          agentColor: agent.color
        }];
      });
    }

    setIsLoading(false);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate multi-agent responses
    const activeAgents = AGENTS.filter(a => selectedAgents.includes(a.id));
    
    for (let i = 0; i < activeAgents.length; i++) {
      const agent = activeAgents[i];
      
      // Add typing indicator
      const typingId = `typing-${agent.id}`;
      setMessages(prev => [...prev, {
        id: typingId,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
        agentId: agent.id,
        agentName: agent.name,
        agentIcon: agent.icon,
        agentColor: agent.color,
        isTyping: true
      }]);

      // Simulate delay
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

      // Remove typing indicator and add real message
      setMessages(prev => {
        const filtered = prev.filter(m => m.id !== typingId);
        return [...filtered, {
          id: `${Date.now()}-${agent.id}`,
          role: 'assistant',
          content: getAgentResponse(agent, input, i, activeAgents.length),
          timestamp: new Date(),
          agentId: agent.id,
          agentName: agent.name,
          agentIcon: agent.icon,
          agentColor: agent.color
        }];
      });
    }

    setIsLoading(false);
  };

  const startAutoConversation = async () => {
    if (selectedAgents.length < 2) return;
    
    setIsAutoConversation(true);
    const activeAgents = AGENTS.filter(a => selectedAgents.includes(a.id));
    
    // Topics for autonomous discussion
    const topics = [
      'analyzing current market opportunities',
      'optimizing our lead acquisition strategy',
      'reviewing system performance metrics',
      'identifying high-value targets',
      'planning next quarter growth strategy'
    ];
    
    const topic = topics[Math.floor(Math.random() * topics.length)];
    
    // Initial prompt from first agent
    const firstAgent = activeAgents[0];
    const initialMessage: Message = {
      id: `${Date.now()}-auto-start`,
      role: 'assistant',
      content: `Team, let's discuss ${topic}. I'll start the analysis.`,
      timestamp: new Date(),
      agentId: firstAgent.id,
      agentName: firstAgent.name,
      agentIcon: firstAgent.icon,
      agentColor: firstAgent.color
    };
    
    setMessages(prev => [...prev, initialMessage]);
    
    // Agents respond in sequence
    for (let i = 1; i < activeAgents.length; i++) {
      if (!isAutoConversation) break;
      
      await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));
      
      const agent = activeAgents[i];
      const previousAgent = activeAgents[i - 1];
      
      const typingId = `typing-auto-${agent.id}-${Date.now()}`;
      setMessages(prev => [...prev, {
        id: typingId,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
        agentId: agent.id,
        agentName: agent.name,
        agentIcon: agent.icon,
        agentColor: agent.color,
        isTyping: true
      }]);
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setMessages(prev => {
        const filtered = prev.filter(m => m.id !== typingId);
        return [...filtered, {
          id: `${Date.now()}-auto-${agent.id}`,
          role: 'assistant',
          content: getAutoConversationResponse(agent, previousAgent, topic, i),
          timestamp: new Date(),
          agentId: agent.id,
          agentName: agent.name,
          agentIcon: agent.icon,
          agentColor: agent.color
        }];
      });
    }
    
    setIsAutoConversation(false);
  };

  const getAutoConversationResponse = (agent: any, previousAgent: any, topic: string, index: number): string => {
    const responses: Record<string, string[]> = {
      'vision-cortex': [
        `I've processed the multimodal data. ${previousAgent.name}, your analysis aligns with my cognitive models. I see 94% confidence in this approach.`,
        `Cognitive analysis complete. The pattern recognition shows this strategy has 87% historical success rate.`,
        `Processing complete. I recommend we proceed with ${previousAgent.name}'s suggestion based on the data streams.`
      ],
      'strategist': [
        `From a strategic perspective, ${previousAgent.name}'s approach aligns with our long-term objectives. I approve.`,
        `Strategic assessment: This fits our Q1 roadmap perfectly. Let's allocate resources accordingly.`,
        `I've reviewed the strategic implications. ${previousAgent.name}, your analysis is sound. Proceed with execution.`
      ],
      'analyst': [
        `Data analysis confirms ${previousAgent.name}'s findings. The metrics show a 22% improvement potential.`,
        `I've run the numbers. ${previousAgent.name} is correct - this opportunity has exceptional ROI indicators.`,
        `Analytical model agrees. The adaptive learning shows this pattern has 96% success probability.`
      ],
      'scout': [
        `I've identified 7 new opportunities matching these criteria. ${previousAgent.name}, should I prioritize them?`,
        `Scanning complete. Found 12 high-value targets in the Palm Beach corridor. Prophet, analyze these.`,
        `Discovery phase complete. ${previousAgent.name}, I'm seeing strong distress signals in Jupiter area.`
      ],
      'prophet': [
        `ROI projection: 24%. Risk level: LOW. ${previousAgent.name}, I recommend immediate action on this.`,
        `Based on ${previousAgent.name}'s data, I predict 180-day profit window with 94% confidence.`,
        `Market analysis complete. ${previousAgent.name}'s targets show exceptional distress probability.`
      ],
      'closer': [
        `Understood, ${previousAgent.name}. Initiating outreach sequence now. ETA: 2 hours for first contact.`,
        `I'll execute on ${previousAgent.name}'s recommendations. Preparing personalized rescue packages.`,
        `Contact strategy deployed. ${previousAgent.name}, I'll report back with conversion metrics in 24 hours.`
      ],
      'quantum-x': [
        `I can scaffold the infrastructure for this in 3.2 seconds. ${previousAgent.name}, shall I deploy?`,
        `Architectural analysis complete. ${previousAgent.name}'s approach requires 4 new microservices. Building now.`,
        `Infrastructure ready. ${previousAgent.name}, I've created the API endpoints and database schema.`
      ],
      'evolver': [
        `Evolution cycle complete. ${previousAgent.name}'s strategy shows +12% efficiency improvement.`,
        `I'm optimizing the approach based on ${previousAgent.name}'s data. Reallocating 25% more resources to high-conversion areas.`,
        `Growth analysis: ${previousAgent.name}'s recommendations will accelerate our timeline by 3 weeks.`
      ],
      'watchman': [
        `All systems nominal. ${previousAgent.name}'s operations are running at 99.9% efficiency.`,
        `Monitoring ${previousAgent.name}'s execution. No anomalies detected. System sovereignty confirmed.`,
        `Health check complete. ${previousAgent.name}, all your processes are optimal. Continue operations.`
      ]
    };
    
    const agentResponses = responses[agent.id] || [`${previousAgent.name}, I've reviewed your analysis and I concur. Let's proceed.`];
    return agentResponses[index % agentResponses.length];
  };

  const getAgentResponse = (agent: any, userInput: string, index: number, total: number): string => {
    const responses: Record<string, string[]> = {
      'scout': [
        `I've identified 3 high-value opportunities matching your criteria. Scanning for distress signals now...`,
        `Found a property in Jupiter with $500K equity and visible roof decay. Prophet, can you analyze the ROI?`,
        `Monitoring 47 new leads in the Palm Beach area. Quality score: 94/100.`
      ],
      'prophet': [
        `Based on Scout's findings, I predict a 22% ROI with 94% confidence. The distress probability is extremely high.`,
        `Market analysis complete. This opportunity has a 180-day profit window. Closer, initiate contact immediately.`,
        `Risk assessment: LOW. Expected return: $110K. Recommended action: PURSUE.`
      ],
      'closer': [
        `Initiating outreach sequence. Calling owner via 772-209-0266 and sending rescue package email.`,
        `Contact established. Owner is motivated. Scheduling property inspection for tomorrow at 2 PM.`,
        `Deal in progress. Estimated close date: 14 days. Watchman, monitor for any system issues.`
      ],
      'watchman': [
        `All systems operational. BigQuery sync: 99.9% health. No anomalies detected.`,
        `System sovereignty confirmed. All agents functioning within optimal parameters.`,
        `Monitoring complete. Scout's data quality: EXCELLENT. Prophet's accuracy: 96.3%.`
      ],
      'evolver': [
        `Daily evolution complete. Increasing Port St. Lucie focus by 25% based on response heat.`,
        `Strategy optimization in progress. Reallocating resources to high-conversion zip codes.`,
        `Performance analysis: Scout efficiency +12%, Prophet accuracy +3.2%, Closer conversion rate +8%.`
      ],
      'vision-cortex': [
        `Processing your request through multimodal analysis. Satellite imagery shows significant distress markers.`,
        `Cognitive analysis complete. I've identified 7 actionable insights from the data streams.`,
        `Cross-referencing with historical patterns. This scenario matches 94% with previous high-ROI cases.`
      ],
      'quantum-x': [
        `Architectural analysis complete. I can scaffold a custom solution for this workflow in 3.2 seconds.`,
        `Building infrastructure now. Generating API endpoints, database schema, and frontend components.`,
        `Deployment ready. New microservice created with full CI/CD pipeline and monitoring.`
      ],
      'analyst': [
        `Learning from this interaction. Updating models with new edge case data.`,
        `Pattern recognition: This query type has 87% correlation with successful outcomes.`,
        `Adaptive optimization complete. System performance improved by 4.3% based on recent learnings.`
      ],
      'strategist': [
        `Long-term strategic assessment: This aligns with our Q1 growth objectives. Proceed with confidence.`,
        `Risk mitigation strategy deployed. Backup plans A, B, and C are in place.`,
        `Strategic overwatch: All agents are aligned with primary mission objectives. No conflicts detected.`
      ]
    };

    const agentResponses = responses[agent.id] || [`I'm analyzing your request from the ${agent.role} perspective...`];
    return agentResponses[index % agentResponses.length];
  };

  return (
    <div className="fixed inset-0 bg-black text-white flex overflow-hidden">
      {/* Neural Network Background - Same as Homepage */}
      <div className="fixed inset-0 z-0">
        <NeuralNetworkCanvas />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30 pointer-events-none z-0" />
      {/* Left Sidebar - Agent Selection */}
      <div className="w-80 border-r border-white/10 bg-black/20 backdrop-blur-xl flex flex-col relative z-10 h-full overflow-hidden" style={{ backdropFilter: 'blur(20px)' }}>
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-6 h-6 text-[#3399FF]" />
            <h2 className="text-xl font-bold">Agent Network</h2>
          </div>
          <p className="text-sm text-white/80">
            Select agents to participate in the conversation
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {AGENTS.map((agent) => {
            const Icon = agent.icon;
            const isSelected = selectedAgents.includes(agent.id);
            
            return (
              <motion.button
                key={agent.id}
                onClick={() => toggleAgent(agent.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full p-4 rounded-xl border transition-all text-left ${
                  isSelected
                    ? 'bg-white/10 border-white/30'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
                style={{
                  borderColor: isSelected ? agent.color : undefined
                }}
              >
                <div className="flex items-start gap-3">
                  <motion.div 
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    whileHover={{ scale: 1.15 }}
                    animate={{ 
                      filter: isSelected ? `drop-shadow(0 0 8px ${agent.color})` : 'none'
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: agent.color, filter: `drop-shadow(0 0 4px ${agent.color})` }} />
                  </motion.div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-sm">{agent.name}</h3>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#66FF33]" />
                      )}
                    </div>
                    <p className="text-xs text-white/80 mb-1">{agent.role}</p>
                    <p className="text-xs text-white/70 line-clamp-2">{agent.description}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="p-4 border-t border-white/10 bg-black/40 backdrop-blur-xl">
          <div className="text-xs text-white/80 space-y-1">
            <div className="flex justify-between">
              <span>Active Agents:</span>
              <span className="text-[#66FF33] font-bold">{selectedAgents.length}/{AGENTS.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Network Status:</span>
              <span className="text-[#66FF33] font-bold">ONLINE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative z-10 h-full overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-black/20 backdrop-blur-xl" style={{ backdropFilter: 'blur(20px)' }}>
          <div className="flex items-center gap-3">
            <Brain className="w-8 h-8 text-[#3399FF]" />
            <div>
              <h1 className="text-2xl font-bold">Multi-Agent Intelligence Network</h1>
              <p className="text-sm text-white/80">
                {selectedAgents.length} agent{selectedAgents.length !== 1 ? 's' : ''} active • Real-time collaboration enabled
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 relative" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          {/* Animated Chat Background Glow */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              className="absolute w-96 h-96 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(102,179,255,0.25) 0%, transparent 70%)' }}
              animate={{
                x: ['-20%', '120%'],
                y: ['0%', '80%', '20%', '0%'],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear'
              }}
            />
            <motion.div
              className="absolute w-80 h-80 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(136,255,68,0.2) 0%, transparent 70%)' }}
              animate={{
                x: ['100%', '-20%'],
                y: ['80%', '0%', '60%', '80%'],
                scale: [1, 1.3, 1]
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'linear'
              }}
            />
          </div>
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <motion.div 
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ 
                      backgroundColor: `${message.agentColor || '#3399FF'}20`,
                      border: `1px solid ${message.agentColor || '#3399FF'}40`
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  >
                    {message.agentIcon && <message.agentIcon className="w-5 h-5" style={{ color: message.agentColor || '#3399FF' }} />}
                  </motion.div>
                )}

                <div className={`max-w-2xl ${message.role === 'user' ? 'order-first' : ''}`}>
                  {message.role === 'assistant' && (
                    <div className="text-xs text-white/80 mb-1 font-medium">
                      {message.agentName || 'Agent'}
                    </div>
                  )}
                  
                  <div className="px-2 py-1">
                    {message.isTyping ? (
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-white/80 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 bg-white/80 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 bg-white/80 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    ) : (
                      <p className={`text-sm leading-relaxed ${
                        message.role === 'user' 
                          ? 'text-white font-medium' 
                          : 'text-white/90'
                      }`}>
                        {message.role === 'assistant' ? (message.displayedContent || message.content) : message.content}
                        {message.role === 'assistant' && typingMessageIds.has(message.id) && (
                          <span className="inline-block w-1 h-4 bg-white/80 ml-1 animate-pulse" />
                        )}
                      </p>
                    )}
                  </div>
                  
                  <div className="text-xs text-white/70 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>

                {message.role === 'user' && (
                  <div className="w-10 h-10 rounded-full bg-[#3399FF] flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-6 border-t border-white/10 bg-black/20 backdrop-blur-xl" style={{ backdropFilter: 'blur(20px)' }}>
          {/* Quick Action Buttons */}
          <div className="mb-4 flex gap-3">
            <div className="flex-1 grid grid-cols-4 gap-2">
            <motion.button
              onClick={() => setAutonomousMode(!autonomousMode)}
              className="relative px-4 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-white overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap h-12 w-full"
              style={{
                background: autonomousMode 
                  ? 'linear-gradient(135deg, #003300 0%, #006600 50%, #009900 100%)'
                  : 'linear-gradient(135deg, #330033 0%, #660066 50%, #990099 100%)',
                border: autonomousMode ? '2px solid #66FF33' : '2px solid #FF33FF',
                boxShadow: autonomousMode 
                  ? '0 0 20px rgba(102, 255, 51, 0.5), inset 0 0 20px rgba(102, 255, 51, 0.1)'
                  : '0 0 20px rgba(255, 51, 255, 0.5), inset 0 0 20px rgba(255, 51, 255, 0.1)'
              }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: autonomousMode
                  ? '0 0 30px rgba(102, 255, 51, 0.7), inset 0 0 30px rgba(102, 255, 51, 0.2)'
                  : '0 0 30px rgba(255, 51, 255, 0.7), inset 0 0 30px rgba(255, 51, 255, 0.2)'
              }}
              whileTap={{ scale: 0.98 }}
              disabled={selectedAgents.length < 2}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <Bot className="w-5 h-5 relative z-10" style={{ filter: `drop-shadow(0 0 4px ${autonomousMode ? '#66FF33' : '#FF33FF'})` }} />
              <span className="relative z-10 text-sm">{autonomousMode ? 'Autonomous: ON' : 'Autonomous Mode'}</span>
            </motion.button>

            <motion.button
              onClick={() => startAutoConversation()}
              disabled={isAutoConversation || selectedAgents.length < 2}
              className="relative px-4 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-white overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap h-12 w-full"
              style={{
                background: 'linear-gradient(135deg, #001a33 0%, #003366 50%, #004d99 100%)',
                border: '2px solid #66FF33',
                boxShadow: '0 0 20px rgba(102, 255, 51, 0.5), inset 0 0 20px rgba(102, 255, 51, 0.1)'
              }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: '0 0 30px rgba(102, 255, 51, 0.7), inset 0 0 30px rgba(102, 255, 51, 0.2)'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#66FF33]/20 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <Sparkles className="w-5 h-5 relative z-10" style={{ filter: 'drop-shadow(0 0 4px #66FF33)' }} />
              <span className="relative z-10 text-sm">{isAutoConversation ? 'Discussing...' : 'Agent Discussion'}</span>
            </motion.button>
            {/* Tell Me Something I Don't Know Button */}
            <motion.button
              onClick={() => handleQuickPrompt("Tell me something fascinating that most people don't know. Surprise me with an insight.")}
              disabled={selectedAgents.length === 0}
              className="relative px-4 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-white overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap h-12 w-full"
              style={{
                background: 'linear-gradient(135deg, #001a4d 0%, #003d99 50%, #0066ff 100%)',
                border: '2px solid #66B3FF',
                boxShadow: '0 0 20px rgba(102, 179, 255, 0.4), inset 0 0 20px rgba(102, 179, 255, 0.1)'
              }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: '0 0 30px rgba(102, 179, 255, 0.6), inset 0 0 30px rgba(102, 179, 255, 0.2)'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#66B3FF]/20 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <Sparkles className="w-4 h-4 relative z-10" style={{ filter: 'drop-shadow(0 0 4px #66B3FF)' }} />
              <span className="relative z-10 text-sm">Tell Me Something I Don't Know</span>
            </motion.button>

            {/* What's The Next Big Thing Button */}
            <motion.button
              onClick={() => handleQuickPrompt("What's the next big thing? What emerging trend or opportunity should I be paying attention to right now?")}
              disabled={selectedAgents.length === 0}
              className="relative px-4 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-white overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap h-12 w-full"
              style={{
                background: 'linear-gradient(135deg, #1a4d00 0%, #3d9900 50%, #66ff00 100%)',
                border: '2px solid #88FF44',
                boxShadow: '0 0 20px rgba(136, 255, 68, 0.4), inset 0 0 20px rgba(136, 255, 68, 0.1)'
              }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: '0 0 30px rgba(136, 255, 68, 0.6), inset 0 0 30px rgba(136, 255, 68, 0.2)'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#88FF44]/20 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <TrendingUp className="w-4 h-4 relative z-10" style={{ filter: 'drop-shadow(0 0 4px #88FF44)' }} />
              <span className="relative z-10 text-sm">What's The Next Big Thing?</span>
            </motion.button>
            </div>
          </div>

          <div className="flex gap-3">            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask the agent network anything..."
              className="flex-1 px-6 py-4 rounded-xl bg-white/5 border border-white/20 focus:border-[#3399FF] focus:outline-none transition-colors backdrop-blur-xl text-white placeholder:text-white/60"
              style={{ backdropFilter: 'blur(20px)' }}
              disabled={isLoading || selectedAgents.length === 0}
            />
            <Button
              onClick={handleSend}
              disabled={isLoading || !input.trim() || selectedAgents.length === 0}
              className="px-8 py-4 bg-[#3399FF] hover:bg-[#2288EE] rounded-xl flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send
            </Button>
          </div>
          
          {selectedAgents.length === 0 && (
            <p className="text-xs text-red-400 mt-2">
              ⚠️ Please select at least one agent to start the conversation
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default VisionCortex;
