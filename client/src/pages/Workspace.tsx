import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { StickyNote, Mail, FolderOpen, Plus, Search, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';

type Tab = 'keep' | 'gmail' | 'drive';

export default function Workspace() {
  const [activeTab, setActiveTab] = useState<Tab>('keep');

  const tabs = [
    { id: 'keep' as Tab, label: 'Google Keep', icon: <StickyNote size={20} /> },
    { id: 'gmail' as Tab, label: 'Gmail', icon: <Mail size={20} /> },
    { id: 'drive' as Tab, label: 'Drive', icon: <FolderOpen size={20} /> }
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
            <span className="text-white">GOOGLE</span>{' '}
            <span className="text-[#39FF14] drop-shadow-[0_0_20px_rgba(57,255,20,0.6)]">WORKSPACE</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Unified access to Keep, Gmail, and Drive with AI automation
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-black/40 backdrop-blur-xl border border-white/10 rounded-full p-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-[#39FF14] text-black'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Google Keep */}
        {activeTab === 'keep' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                  <input
                    type="text"
                    placeholder="Search notes..."
                    className="w-full pl-10 pr-4 py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-[#39FF14]/50"
                  />
                </div>
              </div>
              <Button className="bg-[#39FF14] hover:bg-[#39FF14]/80 text-black">
                <Plus size={20} className="mr-2" />
                New Note
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Card key={i} className="p-6 bg-black/40 backdrop-blur-xl border-white/10 hover:border-[#39FF14]/50 transition-all cursor-pointer">
                  <h3 className="text-white font-semibold mb-2">Note Title {i}</h3>
                  <p className="text-white/60 text-sm line-clamp-3">
                    This is a sample note content. Click to view or edit the full note.
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-white/40">
                    <span>2 hours ago</span>
                    <Bot size={14} className="text-[#39FF14]" title="AI-enhanced" />
                  </div>
                </Card>
              ))}
            </div>

            <Card className="p-6 bg-[#39FF14]/10 border-[#39FF14]/30">
              <div className="flex items-start gap-4">
                <Bot size={32} className="text-[#39FF14] flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold mb-2">AI Note Assistant</h3>
                  <p className="text-white/60 text-sm">
                    Lead Sniper AI automatically organizes your notes, creates summaries, and extracts action items.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Gmail */}
        {activeTab === 'gmail' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                  <input
                    type="text"
                    placeholder="Search emails..."
                    className="w-full pl-10 pr-4 py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF]/50"
                  />
                </div>
              </div>
              <Button className="bg-[#0066FF] hover:bg-[#0066FF]/80 text-white">
                <Plus size={20} className="mr-2" />
                Compose
              </Button>
            </div>

            <Card className="p-6 bg-black/40 backdrop-blur-xl border-white/10">
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div
                    key={i}
                    className="p-4 bg-black/60 rounded-lg border border-white/10 hover:border-[#0066FF]/50 transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-white font-semibold text-sm">Lead Follow-up #{i}</h4>
                        <p className="text-white/60 text-xs">from: leads@example.com</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/40">2h ago</span>
                        <Bot size={14} className="text-[#39FF14]" title="AI-drafted" />
                      </div>
                    </div>
                    <p className="text-white/60 text-sm line-clamp-2">
                      Thank you for your interest in our services. I wanted to follow up on our previous conversation...
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-[#0066FF]/10 border-[#0066FF]/30">
              <div className="flex items-start gap-4">
                <Bot size={32} className="text-[#0066FF] flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold mb-2">AI Email Assistant</h3>
                  <p className="text-white/60 text-sm">
                    Lead Sniper AI drafts responses, schedules follow-ups, and prioritizes important emails automatically.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Google Drive */}
        {activeTab === 'drive' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                  <input
                    type="text"
                    placeholder="Search files..."
                    className="w-full pl-10 pr-4 py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF]/50"
                  />
                </div>
              </div>
              <Button className="bg-[#0066FF] hover:bg-[#0066FF]/80 text-white">
                <Plus size={20} className="mr-2" />
                Upload
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {['Lead Reports', 'Proposals', 'Contracts', 'Analytics', 'Templates', 'Archives'].map((folder, i) => (
                <Card key={i} className="p-6 bg-black/40 backdrop-blur-xl border-white/10 hover:border-[#0066FF]/50 transition-all cursor-pointer">
                  <FolderOpen className="text-[#0066FF] mb-3" size={32} />
                  <h3 className="text-white font-semibold text-sm mb-1">{folder}</h3>
                  <p className="text-white/40 text-xs">{Math.floor(Math.random() * 50)} files</p>
                  {i < 2 && (
                    <div className="mt-2">
                      <Bot size={12} className="text-[#39FF14]" title="AI-organized" />
                    </div>
                  )}
                </Card>
              ))}
            </div>

            <Card className="p-6 bg-[#39FF14]/10 border-[#39FF14]/30">
              <div className="flex items-start gap-4">
                <Bot size={32} className="text-[#39FF14] flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold mb-2">AI File Organization</h3>
                  <p className="text-white/60 text-sm">
                    Lead Sniper AI automatically creates folders, organizes files by project, and maintains templates for common documents.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
