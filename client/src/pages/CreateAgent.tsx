import { useState } from 'react';
import { 
  Sparkles, 
  Zap, 
  Brain, 
  Heart, 
  Users,
  Briefcase,
  Home,
  ChevronRight,
  ChevronLeft,
  Check,
  Volume2,
  MessageSquare,
  TrendingUp,
  Target,
  Activity,
  Shield,
  Settings,
  Sliders
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

// Avatar options
const avatarStyles = [
  { id: 'professional-m', name: 'Professional Male', gender: 'male', style: 'professional' },
  { id: 'professional-f', name: 'Professional Female', gender: 'female', style: 'professional' },
  { id: 'creative-m', name: 'Creative Male', gender: 'male', style: 'creative' },
  { id: 'creative-f', name: 'Creative Female', gender: 'female', style: 'creative' },
  { id: 'mentor-m', name: 'Mentor Male', gender: 'male', style: 'mentor' },
  { id: 'mentor-f', name: 'Mentor Female', gender: 'female', style: 'mentor' },
  { id: 'tech-m', name: 'Tech Expert Male', gender: 'male', style: 'tech' },
  { id: 'tech-f', name: 'Tech Expert Female', gender: 'female', style: 'tech' },
  { id: 'executive-m', name: 'Executive Male', gender: 'male', style: 'executive' },
  { id: 'executive-f', name: 'Executive Female', gender: 'female', style: 'executive' },
  { id: 'friendly-m', name: 'Friendly Male', gender: 'male', style: 'friendly' },
  { id: 'friendly-f', name: 'Friendly Female', gender: 'female', style: 'friendly' },
];

const ethnicities = [
  'Caucasian', 'African', 'Asian', 'Hispanic/Latino', 'Middle Eastern', 
  'South Asian', 'Pacific Islander', 'Mixed/Multiracial', 'Other'
];

const industries = [
  'Technology', 'Finance', 'Healthcare', 'Real Estate', 'Marketing',
  'Sales', 'Legal', 'Education', 'E-commerce', 'Manufacturing',
  'Consulting', 'Media & Entertainment', 'Non-profit', 'Government',
  'Hospitality', 'Retail', 'Transportation', 'Energy', 'Agriculture', 'Other'
];

const skillSets = [
  { id: 'research', name: 'Research & Analysis', icon: Brain },
  { id: 'communication', name: 'Communication', icon: MessageSquare },
  { id: 'strategy', name: 'Strategic Planning', icon: Target },
  { id: 'data', name: 'Data Analysis', icon: TrendingUp },
  { id: 'creative', name: 'Creative Thinking', icon: Sparkles },
  { id: 'technical', name: 'Technical Skills', icon: Settings },
  { id: 'leadership', name: 'Leadership', icon: Users },
  { id: 'problemsolving', name: 'Problem Solving', icon: Activity },
  { id: 'emotional', name: 'Emotional Intelligence', icon: Heart },
  { id: 'negotiation', name: 'Negotiation', icon: Shield },
];

const capabilities = [
  { id: 'email', name: 'Email Management', description: 'Draft, send, and organize emails' },
  { id: 'calendar', name: 'Calendar Management', description: 'Schedule meetings and events' },
  { id: 'research', name: 'Web Research', description: 'Find and summarize information' },
  { id: 'documents', name: 'Document Creation', description: 'Create reports, presentations' },
  { id: 'data', name: 'Data Analysis', description: 'Analyze spreadsheets and data' },
  { id: 'social', name: 'Social Media', description: 'Manage social media presence' },
  { id: 'crm', name: 'CRM Management', description: 'Update customer records' },
  { id: 'calls', name: 'AI Voice Calls', description: 'Make and receive calls' },
  { id: 'leads', name: 'Lead Generation', description: 'Find and qualify leads' },
  { id: 'predictions', name: 'Predictive Analysis', description: 'Forecast trends and outcomes' },
  { id: 'simulations', name: 'Simulations', description: 'Run business scenarios' },
  { id: 'intelligence', name: 'Intelligence Gathering', description: 'Monitor competitors and market' },
];

const tones = [
  { id: 'professional', name: 'Professional', description: 'Formal, business-focused communication' },
  { id: 'friendly', name: 'Friendly', description: 'Warm, approachable, conversational' },
  { id: 'mentor', name: 'Mentor', description: 'Guiding, educational, supportive' },
  { id: 'direct', name: 'Direct', description: 'Concise, to-the-point, efficient' },
  { id: 'empathetic', name: 'Empathetic', description: 'Understanding, caring, emotionally aware' },
  { id: 'motivational', name: 'Motivational', description: 'Inspiring, uplifting, encouraging' },
];

const autonomyModes = [
  { 
    id: 'full-auto', 
    name: 'Full Auto', 
    description: 'Agent operates independently, only notifying you of important decisions',
    color: '#39FF14',
    features: ['Autonomous task execution', 'Proactive outreach', 'Auto-scheduling', 'Independent research']
  },
  { 
    id: 'hybrid', 
    name: 'Hybrid', 
    description: 'Agent handles routine tasks, asks for approval on important matters',
    color: '#0066FF',
    features: ['Routine automation', 'Approval workflows', 'Suggested actions', 'Collaborative decisions']
  },
  { 
    id: 'manual', 
    name: 'Manual', 
    description: 'Agent assists and suggests, but you make all decisions',
    color: '#9D00FF',
    features: ['Task suggestions', 'Draft preparation', 'Research assistance', 'Full user control']
  },
];

export default function CreateAgent() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [isCreating, setIsCreating] = useState(false);
  const [agentCreated, setAgentCreated] = useState(false);
  
  // Form state
  const [agentName, setAgentName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('');
  const [selectedEthnicity, setSelectedEthnicity] = useState('');
  const [agentType, setAgentType] = useState<'business' | 'personal'>('business');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedCapabilities, setSelectedCapabilities] = useState<string[]>([]);
  const [selectedTone, setSelectedTone] = useState('');
  const [emotionalLevel, setEmotionalLevel] = useState(70);
  const [intellectualLevel, setIntellectualLevel] = useState(80);
  const [philosophicalLevel, setPhilosophicalLevel] = useState(60);
  const [inputPreference, setInputPreference] = useState(50);
  const [autonomyMode, setAutonomyMode] = useState('hybrid');

  const totalSteps = 5;

  const toggleSkill = (skillId: string) => {
    setSelectedSkills(prev => 
      prev.includes(skillId) 
        ? prev.filter(s => s !== skillId)
        : [...prev, skillId]
    );
  };

  const toggleCapability = (capId: string) => {
    setSelectedCapabilities(prev => 
      prev.includes(capId) 
        ? prev.filter(c => c !== capId)
        : [...prev, capId]
    );
  };

  const handleCreate = async () => {
    setIsCreating(true);
    // Simulate agent creation with master invocation prompt
    await new Promise(resolve => setTimeout(resolve, 3000));
    setAgentCreated(true);
    setIsCreating(false);
  };

  const getAvatarGradient = () => {
    const avatar = avatarStyles.find(a => a.id === selectedAvatar);
    if (!avatar) return 'from-[#0066FF]/30 to-[#39FF14]/30';
    
    switch (avatar.style) {
      case 'professional': return 'from-[#0066FF]/40 to-[#00FFFF]/40';
      case 'creative': return 'from-[#9D00FF]/40 to-[#FF0040]/40';
      case 'mentor': return 'from-[#39FF14]/40 to-[#FFD700]/40';
      case 'tech': return 'from-[#0066FF]/40 to-[#39FF14]/40';
      case 'executive': return 'from-[#FFD700]/40 to-[#C0C0C0]/40';
      case 'friendly': return 'from-[#FF6B00]/40 to-[#FFD700]/40';
      default: return 'from-[#0066FF]/30 to-[#39FF14]/30';
    }
  };

  if (agentCreated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-glow-combined pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#39FF14] rounded-full filter blur-[150px] opacity-20 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0066FF] rounded-full filter blur-[150px] opacity-20 animate-pulse" />
        
        <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
          {/* Avatar Display */}
          <div className="relative w-48 h-48 mx-auto mb-8">
            <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${getAvatarGradient()} animate-pulse`} />
            <div className="absolute inset-2 rounded-full bg-black/80 flex items-center justify-center">
              <div className="relative">
                <Sparkles className="w-20 h-20 text-[#39FF14]" />
                {/* Electric veining effect */}
                <div className="absolute inset-0 animate-ping opacity-30">
                  <Zap className="w-20 h-20 text-[#0066FF]" />
                </div>
              </div>
            </div>
            {/* Glow ring */}
            <div className="absolute -inset-4 rounded-full border-2 border-[#39FF14]/30 animate-spin-slow" style={{ animationDuration: '8s' }} />
            <div className="absolute -inset-8 rounded-full border border-[#0066FF]/20 animate-spin-slow" style={{ animationDuration: '12s', animationDirection: 'reverse' }} />
          </div>

          <h1 className="text-4xl font-orbitron font-bold mb-4">
            <span className="text-white">Meet </span>
            <span className="neon-text-green">{agentName || 'Your AI Partner'}</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-8">
            Your autonomous AI partner is ready to transform your {agentType === 'business' ? 'business' : 'life'}
          </p>

          <div className="glass-card p-6 rounded-2xl mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Agent Capabilities Activated</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {selectedCapabilities.map(capId => {
                const cap = capabilities.find(c => c.id === capId);
                return cap ? (
                  <span key={capId} className="px-3 py-1 rounded-full bg-[#39FF14]/20 text-[#39FF14] text-sm">
                    {cap.name}
                  </span>
                ) : null;
              })}
            </div>
          </div>

          <Button
            onClick={() => setLocation('/chat')}
            className="px-12 py-6 text-xl font-orbitron font-bold bg-gradient-to-r from-[#39FF14] to-[#0066FF] hover:shadow-[0_0_50px_rgba(57,255,20,0.5)] transition-all duration-300 rounded-2xl"
          >
            <Sparkles className="w-6 h-6 mr-3" />
            Start Conversation
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-glow-combined pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0066FF] rounded-full filter blur-[150px] opacity-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#39FF14] rounded-full filter blur-[150px] opacity-10" />

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-orbitron font-bold mb-2">
            <span className="text-white">Create Your </span>
            <span className="neon-text-green">AI Partner</span>
          </h1>
          <p className="text-gray-400">
            Design your perfect autonomous AI companion
          </p>
        </div>

        {/* Progress Bar */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  s < step
                    ? 'bg-[#39FF14] text-black'
                    : s === step
                    ? 'bg-[#0066FF] text-white ring-4 ring-[#0066FF]/30'
                    : 'bg-white/10 text-gray-500'
                }`}
              >
                {s < step ? <Check className="w-5 h-5" /> : s}
              </div>
            ))}
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#39FF14] to-[#0066FF] transition-all duration-500"
              style={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Content */}
        <div className="max-w-4xl mx-auto">
          {/* Step 1: Avatar & Identity */}
          {step === 1 && (
            <div className="glass-card p-8 rounded-2xl">
              <h2 className="text-2xl font-orbitron font-bold text-white mb-6">
                <Sparkles className="w-6 h-6 inline mr-2 text-[#39FF14]" />
                Avatar & Identity
              </h2>

              {/* Agent Name */}
              <div className="mb-8">
                <label className="block text-sm text-gray-400 mb-2">Agent Name</label>
                <input
                  type="text"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  placeholder="Give your AI partner a name..."
                  className="w-full px-6 py-4 rounded-xl bg-black/50 border border-[#C0C0C0]/30 text-white text-lg focus:border-[#0066FF] transition-all"
                />
              </div>

              {/* Avatar Preview */}
              <div className="flex justify-center mb-8">
                <div className="relative w-40 h-40">
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${getAvatarGradient()} animate-pulse`} />
                  <div className="absolute inset-2 rounded-full bg-black/80 flex items-center justify-center overflow-hidden">
                    {selectedAvatar ? (
                      <div className="relative">
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#0066FF]/20 to-[#39FF14]/20 flex items-center justify-center">
                          <Users className="w-16 h-16 text-[#39FF14]" />
                        </div>
                        {/* Electric veining overlay */}
                        <div className="absolute inset-0 opacity-30">
                          <svg className="w-full h-full" viewBox="0 0 100 100">
                            <path
                              d="M50 10 L55 30 L70 35 L55 40 L60 60 L50 45 L40 60 L45 40 L30 35 L45 30 Z"
                              fill="none"
                              stroke="#0066FF"
                              strokeWidth="0.5"
                              className="animate-pulse"
                            />
                          </svg>
                        </div>
                      </div>
                    ) : (
                      <span className="text-gray-500 text-sm">Select Avatar</span>
                    )}
                  </div>
                  {/* Glow ring */}
                  <div className="absolute -inset-2 rounded-full border border-[#39FF14]/30" />
                </div>
              </div>

              {/* Gender Selection */}
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-3">Gender</label>
                <div className="flex gap-4">
                  {['male', 'female', 'non-binary'].map((gender) => (
                    <button
                      key={gender}
                      onClick={() => {
                        const avatar = avatarStyles.find(a => 
                          a.gender === gender || (gender === 'non-binary' && a.gender === 'male')
                        );
                        if (avatar) setSelectedAvatar(avatar.id);
                      }}
                      className={`flex-1 py-3 px-4 rounded-xl transition-all ${
                        avatarStyles.find(a => a.id === selectedAvatar)?.gender === gender ||
                        (gender === 'non-binary' && !selectedAvatar)
                          ? 'bg-[#0066FF] text-white'
                          : 'glass-card text-gray-400 hover:text-white'
                      }`}
                    >
                      {gender.charAt(0).toUpperCase() + gender.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Avatar Style Selection */}
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-3">Avatar Style</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {avatarStyles
                    .filter(a => !selectedAvatar || a.gender === avatarStyles.find(av => av.id === selectedAvatar)?.gender)
                    .map((avatar) => (
                      <button
                        key={avatar.id}
                        onClick={() => setSelectedAvatar(avatar.id)}
                        className={`p-4 rounded-xl transition-all ${
                          selectedAvatar === avatar.id
                            ? 'bg-[#0066FF]/20 border-2 border-[#0066FF]'
                            : 'glass-card hover:border-[#0066FF]/50'
                        }`}
                      >
                        <span className="text-white">{avatar.name}</span>
                      </button>
                    ))}
                </div>
              </div>

              {/* Ethnicity Selection */}
              <div>
                <label className="block text-sm text-gray-400 mb-3">Ethnicity</label>
                <div className="grid grid-cols-3 gap-2">
                  {ethnicities.map((eth) => (
                    <button
                      key={eth}
                      onClick={() => setSelectedEthnicity(eth)}
                      className={`py-2 px-3 rounded-lg text-sm transition-all ${
                        selectedEthnicity === eth
                          ? 'bg-[#39FF14]/20 border border-[#39FF14] text-[#39FF14]'
                          : 'glass-card text-gray-400 hover:text-white'
                      }`}
                    >
                      {eth}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Purpose & Industry */}
          {step === 2 && (
            <div className="glass-card p-8 rounded-2xl">
              <h2 className="text-2xl font-orbitron font-bold text-white mb-6">
                <Briefcase className="w-6 h-6 inline mr-2 text-[#0066FF]" />
                Purpose & Industry
              </h2>

              {/* Business vs Personal */}
              <div className="mb-8">
                <label className="block text-sm text-gray-400 mb-3">Agent Type</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setAgentType('business')}
                    className={`p-6 rounded-2xl transition-all ${
                      agentType === 'business'
                        ? 'bg-[#0066FF]/20 border-2 border-[#0066FF]'
                        : 'glass-card hover:border-[#0066FF]/50'
                    }`}
                  >
                    <Briefcase className={`w-10 h-10 mx-auto mb-3 ${agentType === 'business' ? 'text-[#0066FF]' : 'text-gray-500'}`} />
                    <h3 className="text-lg font-semibold text-white">Business</h3>
                    <p className="text-sm text-gray-400 mt-1">Professional tasks, sales, marketing, operations</p>
                  </button>
                  <button
                    onClick={() => setAgentType('personal')}
                    className={`p-6 rounded-2xl transition-all ${
                      agentType === 'personal'
                        ? 'bg-[#39FF14]/20 border-2 border-[#39FF14]'
                        : 'glass-card hover:border-[#39FF14]/50'
                    }`}
                  >
                    <Home className={`w-10 h-10 mx-auto mb-3 ${agentType === 'personal' ? 'text-[#39FF14]' : 'text-gray-500'}`} />
                    <h3 className="text-lg font-semibold text-white">Personal</h3>
                    <p className="text-sm text-gray-400 mt-1">Life management, wellness, productivity</p>
                  </button>
                </div>
              </div>

              {/* Industry Selection */}
              {agentType === 'business' && (
                <div>
                  <label className="block text-sm text-gray-400 mb-3">Industry Focus</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {industries.map((ind) => (
                      <button
                        key={ind}
                        onClick={() => setSelectedIndustry(ind)}
                        className={`py-3 px-4 rounded-xl text-sm transition-all ${
                          selectedIndustry === ind
                            ? 'bg-[#0066FF]/20 border border-[#0066FF] text-[#0066FF]'
                            : 'glass-card text-gray-400 hover:text-white'
                        }`}
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Skills & Capabilities */}
          {step === 3 && (
            <div className="glass-card p-8 rounded-2xl">
              <h2 className="text-2xl font-orbitron font-bold text-white mb-6">
                <Brain className="w-6 h-6 inline mr-2 text-[#9D00FF]" />
                Skills & Capabilities
              </h2>

              {/* Skill Sets */}
              <div className="mb-8">
                <label className="block text-sm text-gray-400 mb-3">Core Skill Sets</label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {skillSets.map((skill) => (
                    <button
                      key={skill.id}
                      onClick={() => toggleSkill(skill.id)}
                      className={`p-4 rounded-xl transition-all ${
                        selectedSkills.includes(skill.id)
                          ? 'bg-[#9D00FF]/20 border-2 border-[#9D00FF]'
                          : 'glass-card hover:border-[#9D00FF]/50'
                      }`}
                    >
                      <skill.icon className={`w-6 h-6 mx-auto mb-2 ${
                        selectedSkills.includes(skill.id) ? 'text-[#9D00FF]' : 'text-gray-500'
                      }`} />
                      <span className="text-xs text-white">{skill.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Capabilities */}
              <div>
                <label className="block text-sm text-gray-400 mb-3">Agent Capabilities</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {capabilities.map((cap) => (
                    <button
                      key={cap.id}
                      onClick={() => toggleCapability(cap.id)}
                      className={`p-4 rounded-xl text-left transition-all ${
                        selectedCapabilities.includes(cap.id)
                          ? 'bg-[#39FF14]/10 border border-[#39FF14]'
                          : 'glass-card hover:border-[#39FF14]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white font-medium">{cap.name}</h4>
                          <p className="text-xs text-gray-500">{cap.description}</p>
                        </div>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          selectedCapabilities.includes(cap.id)
                            ? 'bg-[#39FF14] text-black'
                            : 'bg-white/10'
                        }`}>
                          {selectedCapabilities.includes(cap.id) && <Check className="w-4 h-4" />}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Personality & Intelligence */}
          {step === 4 && (
            <div className="glass-card p-8 rounded-2xl">
              <h2 className="text-2xl font-orbitron font-bold text-white mb-6">
                <Heart className="w-6 h-6 inline mr-2 text-[#FF0040]" />
                Personality & Intelligence
              </h2>

              {/* Tone Selection */}
              <div className="mb-8">
                <label className="block text-sm text-gray-400 mb-3">Communication Tone</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {tones.map((tone) => (
                    <button
                      key={tone.id}
                      onClick={() => setSelectedTone(tone.id)}
                      className={`p-4 rounded-xl text-left transition-all ${
                        selectedTone === tone.id
                          ? 'bg-[#FF0040]/20 border-2 border-[#FF0040]'
                          : 'glass-card hover:border-[#FF0040]/50'
                      }`}
                    >
                      <h4 className="text-white font-medium">{tone.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">{tone.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sliders */}
              <div className="space-y-6">
                {/* Emotional Level */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-gray-400">Emotional Intelligence</label>
                    <span className="text-[#FF0040]">{emotionalLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={emotionalLevel}
                    onChange={(e) => setEmotionalLevel(Number(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer slider-red"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Analytical</span>
                    <span>Empathetic</span>
                  </div>
                </div>

                {/* Intellectual Level */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-gray-400">Intellectual Depth</label>
                    <span className="text-[#0066FF]">{intellectualLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={intellectualLevel}
                    onChange={(e) => setIntellectualLevel(Number(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer slider-blue"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Practical</span>
                    <span>Theoretical</span>
                  </div>
                </div>

                {/* Philosophical Level */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-gray-400">Philosophical Perspective</label>
                    <span className="text-[#9D00FF]">{philosophicalLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={philosophicalLevel}
                    onChange={(e) => setPhilosophicalLevel(Number(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer slider-purple"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Action-Oriented</span>
                    <span>Reflective</span>
                  </div>
                </div>

                {/* Input Preference */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-gray-400">User Input Preference</label>
                    <span className="text-[#FFD700]">{inputPreference}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={inputPreference}
                    onChange={(e) => setInputPreference(Number(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer slider-gold"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Proactive</span>
                    <span>Responsive</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Autonomy & Launch */}
          {step === 5 && (
            <div className="glass-card p-8 rounded-2xl">
              <h2 className="text-2xl font-orbitron font-bold text-white mb-6">
                <Sliders className="w-6 h-6 inline mr-2 text-[#FFD700]" />
                Autonomy Level & Launch
              </h2>

              {/* Autonomy Mode Selection */}
              <div className="mb-8">
                <label className="block text-sm text-gray-400 mb-3">Operation Mode</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {autonomyModes.map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setAutonomyMode(mode.id)}
                      className={`p-6 rounded-2xl text-left transition-all ${
                        autonomyMode === mode.id
                          ? `border-2`
                          : 'glass-card hover:border-white/30'
                      }`}
                      style={{
                        borderColor: autonomyMode === mode.id ? mode.color : undefined,
                        backgroundColor: autonomyMode === mode.id ? `${mode.color}15` : undefined,
                      }}
                    >
                      <h3 className="text-xl font-bold mb-2" style={{ color: mode.color }}>
                        {mode.name}
                      </h3>
                      <p className="text-sm text-gray-400 mb-4">{mode.description}</p>
                      <ul className="space-y-1">
                        {mode.features.map((feature, i) => (
                          <li key={i} className="text-xs text-gray-500 flex items-center gap-2">
                            <Check className="w-3 h-3" style={{ color: mode.color }} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="glass-card p-6 rounded-xl mb-8 border border-[#C0C0C0]/20">
                <h3 className="text-lg font-semibold text-white mb-4">Agent Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Name:</span>
                    <span className="text-white ml-2">{agentName || 'Unnamed'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Type:</span>
                    <span className="text-white ml-2 capitalize">{agentType}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Industry:</span>
                    <span className="text-white ml-2">{selectedIndustry || 'General'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Tone:</span>
                    <span className="text-white ml-2 capitalize">{selectedTone || 'Default'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Skills:</span>
                    <span className="text-white ml-2">{selectedSkills.length} selected</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Capabilities:</span>
                    <span className="text-white ml-2">{selectedCapabilities.length} enabled</span>
                  </div>
                </div>
              </div>

              {/* Launch Button */}
              <div className="text-center">
                <button
                  onClick={handleCreate}
                  disabled={isCreating}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#39FF14] via-[#0066FF] to-[#39FF14] rounded-2xl blur-lg opacity-75 group-hover:opacity-100 animate-pulse transition-all" />
                  <div className="relative px-12 py-6 bg-black rounded-2xl border border-[#39FF14]/50 group-hover:border-[#39FF14] transition-all">
                    {isCreating ? (
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 border-2 border-[#39FF14] border-t-transparent rounded-full animate-spin" />
                        <span className="text-xl font-orbitron font-bold text-[#39FF14]">
                          Creating Your AI Partner...
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <Zap className="w-6 h-6 text-[#39FF14] animate-pulse" />
                        <span className="text-xl font-orbitron font-bold text-white group-hover:text-[#39FF14] transition-all">
                          Press Here For Your AI Partner
                        </span>
                        <Zap className="w-6 h-6 text-[#39FF14] animate-pulse" />
                      </div>
                    )}
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="btn-glass px-6 py-3"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Previous
            </Button>
            
            {step < totalSteps && (
              <Button
                onClick={() => setStep(Math.min(totalSteps, step + 1))}
                className="bg-[#0066FF] hover:bg-[#0066FF]/80 px-6 py-3"
              >
                Next
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Custom slider styles */}
      <style>{`
        .slider-red::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #FF0040;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 10px #FF0040;
        }
        .slider-blue::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #0066FF;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 10px #0066FF;
        }
        .slider-purple::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #9D00FF;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 10px #9D00FF;
        }
        .slider-gold::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #FFD700;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 10px #FFD700;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow linear infinite;
        }
      `}</style>
    </div>
  );
}
