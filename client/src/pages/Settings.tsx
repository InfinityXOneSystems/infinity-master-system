import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Lock, Bot, Key, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';

type AgentMode = 'auto' | 'hybrid' | 'manual';

export default function Settings() {
  const [agentMode, setAgentMode] = useState<AgentMode>('hybrid');
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});

  // Mock vault credentials - replace with actual tRPC query
  const vaultCredentials = [
    { id: 1, name: 'Google Workspace API', key: 'GOOGLE_WORKSPACE_KEY', value: '••••••••••••••••', lastUsed: '2 hours ago' },
    { id: 2, name: 'Twilio API', key: 'TWILIO_API_KEY', value: '••••••••••••••••', lastUsed: '1 day ago' },
    { id: 3, name: 'OpenAI API', key: 'OPENAI_API_KEY', value: '••••••••••••••••', lastUsed: '5 minutes ago' },
    { id: 4, name: 'Stripe API', key: 'STRIPE_API_KEY', value: '••••••••••••••••', lastUsed: 'Never' }
  ];

  const toggleSecretVisibility = (id: number) => {
    setShowSecrets(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="container max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-orbitron">
            <span className="text-white">SETTINGS</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Configure your AI agent and manage credentials
          </p>
        </motion.div>

        {/* Agent Mode */}
        <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Bot className="text-[#39FF14]" size={32} />
            <div>
              <h2 className="text-2xl font-bold text-white font-orbitron">Agent Mode</h2>
              <p className="text-white/60 text-sm">Control how Lead Sniper AI operates</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <button
              onClick={() => setAgentMode('auto')}
              className={`p-6 rounded-lg border-2 transition-all ${
                agentMode === 'auto'
                  ? 'border-[#39FF14] bg-[#39FF14]/10'
                  : 'border-white/10 bg-black/40 hover:border-white/20'
              }`}
            >
              <div className="text-center">
                <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                  agentMode === 'auto' ? 'bg-[#39FF14]' : 'bg-white/10'
                }`}>
                  <Bot size={24} className={agentMode === 'auto' ? 'text-black' : 'text-white'} />
                </div>
                <h3 className="text-white font-bold mb-2">Full Auto</h3>
                <p className="text-white/60 text-xs">
                  AI operates 100% autonomously. Manages email, calls, trading, and workspace without approval.
                </p>
              </div>
            </button>

            <button
              onClick={() => setAgentMode('hybrid')}
              className={`p-6 rounded-lg border-2 transition-all ${
                agentMode === 'hybrid'
                  ? 'border-[#0066FF] bg-[#0066FF]/10'
                  : 'border-white/10 bg-black/40 hover:border-white/20'
              }`}
            >
              <div className="text-center">
                <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                  agentMode === 'hybrid' ? 'bg-[#0066FF]' : 'bg-white/10'
                }`}>
                  <Bot size={24} className="text-white" />
                </div>
                <h3 className="text-white font-bold mb-2">Hybrid</h3>
                <p className="text-white/60 text-xs">
                  AI suggests actions and drafts content. You review and approve before execution.
                </p>
              </div>
            </button>

            <button
              onClick={() => setAgentMode('manual')}
              className={`p-6 rounded-lg border-2 transition-all ${
                agentMode === 'manual'
                  ? 'border-white bg-white/10'
                  : 'border-white/10 bg-black/40 hover:border-white/20'
              }`}
            >
              <div className="text-center">
                <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                  agentMode === 'manual' ? 'bg-white' : 'bg-white/10'
                }`}>
                  <SettingsIcon size={24} className={agentMode === 'manual' ? 'text-black' : 'text-white'} />
                </div>
                <h3 className="text-white font-bold mb-2">Manual</h3>
                <p className="text-white/60 text-xs">
                  AI provides insights only. All actions require manual execution by you.
                </p>
              </div>
            </button>
          </div>

          {agentMode === 'auto' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 p-4 bg-[#39FF14]/10 border border-[#39FF14]/30 rounded-lg"
            >
              <p className="text-white/80 text-sm">
                <strong className="text-[#39FF14]">Warning:</strong> In Full Auto mode, the AI will access your vault credentials 
                to perform actions on your behalf. Ensure you trust the AI's decision-making before enabling this mode.
              </p>
            </motion.div>
          )}
        </Card>

        {/* Credentials Vault */}
        <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Lock className="text-[#0066FF]" size={32} />
              <div>
                <h2 className="text-2xl font-bold text-white font-orbitron">Credentials Vault</h2>
                <p className="text-white/60 text-sm">Securely store API keys and credentials</p>
              </div>
            </div>
            <Button className="bg-[#0066FF] hover:bg-[#0066FF]/80 text-white">
              <Plus size={20} className="mr-2" />
              Add Credential
            </Button>
          </div>

          <div className="space-y-3">
            {vaultCredentials.map(cred => (
              <div
                key={cred.id}
                className="p-4 bg-black/60 rounded-lg border border-white/10 hover:border-[#0066FF]/50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Key className="text-[#0066FF]" size={16} />
                      <h3 className="text-white font-semibold">{cred.name}</h3>
                    </div>
                    <div className="flex items-center gap-4">
                      <code className="text-white/60 text-xs font-mono">{cred.key}</code>
                      <span className="text-white/40 text-xs">•</span>
                      <span className="text-white/40 text-xs">Last used: {cred.lastUsed}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleSecretVisibility(cred.id)}
                    >
                      {showSecrets[cred.id] ? <EyeOff size={16} /> : <Eye size={16} />}
                    </Button>
                    <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-400">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
                {showSecrets[cred.id] && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3 p-3 bg-black/80 rounded border border-[#0066FF]/30"
                  >
                    <code className="text-[#0066FF] text-xs font-mono break-all">
                      sk_live_51234567890abcdefghijklmnopqrstuvwxyz
                    </code>
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-[#0066FF]/10 border border-[#0066FF]/30 rounded-lg">
            <p className="text-white/80 text-sm">
              <strong className="text-[#0066FF]">Security:</strong> All credentials are encrypted at rest and in transit. 
              Only the AI agent (when in Full Auto mode) and you can access these credentials.
            </p>
          </div>
        </Card>

        {/* Preferences */}
        <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10 mt-6">
          <h2 className="text-2xl font-bold text-white font-orbitron mb-6">Preferences</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-white/60 mb-2 text-sm">Industry Focus</label>
              <select className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white focus:outline-none focus:border-[#39FF14]/50">
                <option>Technology</option>
                <option>Real Estate</option>
                <option>Finance</option>
                <option>Healthcare</option>
                <option>E-commerce</option>
              </select>
            </div>

            <div>
              <label className="block text-white/60 mb-2 text-sm">Target Region</label>
              <select className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white focus:outline-none focus:border-[#39FF14]/50">
                <option>United States</option>
                <option>Florida (Treasure Coast)</option>
                <option>California</option>
                <option>New York</option>
                <option>Global</option>
              </select>
            </div>

            <div>
              <label className="block text-white/60 mb-2 text-sm">Lead Score Threshold</label>
              <input
                type="range"
                min="0"
                max="100"
                defaultValue="80"
                className="w-full"
              />
              <div className="flex justify-between text-white/40 text-xs mt-1">
                <span>0%</span>
                <span>80%</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          <Button className="w-full mt-6 bg-[#39FF14] hover:bg-[#39FF14]/80 text-black">
            Save Preferences
          </Button>
        </Card>
      </div>
    </div>
  );
}
