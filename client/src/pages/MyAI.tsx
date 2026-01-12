import { useState } from 'react';
import { 
  Bot, 
  Plus, 
  Search, 
  Sparkles, 
  Settings, 
  Play,
  Pause,
  MoreVertical,
  ChevronRight,
  Zap,
  Brain,
  Target,
  TrendingUp,
  Users,
  FileText,
  ShoppingCart,
  Building2,
  Briefcase,
  GraduationCap,
  Heart,
  Home,
  Truck,
  DollarSign,
  Lightbulb,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

interface AgentTemplate {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  capabilities: string[];
  status: 'active' | 'inactive' | 'template';
}

const agentTemplates: AgentTemplate[] = [
  {
    id: '1',
    name: 'Sales Strategist',
    category: 'Sales',
    icon: <Target className="w-6 h-6" />,
    color: '#FFD700',
    description: 'Expert in sales funnels, lead qualification, and closing deals',
    capabilities: ['Lead scoring', 'Pipeline management', 'Objection handling', 'Follow-up automation'],
    status: 'template',
  },
  {
    id: '2',
    name: 'Marketing Maven',
    category: 'Marketing',
    icon: <Zap className="w-6 h-6" />,
    color: '#FF6B00',
    description: 'Digital marketing, brand strategy, and campaign optimization',
    capabilities: ['Content strategy', 'SEO optimization', 'Social media', 'Analytics'],
    status: 'template',
  },
  {
    id: '3',
    name: 'Finance Guru',
    category: 'Finance',
    icon: <DollarSign className="w-6 h-6" />,
    color: '#39FF14',
    description: 'Financial planning, analysis, and investment strategies',
    capabilities: ['Budget planning', 'Cash flow analysis', 'Investment advice', 'Risk assessment'],
    status: 'template',
  },
  {
    id: '4',
    name: 'Tech Architect',
    category: 'Technology',
    icon: <Brain className="w-6 h-6" />,
    color: '#0066FF',
    description: 'Software architecture, development, and technical strategy',
    capabilities: ['System design', 'Code review', 'Tech stack selection', 'Performance optimization'],
    status: 'template',
  },
  {
    id: '5',
    name: 'HR Specialist',
    category: 'Human Resources',
    icon: <Users className="w-6 h-6" />,
    color: '#9D00FF',
    description: 'Recruitment, team management, and employee development',
    capabilities: ['Hiring strategy', 'Performance reviews', 'Culture building', 'Conflict resolution'],
    status: 'template',
  },
  {
    id: '6',
    name: 'Legal Advisor',
    category: 'Legal',
    icon: <FileText className="w-6 h-6" />,
    color: '#C0C0C0',
    description: 'Contract review, compliance, and legal strategy',
    capabilities: ['Contract analysis', 'Compliance checks', 'Risk mitigation', 'Legal research'],
    status: 'template',
  },
  {
    id: '7',
    name: 'Operations Expert',
    category: 'Operations',
    icon: <Settings className="w-6 h-6" />,
    color: '#00FFFF',
    description: 'Process optimization, logistics, and operational efficiency',
    capabilities: ['Process mapping', 'Efficiency analysis', 'Resource allocation', 'Quality control'],
    status: 'template',
  },
  {
    id: '8',
    name: 'Customer Success',
    category: 'Support',
    icon: <Heart className="w-6 h-6" />,
    color: '#FF0040',
    description: 'Customer retention, satisfaction, and support excellence',
    capabilities: ['Onboarding', 'Retention strategies', 'Feedback analysis', 'Escalation handling'],
    status: 'template',
  },
  {
    id: '9',
    name: 'Content Creator',
    category: 'Content',
    icon: <Sparkles className="w-6 h-6" />,
    color: '#FFD700',
    description: 'Copywriting, content strategy, and creative production',
    capabilities: ['Blog writing', 'Social content', 'Email campaigns', 'Video scripts'],
    status: 'template',
  },
  {
    id: '10',
    name: 'Data Analyst',
    category: 'Analytics',
    icon: <TrendingUp className="w-6 h-6" />,
    color: '#0066FF',
    description: 'Data insights, reporting, and business intelligence',
    capabilities: ['Data visualization', 'Trend analysis', 'KPI tracking', 'Predictive modeling'],
    status: 'template',
  },
  {
    id: '11',
    name: 'Product Manager',
    category: 'Product',
    icon: <Lightbulb className="w-6 h-6" />,
    color: '#39FF14',
    description: 'Product strategy, roadmaps, and feature prioritization',
    capabilities: ['Roadmap planning', 'User research', 'Feature specs', 'Launch strategy'],
    status: 'template',
  },
  {
    id: '12',
    name: 'Design Lead',
    category: 'Design',
    icon: <Award className="w-6 h-6" />,
    color: '#9D00FF',
    description: 'UI/UX design, brand identity, and creative direction',
    capabilities: ['UI design', 'UX research', 'Brand guidelines', 'Design systems'],
    status: 'template',
  },
  {
    id: '13',
    name: 'Real Estate Pro',
    category: 'Real Estate',
    icon: <Home className="w-6 h-6" />,
    color: '#FFD700',
    description: 'Property investment, market analysis, and deal structuring',
    capabilities: ['Market analysis', 'Deal evaluation', 'Negotiation', 'Portfolio management'],
    status: 'template',
  },
  {
    id: '14',
    name: 'Healthcare Advisor',
    category: 'Healthcare',
    icon: <Heart className="w-6 h-6" />,
    color: '#FF0040',
    description: 'Medical practice management and healthcare strategy',
    capabilities: ['Practice optimization', 'Patient experience', 'Compliance', 'Revenue cycle'],
    status: 'template',
  },
  {
    id: '15',
    name: 'Education Expert',
    category: 'Education',
    icon: <GraduationCap className="w-6 h-6" />,
    color: '#0066FF',
    description: 'Learning design, curriculum development, and EdTech',
    capabilities: ['Curriculum design', 'Assessment creation', 'Learning analytics', 'EdTech integration'],
    status: 'template',
  },
  {
    id: '16',
    name: 'E-commerce Specialist',
    category: 'E-commerce',
    icon: <ShoppingCart className="w-6 h-6" />,
    color: '#FF6B00',
    description: 'Online store optimization, conversion, and growth',
    capabilities: ['Store optimization', 'Conversion rate', 'Inventory management', 'Customer journey'],
    status: 'template',
  },
  {
    id: '17',
    name: 'Supply Chain',
    category: 'Logistics',
    icon: <Truck className="w-6 h-6" />,
    color: '#00FFFF',
    description: 'Inventory management, logistics, and supply optimization',
    capabilities: ['Inventory optimization', 'Vendor management', 'Logistics planning', 'Cost reduction'],
    status: 'template',
  },
  {
    id: '18',
    name: 'Investment Analyst',
    category: 'Investment',
    icon: <TrendingUp className="w-6 h-6" />,
    color: '#39FF14',
    description: 'Portfolio analysis, market research, and investment strategy',
    capabilities: ['Portfolio analysis', 'Market research', 'Risk assessment', 'Asset allocation'],
    status: 'template',
  },
  {
    id: '19',
    name: 'Startup Advisor',
    category: 'Startup',
    icon: <Lightbulb className="w-6 h-6" />,
    color: '#FFD700',
    description: 'Funding strategy, growth hacking, and startup scaling',
    capabilities: ['Pitch deck', 'Fundraising', 'Growth strategy', 'Investor relations'],
    status: 'template',
  },
  {
    id: '20',
    name: 'Executive Coach',
    category: 'Leadership',
    icon: <Briefcase className="w-6 h-6" />,
    color: '#9D00FF',
    description: 'Leadership development, executive presence, and strategic thinking',
    capabilities: ['Leadership coaching', 'Strategic planning', 'Team building', 'Decision making'],
    status: 'template',
  },
];

export default function MyAI() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const categories = Array.from(new Set(agentTemplates.map((a) => a.category)));

  const filteredAgents = agentTemplates.filter((agent) => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || agent.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-glow-combined pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFD700] rounded-full filter blur-[150px] opacity-5" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0066FF] rounded-full filter blur-[150px] opacity-10" />

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-orbitron font-bold mb-2">
              <span className="text-white">My</span>
              <span className="neon-text-gold ml-2">AI</span>
            </h1>
            <p className="text-gray-400">
              No-code agent builder • 20 pre-created specialists • Unlimited customization
            </p>
          </div>
          <Button
            onClick={() => setShowCreateModal(true)}
            className="btn-neon-green px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Custom Agent
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search agents by name or category..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-black/50 border border-[#C0C0C0]/30 text-white placeholder-gray-500 focus:border-[#0066FF]"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg transition-all ${
                !selectedCategory
                  ? 'bg-[#0066FF] text-white'
                  : 'glass-card text-gray-400 hover:text-white'
              }`}
            >
              All
            </button>
            {categories.slice(0, 6).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0066FF] text-white'
                    : 'glass-card text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Agent Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAgents.map((agent) => (
            <div
              key={agent.id}
              className="glass-card p-6 rounded-2xl hover:border-[var(--neon-blue)] transition-all cursor-pointer group"
              onClick={() => setLocation('/chat')}
            >
              {/* Agent Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${agent.color}20 0%, transparent 100%)`,
                  border: `1px solid ${agent.color}40`,
                  color: agent.color,
                }}
              >
                {agent.icon}
              </div>

              {/* Agent Info */}
              <h3 className="text-lg font-semibold text-white mb-1">{agent.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{agent.category}</p>
              <p className="text-sm text-gray-400 mb-4 line-clamp-2">{agent.description}</p>

              {/* Capabilities */}
              <div className="flex flex-wrap gap-1 mb-4">
                {agent.capabilities.slice(0, 2).map((cap, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-400"
                  >
                    {cap}
                  </span>
                ))}
                {agent.capabilities.length > 2 && (
                  <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-400">
                    +{agent.capabilities.length - 2}
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <Button
                  size="sm"
                  className="btn-glass text-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLocation('/chat');
                  }}
                >
                  <Play className="w-4 h-4 mr-1" />
                  Start Chat
                </Button>
                <button
                  className="p-2 hover:bg-white/5 rounded-lg"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreVertical className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>
          ))}

          {/* Create Custom Card */}
          <div
            onClick={() => setShowCreateModal(true)}
            className="glass-card p-6 rounded-2xl border-dashed border-2 border-[#C0C0C0]/30 hover:border-[#39FF14] transition-all cursor-pointer flex flex-col items-center justify-center min-h-[280px] group"
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-[#39FF14]/10 border border-[#39FF14]/30 group-hover:scale-110 transition-all">
              <Plus className="w-6 h-6 text-[#39FF14]" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Create Custom Agent</h3>
            <p className="text-sm text-gray-400 text-center">
              Build your own AI agent with custom capabilities and personality
            </p>
          </div>
        </div>

        {/* Create Modal Placeholder */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="glass-card max-w-2xl w-full p-8 rounded-2xl">
              <h2 className="text-2xl font-orbitron font-bold text-white mb-6">
                Create Custom Agent
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Agent Name</label>
                  <input
                    type="text"
                    placeholder="My Custom Agent"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-[#C0C0C0]/30 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Category</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-black/50 border border-[#C0C0C0]/30 text-white">
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Description</label>
                  <textarea
                    placeholder="Describe what your agent specializes in..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-[#C0C0C0]/30 text-white resize-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Capabilities (comma separated)</label>
                  <input
                    type="text"
                    placeholder="Research, Analysis, Writing..."
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-[#C0C0C0]/30 text-white"
                  />
                </div>
              </div>
              
              <div className="flex gap-4 mt-8">
                <Button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 btn-glass py-3"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowCreateModal(false);
                    setLocation('/chat');
                  }}
                  className="flex-1 bg-[#39FF14] text-black hover:shadow-[0_0_30px_rgba(57,255,20,0.5)] py-3"
                >
                  Create Agent
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
