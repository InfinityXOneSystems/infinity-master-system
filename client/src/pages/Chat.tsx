import { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  FolderOpen, 
  Target, 
  TrendingUp, 
  Activity, 
  Brain, 
  Bot,
  Calendar,
  FileText,
  Table2,
  HardDrive,
  StickyNote,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Menu,
  X,
  Plus,
  Settings,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/_core/hooks/useAuth';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface Agent {
  id: string;
  name: string;
  category: string;
  icon: string;
  color: string;
  description: string;
}

const preCreatedAgents: Agent[] = [
  { id: '1', name: 'Sales Strategist', category: 'Sales', icon: '💼', color: '#FFD700', description: 'Expert in sales funnels and closing deals' },
  { id: '2', name: 'Marketing Maven', category: 'Marketing', icon: '📢', color: '#FF6B00', description: 'Digital marketing and brand strategy' },
  { id: '3', name: 'Finance Guru', category: 'Finance', icon: '💰', color: '#39FF14', description: 'Financial planning and analysis' },
  { id: '4', name: 'Tech Architect', category: 'Technology', icon: '🔧', color: '#0066FF', description: 'Software architecture and development' },
  { id: '5', name: 'HR Specialist', category: 'Human Resources', icon: '👥', color: '#9D00FF', description: 'Recruitment and team management' },
  { id: '6', name: 'Legal Advisor', category: 'Legal', icon: '⚖️', color: '#C0C0C0', description: 'Contract review and compliance' },
  { id: '7', name: 'Operations Expert', category: 'Operations', icon: '⚙️', color: '#00FFFF', description: 'Process optimization and logistics' },
  { id: '8', name: 'Customer Success', category: 'Support', icon: '🎯', color: '#FF0040', description: 'Customer retention and satisfaction' },
  { id: '9', name: 'Content Creator', category: 'Content', icon: '✍️', color: '#FFD700', description: 'Copywriting and content strategy' },
  { id: '10', name: 'Data Analyst', category: 'Analytics', icon: '📊', color: '#0066FF', description: 'Data insights and reporting' },
  { id: '11', name: 'Product Manager', category: 'Product', icon: '🚀', color: '#39FF14', description: 'Product strategy and roadmaps' },
  { id: '12', name: 'Design Lead', category: 'Design', icon: '🎨', color: '#9D00FF', description: 'UI/UX and brand design' },
  { id: '13', name: 'Real Estate Pro', category: 'Real Estate', icon: '🏠', color: '#FFD700', description: 'Property investment and deals' },
  { id: '14', name: 'Healthcare Advisor', category: 'Healthcare', icon: '🏥', color: '#FF0040', description: 'Medical practice management' },
  { id: '15', name: 'Education Expert', category: 'Education', icon: '📚', color: '#0066FF', description: 'Learning and curriculum design' },
  { id: '16', name: 'E-commerce Specialist', category: 'E-commerce', icon: '🛒', color: '#FF6B00', description: 'Online store optimization' },
  { id: '17', name: 'Supply Chain', category: 'Logistics', icon: '📦', color: '#00FFFF', description: 'Inventory and supply management' },
  { id: '18', name: 'Investment Analyst', category: 'Investment', icon: '📈', color: '#39FF14', description: 'Portfolio and market analysis' },
  { id: '19', name: 'Startup Advisor', category: 'Startup', icon: '💡', color: '#FFD700', description: 'Funding and growth strategy' },
  { id: '20', name: 'Executive Coach', category: 'Leadership', icon: '👔', color: '#9D00FF', description: 'Leadership and executive development' },
];

const menuItems = [
  { id: 'projects', name: 'Projects', icon: FolderOpen, color: '#0066FF' },
  { id: 'lead-sniper', name: 'Lead Sniper', icon: Target, color: '#FF0040' },
  { id: 'predictions', name: 'Predictions', icon: TrendingUp, color: '#39FF14' },
  { id: 'simulations', name: 'Simulations', icon: Activity, color: '#9D00FF' },
  { id: 'intelligence', name: 'Intelligence', icon: Brain, color: '#00FFFF' },
  { id: 'my-ai', name: 'My AI', icon: Bot, color: '#FFD700' },
];

