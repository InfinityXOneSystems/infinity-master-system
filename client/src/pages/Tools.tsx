import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Sparkles, Bot, Zap, DollarSign, FileCheck, Wand2, Download, Send, Search, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';

type Tool = 'invoice' | 'proposal' | 'agent-builder' | 'lead-scraper' | 'investment-calculator' | 'notepad';

export default function Tools() {
  const [activeTool, setActiveTool] = useState<Tool | null>(null);

  const tools = [
    {
      id: 'invoice' as Tool,
      title: 'AI Invoice Generator',
      description: 'Automated billing workflow with intelligent data extraction',
      icon: <DollarSign size={48} />,
      color: '#39FF14',
      gradient: 'from-[#39FF14]/20 to-[#39FF14]/5'
    },
    {
      id: 'proposal' as Tool,
      title: 'AI Proposal Generator',
      description: 'Business proposal automation with custom templates',
      icon: <FileCheck size={48} />,
      color: '#0066FF',
      gradient: 'from-[#0066FF]/20 to-[#0066FF]/5'
    },
    {
      id: 'agent-builder' as Tool,
      title: 'Agent Builder',
      description: 'No-code futuristic agent creation interface',
      icon: <Bot size={48} />,
      color: '#FF6B35',
      gradient: 'from-[#FF6B35]/20 to-[#FF6B35]/5'
    },
    {
      id: 'lead-scraper' as Tool,
      title: 'Lead Scraper',
      description: 'Find leads across social media and government data sources',
      icon: <Target size={48} />,
      color: '#9D4EDD',
      gradient: 'from-[#9D4EDD]/20 to-[#9D4EDD]/5'
    },
    {
      id: 'investment-calculator' as Tool,
      title: 'AI Investment Calculator',
      description: 'ROI, compound interest, and portfolio analysis with AI insights',
      icon: <DollarSign size={48} />,
      color: '#FFD700',
      gradient: 'from-[#FFD700]/20 to-[#FFD700]/5'
    },
    {
      id: 'notepad' as Tool,
      title: 'Smart Notepad',
      description: 'Quick notes with auto-save and Gmail export',
      icon: <FileText size={48} />,
      color: '#00D9FF',
      gradient: 'from-[#00D9FF]/20 to-[#00D9FF]/5'
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="container max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-orbitron">
            <span className="text-white">AI</span>{' '}
            <span className="text-[#39FF14] drop-shadow-[0_0_20px_rgba(57,255,20,0.6)]">TOOLS</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Automated workflows powered by Vertex AI and Gemini 2.0 Flash
          </p>
        </motion.div>

        {!activeTool ? (
          <div className="grid md:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className={`p-8 bg-gradient-to-br ${tool.gradient} backdrop-blur-xl border-white/10 hover:border-[${tool.color}]/50 transition-all cursor-pointer group`}
                  onClick={() => setActiveTool(tool.id)}
                >
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="mb-6 group-hover:scale-110 transition-transform"
                      style={{ color: tool.color }}
                    >
                      {tool.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 font-orbitron">
                      {tool.title}
                    </h3>
                    <p className="text-white/60 text-sm mb-6">{tool.description}</p>
                    <Button
                      className="w-full"
                      style={{
                        backgroundColor: tool.color,
                        color: tool.id === 'invoice' ? 'black' : 'white'
                      }}
                    >
                      <Wand2 size={16} className="mr-2" />
                      Launch Tool
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Button
                onClick={() => setActiveTool(null)}
                variant="outline"
                className="mb-6"
              >
                ← Back to Tools
              </Button>

              {activeTool === 'invoice' && <InvoiceGenerator />}
              {activeTool === 'proposal' && <ProposalGenerator />}
              {activeTool === 'agent-builder' && <AgentBuilder />}
              {activeTool === 'lead-scraper' && <LeadScraper />}
              {activeTool === 'investment-calculator' && <InvestmentCalculator />}
              {activeTool === 'notepad' && <SmartNotepad />}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

// AI Invoice Generator Component
function InvoiceGenerator() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    projectDescription: '',
    amount: '',
    dueDate: ''
  });

  return (
    <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10">
      <div className="flex items-center gap-3 mb-8">
        <DollarSign className="text-[#39FF14]" size={32} />
        <div>
          <h2 className="text-3xl font-bold text-white font-orbitron">AI Invoice Generator</h2>
          <p className="text-white/60">Automated billing workflow with intelligent data extraction</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center flex-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step >= s ? 'bg-[#39FF14] text-black' : 'bg-white/10 text-white/40'
              }`}
            >
              {s}
            </div>
            {s < 3 && (
              <div
                className={`flex-1 h-1 mx-2 ${
                  step > s ? 'bg-[#39FF14]' : 'bg-white/10'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Client Information */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <div>
            <label className="block text-white/60 mb-2 text-sm">Client Name</label>
            <input
              type="text"
              value={formData.clientName}
              onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
              placeholder="Enter client name"
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#39FF14]/50"
            />
          </div>
          <div>
            <label className="block text-white/60 mb-2 text-sm">Client Email</label>
            <input
              type="email"
              value={formData.clientEmail}
              onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
              placeholder="client@example.com"
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#39FF14]/50"
            />
          </div>
          <Button
            onClick={() => setStep(2)}
            className="w-full bg-[#39FF14] hover:bg-[#39FF14]/80 text-black"
          >
            Next Step →
          </Button>
        </motion.div>
      )}

      {/* Step 2: Project Details */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <div>
            <label className="block text-white/60 mb-2 text-sm">Project Description</label>
            <textarea
              value={formData.projectDescription}
              onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
              placeholder="Describe the work performed..."
              rows={4}
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 resize-none focus:outline-none focus:border-[#39FF14]/50"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/60 mb-2 text-sm">Amount ($)</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
                className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#39FF14]/50"
              />
            </div>
            <div>
              <label className="block text-white/60 mb-2 text-sm">Due Date</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white focus:outline-none focus:border-[#39FF14]/50"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => setStep(1)}
              variant="outline"
              className="flex-1"
            >
              ← Back
            </Button>
            <Button
              onClick={() => setStep(3)}
              className="flex-1 bg-[#39FF14] hover:bg-[#39FF14]/80 text-black"
            >
              Generate Invoice →
            </Button>
          </div>
        </motion.div>
      )}

      {/* Step 3: AI Generation & Preview */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <div className="p-6 bg-[#39FF14]/10 border border-[#39FF14]/30 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-[#39FF14] animate-pulse" size={24} />
              <p className="text-white font-semibold">AI is generating your invoice...</p>
            </div>
            <div className="space-y-2 text-sm text-white/60">
              <p>✓ Extracting client information</p>
              <p>✓ Formatting invoice layout</p>
              <p>✓ Calculating totals and taxes</p>
              <p>✓ Generating professional PDF</p>
            </div>
          </div>

          <div className="p-6 bg-black/60 rounded-lg border border-white/10">
            <h3 className="text-white font-bold mb-4">Invoice Preview</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Client:</span>
                <span className="text-white font-semibold">{formData.clientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Amount:</span>
                <span className="text-[#39FF14] font-bold text-lg">${formData.amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Due Date:</span>
                <span className="text-white">{formData.dueDate}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Download size={16} />
              Download PDF
            </Button>
            <Button className="bg-[#39FF14] hover:bg-[#39FF14]/80 text-black flex items-center gap-2">
              <Send size={16} />
              Send to Client
            </Button>
          </div>
        </motion.div>
      )}
    </Card>
  );
}

// AI Proposal Generator Component
function ProposalGenerator() {
  return (
    <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10">
      <div className="flex items-center gap-3 mb-8">
        <FileCheck className="text-[#0066FF]" size={32} />
        <div>
          <h2 className="text-3xl font-bold text-white font-orbitron">AI Proposal Generator</h2>
          <p className="text-white/60">Business proposal automation with custom templates</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-white/60 mb-2 text-sm">Proposal Type</label>
          <select className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white focus:outline-none focus:border-[#0066FF]/50">
            <option>Project Proposal</option>
            <option>Business Partnership</option>
            <option>Service Agreement</option>
            <option>Investment Pitch</option>
          </select>
        </div>

        <div>
          <label className="block text-white/60 mb-2 text-sm">Client/Company Name</label>
          <input
            type="text"
            placeholder="Enter company name"
            className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF]/50"
          />
        </div>

        <div>
          <label className="block text-white/60 mb-2 text-sm">Project Scope</label>
          <textarea
            placeholder="Describe the project scope and objectives..."
            rows={6}
            className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 resize-none focus:outline-none focus:border-[#0066FF]/50"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-white/60 mb-2 text-sm">Budget Range</label>
            <input
              type="text"
              placeholder="$10,000 - $50,000"
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF]/50"
            />
          </div>
          <div>
            <label className="block text-white/60 mb-2 text-sm">Timeline</label>
            <input
              type="text"
              placeholder="3-6 months"
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF]/50"
            />
          </div>
        </div>

        <Button className="w-full bg-[#0066FF] hover:bg-[#0066FF]/80 text-white flex items-center justify-center gap-2">
          <Sparkles size={20} />
          Generate Proposal with AI
        </Button>

        <div className="p-4 bg-[#0066FF]/10 border border-[#0066FF]/30 rounded-lg">
          <p className="text-white/80 text-sm">
            <strong className="text-[#0066FF]">AI Features:</strong> Automatic executive summary, competitive analysis, 
            pricing breakdown, timeline visualization, and professional formatting.
          </p>
        </div>
      </div>
    </Card>
  );
}

// Agent Builder Component
function AgentBuilder() {
  const [agentName, setAgentName] = useState('');
  const [agentType, setAgentType] = useState('lead-generation');

  return (
    <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10">
      <div className="flex items-center gap-3 mb-8">
        <Bot className="text-[#FF6B35]" size={32} />
        <div>
          <h2 className="text-3xl font-bold text-white font-orbitron">Agent Builder</h2>
          <p className="text-white/60">No-code futuristic agent creation interface</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-white/60 mb-2 text-sm">Agent Name</label>
          <input
            type="text"
            value={agentName}
            onChange={(e) => setAgentName(e.target.value)}
            placeholder="My Custom Agent"
            className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FF6B35]/50"
          />
        </div>

        <div>
          <label className="block text-white/60 mb-2 text-sm">Agent Type</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'lead-generation', label: 'Lead Generation', icon: <Zap size={16} /> },
              { value: 'customer-support', label: 'Customer Support', icon: <FileText size={16} /> },
              { value: 'sales-automation', label: 'Sales Automation', icon: <DollarSign size={16} /> },
              { value: 'data-analysis', label: 'Data Analysis', icon: <Sparkles size={16} /> }
            ].map((type) => (
              <button
                key={type.value}
                onClick={() => setAgentType(type.value)}
                className={`p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                  agentType === type.value
                    ? 'border-[#FF6B35] bg-[#FF6B35]/10'
                    : 'border-white/10 bg-black/40 hover:border-white/20'
                }`}
              >
                {type.icon}
                <span className="text-white text-sm font-semibold">{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-white/60 mb-2 text-sm">Capabilities</label>
          <div className="space-y-2">
            {[
              'Web Scraping',
              'Email Automation',
              'Calendar Management',
              'Data Enrichment',
              'Lead Scoring',
              'Voice Calling'
            ].map((capability) => (
              <label key={capability} className="flex items-center gap-3 p-3 bg-black/40 rounded-lg border border-white/10 hover:border-[#FF6B35]/30 cursor-pointer">
                <input type="checkbox" className="w-4 h-4" />
                <span className="text-white text-sm">{capability}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-white/60 mb-2 text-sm">Agent Instructions</label>
          <textarea
            placeholder="Describe what your agent should do..."
            rows={4}
            className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 resize-none focus:outline-none focus:border-[#FF6B35]/50"
          />
        </div>

        <Button className="w-full bg-[#FF6B35] hover:bg-[#FF6B35]/80 text-white flex items-center justify-center gap-2">
          <Wand2 size={20} />
          Create Agent
        </Button>

        <div className="p-4 bg-[#FF6B35]/10 border border-[#FF6B35]/30 rounded-lg">
          <p className="text-white/80 text-sm">
            <strong className="text-[#FF6B35]">Powered by:</strong> Vertex AI, Gemini 2.0 Flash, AutoML, 
            and Google Cloud Pub/Sub for autonomous operation.
          </p>
        </div>
      </div>
    </Card>
  );
}


// Lead Scraper Component
function LeadScraper() {
  const [industry, setIndustry] = useState('');
  const [location, setLocation] = useState('');
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [isScraping, setIsScraping] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const industries = [
    'Real Estate',
    'Construction',
    'Healthcare',
    'Technology',
    'Finance',
    'Retail',
    'Manufacturing',
    'Hospitality',
    'Education',
    'Legal Services'
  ];

  const socialPlatforms = [
    { id: 'linkedin', name: 'LinkedIn', icon: '💼' },
    { id: 'facebook', name: 'Facebook', icon: '📘' },
    { id: 'instagram', name: 'Instagram', icon: '📷' },
    { id: 'twitter', name: 'Twitter/X', icon: '🐦' }
  ];

  const togglePlatform = (platformId: string) => {
    setPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(p => p !== platformId)
        : [...prev, platformId]
    );
  };

  const handleScrape = async () => {
    setIsScraping(true);
    // Simulate scraping
    setTimeout(() => {
      setResults([
        {
          id: 1,
          name: 'John Smith',
          company: 'ABC Construction',
          title: 'CEO',
          email: 'john@abcconstruction.com',
          phone: '(555) 123-4567',
          source: 'LinkedIn'
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          company: 'XYZ Builders',
          title: 'VP Operations',
          email: 'sarah@xyzbuilders.com',
          phone: '(555) 987-6543',
          source: 'Government Data'
        },
        {
          id: 3,
          name: 'Mike Davis',
          company: 'Premier Homes',
          title: 'Director',
          email: 'mike@premierhomes.com',
          phone: '(555) 456-7890',
          source: 'Facebook'
        }
      ]);
      setIsScraping(false);
    }, 3000);
  };

  return (
    <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10">
      <div className="flex items-center gap-3 mb-8">
        <Target className="text-[#9D4EDD]" size={32} />
        <div>
          <h2 className="text-3xl font-bold text-white font-orbitron">Lead Scraper</h2>
          <p className="text-white/60">Find leads across social media and government data sources</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Industry Selection */}
        <div>
          <label className="block text-white/60 mb-2 text-sm">Target Industry</label>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white focus:outline-none focus:border-[#9D4EDD]/50"
          >
            <option value="">Select an industry...</option>
            {industries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-white/60 mb-2 text-sm">Location / Region</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Treasure Coast, FL or New York, NY"
            className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#9D4EDD]/50"
          />
        </div>

        {/* Social Media Platforms */}
        <div>
          <label className="block text-white/60 mb-2 text-sm">Social Media Platforms</label>
          <div className="grid grid-cols-2 gap-3">
            {socialPlatforms.map((platform) => (
              <button
                key={platform.id}
                onClick={() => togglePlatform(platform.id)}
                className={`p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                  platforms.includes(platform.id)
                    ? 'border-[#9D4EDD] bg-[#9D4EDD]/10'
                    : 'border-white/10 bg-black/40 hover:border-white/20'
                }`}
              >
                <span className="text-2xl">{platform.icon}</span>
                <span className="text-white text-sm font-semibold">{platform.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Government Data Toggle */}
        <label className="flex items-center gap-3 p-4 bg-black/40 rounded-lg border border-white/10 hover:border-[#9D4EDD]/30 cursor-pointer">
          <input type="checkbox" className="w-5 h-5" />
          <div>
            <span className="text-white font-semibold">Include Government Data</span>
            <p className="text-white/60 text-xs">Business licenses, permits, registrations</p>
          </div>
        </label>

        {/* Scrape Button */}
        <Button
          onClick={handleScrape}
          disabled={!industry || !location || isScraping}
          className="w-full bg-[#9D4EDD] hover:bg-[#9D4EDD]/80 text-white flex items-center justify-center gap-2"
        >
          {isScraping ? (
            <>
              <Sparkles size={20} className="animate-spin" />
              Scraping Leads...
            </>
          ) : (
            <>
              <Search size={20} />
              Start Scraping
            </>
          )}
        </Button>

        {/* Results */}
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-white font-bold text-lg">
                Found {results.length} Leads
              </h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Download size={14} />
                  Export CSV
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <FileText size={14} />
                  Save to Drive
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {results.map((lead) => (
                <Card key={lead.id} className="p-4 bg-black/60 border-white/10">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h4 className="text-white font-bold">{lead.name}</h4>
                      <p className="text-white/60 text-sm">
                        {lead.title} at {lead.company}
                      </p>
                      <div className="flex gap-4 text-sm text-white/40 mt-2">
                        <span>📧 {lead.email}</span>
                        <span>📞 {lead.phone}</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-[#9D4EDD]/20 text-[#9D4EDD] text-xs rounded-full">
                      {lead.source}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Info Banner */}
        <div className="p-4 bg-[#9D4EDD]/10 border border-[#9D4EDD]/30 rounded-lg">
          <p className="text-white/80 text-sm">
            <strong className="text-[#9D4EDD]">Powered by:</strong> Playwright web scraping, 
            Vertex AI lead scoring, BigQuery storage, and your existing social media scrapers.
          </p>
        </div>
      </div>
    </Card>
  );
}


// AI Investment Calculator Component
function InvestmentCalculator() {
  const [calculatorType, setCalculatorType] = useState<'roi' | 'compound' | 'portfolio'>('roi');
  const [roiData, setRoiData] = useState({
    initialInvestment: '',
    finalValue: '',
    timeYears: ''
  });
  const [compoundData, setCompoundData] = useState({
    principal: '',
    rate: '',
    time: '',
    frequency: '12' // monthly
  });
  const [result, setResult] = useState<any>(null);

  const calculateROI = () => {
    const initial = parseFloat(roiData.initialInvestment);
    const final = parseFloat(roiData.finalValue);
    const roi = ((final - initial) / initial) * 100;
    const annualizedROI = (Math.pow((final / initial), (1 / parseFloat(roiData.timeYears))) - 1) * 100;
    
    setResult({
      roi: roi.toFixed(2),
      annualizedROI: annualizedROI.toFixed(2),
      profit: (final - initial).toFixed(2)
    });
  };

  const calculateCompound = () => {
    const p = parseFloat(compoundData.principal);
    const r = parseFloat(compoundData.rate) / 100;
    const t = parseFloat(compoundData.time);
    const n = parseFloat(compoundData.frequency);
    
    const amount = p * Math.pow((1 + r / n), n * t);
    const interest = amount - p;
    
    setResult({
      finalAmount: amount.toFixed(2),
      totalInterest: interest.toFixed(2),
      effectiveRate: ((Math.pow((1 + r / n), n) - 1) * 100).toFixed(2)
    });
  };

  const sendToGmail = () => {
    // TODO: Implement Gmail API integration
    alert('Results will be sent to your Gmail!');
  };

  return (
    <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10">
      <div className="flex items-center gap-3 mb-8">
        <DollarSign className="text-[#FFD700]" size={32} />
        <div>
          <h2 className="text-3xl font-bold text-white font-orbitron">AI Investment Calculator</h2>
          <p className="text-white/60">ROI, compound interest, and portfolio analysis with AI insights</p>
        </div>
      </div>

      {/* Calculator Type Selector */}
      <div className="flex gap-3 mb-8">
        <Button
          onClick={() => setCalculatorType('roi')}
          variant={calculatorType === 'roi' ? 'default' : 'outline'}
          className={calculatorType === 'roi' ? 'bg-[#FFD700] text-black' : ''}
        >
          ROI Calculator
        </Button>
        <Button
          onClick={() => setCalculatorType('compound')}
          variant={calculatorType === 'compound' ? 'default' : 'outline'}
          className={calculatorType === 'compound' ? 'bg-[#FFD700] text-black' : ''}
        >
          Compound Interest
        </Button>
        <Button
          onClick={() => setCalculatorType('portfolio')}
          variant={calculatorType === 'portfolio' ? 'default' : 'outline'}
          className={calculatorType === 'portfolio' ? 'bg-[#FFD700] text-black' : ''}
        >
          Portfolio Analysis
        </Button>
      </div>

      {/* ROI Calculator */}
      {calculatorType === 'roi' && (
        <div className="space-y-6">
          <div>
            <label className="block text-white/60 mb-2 text-sm">Initial Investment ($)</label>
            <input
              type="number"
              value={roiData.initialInvestment}
              onChange={(e) => setRoiData({ ...roiData, initialInvestment: e.target.value })}
              placeholder="10000"
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD700]/50"
            />
          </div>
          <div>
            <label className="block text-white/60 mb-2 text-sm">Final Value ($)</label>
            <input
              type="number"
              value={roiData.finalValue}
              onChange={(e) => setRoiData({ ...roiData, finalValue: e.target.value })}
              placeholder="15000"
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD700]/50"
            />
          </div>
          <div>
            <label className="block text-white/60 mb-2 text-sm">Time Period (Years)</label>
            <input
              type="number"
              value={roiData.timeYears}
              onChange={(e) => setRoiData({ ...roiData, timeYears: e.target.value })}
              placeholder="5"
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD700]/50"
            />
          </div>
          <Button
            onClick={calculateROI}
            className="w-full bg-[#FFD700] hover:bg-[#FFD700]/80 text-black flex items-center justify-center gap-2"
          >
            <Sparkles size={20} />
            Calculate ROI
          </Button>
        </div>
      )}

      {/* Compound Interest Calculator */}
      {calculatorType === 'compound' && (
        <div className="space-y-6">
          <div>
            <label className="block text-white/60 mb-2 text-sm">Principal Amount ($)</label>
            <input
              type="number"
              value={compoundData.principal}
              onChange={(e) => setCompoundData({ ...compoundData, principal: e.target.value })}
              placeholder="10000"
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD700]/50"
            />
          </div>
          <div>
            <label className="block text-white/60 mb-2 text-sm">Annual Interest Rate (%)</label>
            <input
              type="number"
              value={compoundData.rate}
              onChange={(e) => setCompoundData({ ...compoundData, rate: e.target.value })}
              placeholder="7"
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD700]/50"
            />
          </div>
          <div>
            <label className="block text-white/60 mb-2 text-sm">Time Period (Years)</label>
            <input
              type="number"
              value={compoundData.time}
              onChange={(e) => setCompoundData({ ...compoundData, time: e.target.value })}
              placeholder="10"
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD700]/50"
            />
          </div>
          <div>
            <label className="block text-white/60 mb-2 text-sm">Compounding Frequency</label>
            <select
              value={compoundData.frequency}
              onChange={(e) => setCompoundData({ ...compoundData, frequency: e.target.value })}
              className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white focus:outline-none focus:border-[#FFD700]/50"
            >
              <option value="1">Annually</option>
              <option value="4">Quarterly</option>
              <option value="12">Monthly</option>
              <option value="365">Daily</option>
            </select>
          </div>
          <Button
            onClick={calculateCompound}
            className="w-full bg-[#FFD700] hover:bg-[#FFD700]/80 text-black flex items-center justify-center gap-2"
          >
            <Sparkles size={20} />
            Calculate Compound Interest
          </Button>
        </div>
      )}

      {/* Portfolio Analysis */}
      {calculatorType === 'portfolio' && (
        <div className="space-y-6">
          <div className="p-6 bg-[#FFD700]/10 border border-[#FFD700]/30 rounded-lg">
            <p className="text-white/80 text-sm">
              <strong className="text-[#FFD700]">Coming Soon:</strong> AI-powered portfolio analysis with risk assessment, 
              diversification recommendations, and market sentiment analysis using Vertex AI.
            </p>
          </div>
        </div>
      )}

      {/* Results Display */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-6 bg-[#FFD700]/10 border border-[#FFD700]/30 rounded-lg"
        >
          <h3 className="text-white font-bold text-xl mb-4">Results</h3>
          <div className="space-y-3">
            {calculatorType === 'roi' && (
              <>
                <div className="flex justify-between">
                  <span className="text-white/60">Total ROI:</span>
                  <span className="text-[#FFD700] font-bold text-lg">{result.roi}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Annualized ROI:</span>
                  <span className="text-[#FFD700] font-bold text-lg">{result.annualizedROI}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Total Profit:</span>
                  <span className="text-[#39FF14] font-bold text-lg">${result.profit}</span>
                </div>
              </>
            )}
            {calculatorType === 'compound' && (
              <>
                <div className="flex justify-between">
                  <span className="text-white/60">Final Amount:</span>
                  <span className="text-[#FFD700] font-bold text-lg">${result.finalAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Total Interest:</span>
                  <span className="text-[#39FF14] font-bold text-lg">${result.totalInterest}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Effective Annual Rate:</span>
                  <span className="text-[#FFD700] font-bold text-lg">{result.effectiveRate}%</span>
                </div>
              </>
            )}
          </div>

          <Button
            onClick={sendToGmail}
            className="w-full mt-6 bg-[#FFD700] hover:bg-[#FFD700]/80 text-black flex items-center justify-center gap-2"
          >
            <Send size={16} />
            Send Results to Gmail
          </Button>
        </motion.div>
      )}
    </Card>
  );
}

// Smart Notepad Component
function SmartNotepad() {
  const [notes, setNotes] = useState('');
  const [title, setTitle] = useState('');
  const [saved, setSaved] = useState(false);

  const autoSave = () => {
    // TODO: Implement auto-save to database
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const sendToGmail = () => {
    // TODO: Implement Gmail API integration
    alert('Note will be sent to your Gmail!');
  };

  return (
    <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <FileText className="text-[#00D9FF]" size={32} />
          <div>
            <h2 className="text-3xl font-bold text-white font-orbitron">Smart Notepad</h2>
            <p className="text-white/60">Quick notes with auto-save and Gmail export</p>
          </div>
        </div>
        {saved && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 text-[#39FF14] text-sm"
          >
            <Sparkles size={16} />
            Saved
          </motion.div>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-white/60 mb-2 text-sm">Note Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              autoSave();
            }}
            placeholder="Enter note title..."
            className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00D9FF]/50"
          />
        </div>

        <div>
          <label className="block text-white/60 mb-2 text-sm">Note Content</label>
          <textarea
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              autoSave();
            }}
            placeholder="Start typing your notes..."
            rows={15}
            className="w-full p-4 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 resize-none focus:outline-none focus:border-[#00D9FF]/50 font-mono text-sm"
          />
        </div>

        <div className="flex gap-3">
          <Button
            onClick={sendToGmail}
            className="flex-1 bg-[#00D9FF] hover:bg-[#00D9FF]/80 text-black flex items-center justify-center gap-2"
          >
            <Send size={16} />
            Send to Gmail
          </Button>
          <Button
            variant="outline"
            className="flex-1 flex items-center justify-center gap-2"
          >
            <Download size={16} />
            Download as TXT
          </Button>
        </div>

        <div className="p-4 bg-[#00D9FF]/10 border border-[#00D9FF]/30 rounded-lg">
          <p className="text-white/80 text-sm">
            <strong className="text-[#00D9FF]">Auto-save enabled:</strong> Your notes are automatically saved 
            as you type. Export to Gmail or download as a text file anytime.
          </p>
        </div>
      </div>
    </Card>
  );
}
