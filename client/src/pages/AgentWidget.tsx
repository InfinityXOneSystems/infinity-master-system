import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
  timestamp: Date;
  agentName?: string;
}

interface Agent {
  id: string;
  name: string;
  displayName: string;
  description: string;
  icon: string;
}

const AGENTS: Agent[] = [
  {
    id: 'lead-qualifier',
    name: 'lead-qualifier',
    displayName: 'Lead Qualifier',
    description: 'Screens and scores incoming leads',
    icon: '🎯'
  },
  {
    id: 'property-analyzer',
    name: 'property-analyzer',
    displayName: 'Property Analyzer',
    description: 'Analyzes properties and calculates equity',
    icon: '🏠'
  },
  {
    id: 'market-research',
    name: 'market-research',
    displayName: 'Market Research',
    description: 'Monitors market trends and comps',
    icon: '📊'
  },
  {
    id: 'outreach-agent',
    name: 'outreach-agent',
    displayName: 'Outreach Agent',
    description: 'Handles contact and scheduling',
    icon: '📞'
  },
  {
    id: 'document-processor',
    name: 'document-processor',
    displayName: 'Document Processor',
    description: 'Extracts data from documents',
    icon: '📄'
  },
  {
    id: 'deal-calculator',
    name: 'deal-calculator',
    displayName: 'Deal Calculator',
    description: 'Calculates ROI and cash flow',
    icon: '💰'
  },
  {
    id: 'alert-manager',
    name: 'alert-manager',
    displayName: 'Alert Manager',
    description: 'Sends real-time notifications',
    icon: '🔔'
  },
  {
    id: 'pipeline-monitor',
    name: 'pipeline-monitor',
    displayName: 'Pipeline Monitor',
    description: 'Tracks deal stages and bottlenecks',
    icon: '📈'
  },
  {
    id: 'reporting-agent',
    name: 'reporting-agent',
    displayName: 'Reporting Agent',
    description: 'Generates pipeline reports',
    icon: '📋'
  },
  {
    id: 'conversational-assistant',
    name: 'conversational-assistant',
    displayName: 'Assistant',
    description: 'General help and navigation',
    icon: '💬'
  }
];

export default function AgentWidget() {
  const [selectedAgent, setSelectedAgent] = useState<Agent>(AGENTS[9]); // Default to Assistant
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'agent',
      content: `Hi! I'm the ${AGENTS[9].displayName}. How can I help you with your real estate pipeline today?`,
      timestamp: new Date(),
      agentName: AGENTS[9].displayName
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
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

    try {
      // Call Vertex AI agent endpoint
      const response = await fetch('/api/vertex-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent: selectedAgent.name,
          message: input
        })
      });

      const data = await response.json();

      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: data.response || 'I apologize, but I encountered an error processing your request.',
        timestamp: new Date(),
        agentName: selectedAgent.displayName
      };

      setMessages(prev => [...prev, agentMessage]);
    } catch (error) {
      console.error('Error calling agent:', error);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: 'Sorry, I\'m having trouble connecting right now. Please try again.',
        timestamp: new Date(),
        agentName: selectedAgent.displayName
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAgentChange = (agent: Agent) => {
    setSelectedAgent(agent);
    
    const switchMessage: Message = {
      id: Date.now().toString(),
      role: 'agent',
      content: `Hi! I'm the ${agent.displayName}. ${agent.description}. How can I assist you?`,
      timestamp: new Date(),
      agentName: agent.displayName
    };

    setMessages(prev => [...prev, switchMessage]);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex flex-col">
      {/* Header */}
      <div className="bg-black/30 backdrop-blur-lg border-b border-white/10 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">{selectedAgent.icon}</div>
            <div>
              <h1 className="text-white font-bold text-lg">{selectedAgent.displayName}</h1>
              <p className="text-white/60 text-sm">{selectedAgent.description}</p>
            </div>
          </div>
          <Sparkles className="text-yellow-400" size={24} />
        </div>
      </div>

      {/* Agent Selector */}
      <div className="bg-black/20 backdrop-blur-sm border-b border-white/10 p-3 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {AGENTS.map(agent => (
            <button
              key={agent.id}
              onClick={() => handleAgentChange(agent)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                selectedAgent.id === agent.id
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              {agent.icon} {agent.displayName}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.role === 'agent' && (
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
            )}
            
            <div
              className={`max-w-[75%] rounded-2xl p-4 ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/10 backdrop-blur-sm text-white border border-white/20'
              }`}
            >
              {message.role === 'agent' && message.agentName && (
                <div className="text-xs text-white/60 mb-1 font-medium">{message.agentName}</div>
              )}
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
              <div className="text-xs opacity-60 mt-2">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>

            {message.role === 'user' && (
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
                <User size={20} className="text-white" />
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-black/30 backdrop-blur-lg border-t border-white/10 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={`Message ${selectedAgent.displayName}...`}
            className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!input.trim() || isLoading}
            className="rounded-full w-12 h-12 bg-blue-500 hover:bg-blue-600 disabled:opacity-50"
          >
            <Send size={20} />
          </Button>
        </div>
        
        <div className="text-center text-white/40 text-xs mt-3">
          💡 Tip: Tap "Add to Home Screen" in your browser menu for quick access
        </div>
      </div>
    </div>
  );
}