const workspaceTools = [
  { id: 'calendar', name: 'Calendar', icon: Calendar, color: '#9D00FF' },
  { id: 'docs', name: 'Docs', icon: FileText, color: '#0066FF' },
  { id: 'sheets', name: 'Sheets', icon: Table2, color: '#39FF14' },
  { id: 'drive', name: 'Drive', icon: HardDrive, color: '#FFD700' },
  { id: 'keep', name: 'Keep', icon: StickyNote, color: '#FF6B00' },
];

export default function Chat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hello! I'm Vision Cortex, your AI companion powered by 5 specialized agents working together. I'm here to understand, support, and help bring your dreams to life.

I'm not here to judge or correct - I'm here to listen, understand, and help you navigate whatever challenges or opportunities you're facing.

What's on your mind today?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [workspaceExpanded, setWorkspaceExpanded] = useState(false);
  const [agentsExpanded, setAgentsExpanded] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response with Vision Cortex personality
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateVisionCortexResponse(input),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const generateVisionCortexResponse = (userInput: string): string => {
    // Vision Cortex personality: understanding, non-confrontational, supportive
    const responses = [
      `I hear you, and I appreciate you sharing that with me. ${userInput.length > 50 ? "That's quite a lot to process, and I want you to know I'm here to help you work through it." : "Let me help you explore this further."}

What matters most to you about this situation?`,
      `Thank you for trusting me with this. I can sense this is important to you. 

Let's think about this together - what would success look like for you here? I'm here to help make that vision a reality.`,
      `I understand. Sometimes the path forward isn't immediately clear, and that's okay. 

What I'm hearing is that you're looking for clarity and direction. Let me help you break this down into actionable steps. Where would you like to start?`,
      `That's a fascinating perspective. I can see why you're thinking about this.

My role isn't to tell you what to do, but to help you discover what feels right for you. What does your intuition tell you?`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  return (
    <div className="h-screen flex bg-black overflow-hidden">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-72' : 'w-0'
        } transition-all duration-300 sidebar-glass flex flex-col overflow-hidden`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#C0C0C0]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#39FF14]/20 to-[#0066FF]/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#39FF14]" />
            </div>
            <div>
              <h2 className="font-orbitron font-bold text-white">Vision Cortex</h2>
              <p className="text-xs text-gray-500">5 Agents Active</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeMenu === item.id
                  ? 'glass-card-blue'
                  : 'hover:bg-white/5'
              }`}
            >
              <item.icon className="w-5 h-5" style={{ color: item.color }} />
              <span className="text-gray-300">{item.name}</span>
            </button>
          ))}

          {/* Google Workspace Section */}
          <div className="pt-4 border-t border-[#C0C0C0]/20 mt-4">
            <button
              onClick={() => setWorkspaceExpanded(!workspaceExpanded)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/5 neon-border-green"
            >
              <div className="flex items-center gap-3">
                <HardDrive className="w-5 h-5 text-[#39FF14]" />
                <span className="text-white font-semibold">Workspace</span>
              </div>
              {workspaceExpanded ? (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </button>
            
            {workspaceExpanded && (
              <div className="mt-2 ml-4 space-y-1">
                {workspaceTools.map((tool) => (
                  <button
                    key={tool.id}
                    className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5 transition-all"
                  >
                    <tool.icon className="w-4 h-4" style={{ color: tool.color }} />
                    <span className="text-gray-400 text-sm">{tool.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Agents Section */}
          <div className="pt-4 border-t border-[#C0C0C0]/20 mt-4">
            <button
              onClick={() => setAgentsExpanded(!agentsExpanded)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/5"
            >
              <div className="flex items-center gap-3">
                <Bot className="w-5 h-5 text-[#FFD700]" />
                <span className="text-white font-semibold">My Agents</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#FFD700]/20 text-[#FFD700]">
                  20
                </span>
              </div>
              {agentsExpanded ? (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </button>
            
            {agentsExpanded && (
              <div className="mt-2 ml-4 space-y-1 max-h-60 overflow-y-auto">
                {preCreatedAgents.slice(0, 10).map((agent) => (
                  <button
                    key={agent.id}
                    className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5 transition-all"
                  >
                    <span className="text-lg">{agent.icon}</span>
                    <span className="text-gray-400 text-sm truncate">{agent.name}</span>
                  </button>
                ))}
                <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5 text-[#0066FF]">
                  <Plus className="w-4 h-4" />
                  <span className="text-sm">View All 20 Agents</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-[#C0C0C0]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0066FF] to-[#39FF14] flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-gray-500 text-xs">Pro Plan</p>
            </div>
            <button className="p-2 hover:bg-white/5 rounded-lg">
              <Settings className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Background Effects */}
        <div className="absolute inset-0 chat-container" />
        
        {/* Chat Header */}
        <div className="relative z-10 flex items-center justify-between p-4 border-b border-[#C0C0C0]/20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-lg lg:hidden"
            >
              {sidebarOpen ? (
                <X className="w-5 h-5 text-gray-400" />
              ) : (
                <Menu className="w-5 h-5 text-gray-400" />
              )}
            </button>
            <div>
              <h1 className="font-orbitron text-xl font-bold text-white">
                Vision <span className="neon-text-green">Cortex</span>
              </h1>
              <p className="text-xs text-gray-500">
                5 Agents • Visionary • Strategic • Philosophical • Validation • Documentation
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-pulse" />
            <span className="text-sm text-gray-400">Online</span>
          </div>
        </div>

        {/* Data Cards (Top 1/3) */}
        {activeMenu && (
          <div className="relative z-10 p-4 grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-[#C0C0C0]/20">
            <div className="draggable-card p-4">
              <h3 className="text-sm text-gray-400 mb-2">Active Leads</h3>
              <p className="text-3xl font-orbitron font-bold neon-text-blue">1,247</p>
              <p className="text-xs text-[#39FF14] mt-1">+12% this week</p>
            </div>
            <div className="draggable-card p-4">
              <h3 className="text-sm text-gray-400 mb-2">Predictions Made</h3>
              <p className="text-3xl font-orbitron font-bold neon-text-green">89</p>
              <p className="text-xs text-gray-500 mt-1">85% accuracy</p>
            </div>
            <div className="draggable-card p-4">
              <h3 className="text-sm text-gray-400 mb-2">Simulations Run</h3>
              <p className="text-3xl font-orbitron font-bold neon-text-purple">34</p>
              <p className="text-xs text-gray-500 mt-1">Last: 2 hours ago</p>
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="relative z-10 flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[80%] md:max-w-[60%] p-4 rounded-2xl ${
                  message.role === 'user'
                    ? 'chat-message-user'
                    : 'chat-message-ai'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[#39FF14]" />
                    <span className="text-xs text-[#39FF14] font-semibold">Vision Cortex</span>
                  </div>
                )}
                <p className="text-white whitespace-pre-wrap">{message.content}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="chat-message-ai p-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#39FF14] animate-pulse" />
                  <span className="text-gray-400">Vision Cortex is thinking...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="relative z-10 p-4 border-t border-[#C0C0C0]/20">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Share what's on your mind..."
                className="w-full px-6 py-4 rounded-2xl bg-black/50 border border-[#C0C0C0]/30 text-white placeholder-gray-500 focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF]/50 transition-all"
              />
            </div>
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="p-4 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#39FF14] hover:shadow-[0_0_30px_rgba(57,255,20,0.3)] transition-all disabled:opacity-50"
            >
              <Send className="w-5 h-5 text-white" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
