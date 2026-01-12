import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, Search, Filter, Phone, Mail, Calendar, Bot, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';

type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'closed';

export default function CRM() {
  const [selectedStatus, setSelectedStatus] = useState<LeadStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock leads - replace with actual tRPC query
  const leads = [
    {
      id: 1,
      name: 'John Smith',
      company: 'Tech Corp',
      email: 'john@techcorp.com',
      phone: '+1 (555) 123-4567',
      status: 'qualified' as LeadStatus,
      value: 50000,
      lastContact: '2 days ago',
      aiScore: 85,
      source: 'Lead Sniper Scraper'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      company: 'Growth Inc',
      email: 'sarah@growthinc.com',
      phone: '+1 (555) 987-6543',
      status: 'proposal' as LeadStatus,
      value: 75000,
      lastContact: '1 hour ago',
      aiScore: 92,
      source: 'Lead Sniper Scraper'
    },
    {
      id: 3,
      name: 'Mike Davis',
      company: 'Startup Labs',
      email: 'mike@startuplabs.com',
      phone: '+1 (555) 456-7890',
      status: 'new' as LeadStatus,
      value: 30000,
      lastContact: 'Never',
      aiScore: 78,
      source: 'Manual Entry'
    }
  ];

  const statuses: { value: LeadStatus | 'all'; label: string; color: string }[] = [
    { value: 'all', label: 'All Leads', color: 'white' },
    { value: 'new', label: 'New', color: '#39FF14' },
    { value: 'contacted', label: 'Contacted', color: '#0066FF' },
    { value: 'qualified', label: 'Qualified', color: '#FFD700' },
    { value: 'proposal', label: 'Proposal', color: '#FF6B35' },
    { value: 'closed', label: 'Closed', color: '#00FF00' }
  ];

  const getStatusColor = (status: LeadStatus) => {
    const statusObj = statuses.find(s => s.value === status);
    return statusObj?.color || 'white';
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="container max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-orbitron">
            <span className="text-white">LEAD</span>{' '}
            <span className="text-[#39FF14] drop-shadow-[0_0_20px_rgba(57,255,20,0.6)]">CRM</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Intelligent lead management powered by Lead Sniper AI
          </p>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-black/40 backdrop-blur-xl border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Total Leads</p>
                <p className="text-3xl font-bold text-white">247</p>
              </div>
              <Users className="text-[#39FF14]" size={32} />
            </div>
          </Card>
          <Card className="p-6 bg-black/40 backdrop-blur-xl border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Qualified</p>
                <p className="text-3xl font-bold text-white">89</p>
              </div>
              <TrendingUp className="text-[#0066FF]" size={32} />
            </div>
          </Card>
          <Card className="p-6 bg-black/40 backdrop-blur-xl border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Pipeline Value</p>
                <p className="text-3xl font-bold text-white">$2.4M</p>
              </div>
              <TrendingUp className="text-[#FFD700]" size={32} />
            </div>
          </Card>
          <Card className="p-6 bg-black/40 backdrop-blur-xl border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">AI Score Avg</p>
                <p className="text-3xl font-bold text-white">84%</p>
              </div>
              <Bot className="text-[#39FF14]" size={32} />
            </div>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={20} />
              <input
                type="text"
                placeholder="Search leads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-[#39FF14]/50"
              />
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {statuses.map(status => (
              <button
                key={status.value}
                onClick={() => setSelectedStatus(status.value)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedStatus === status.value
                    ? 'bg-[#39FF14] text-black'
                    : 'bg-black/40 text-white/60 hover:text-white border border-white/10'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>
          <Button className="bg-[#39FF14] hover:bg-[#39FF14]/80 text-black">
            <Plus size={20} className="mr-2" />
            Add Lead
          </Button>
        </div>

        {/* Leads Table */}
        <Card className="p-6 bg-black/40 backdrop-blur-xl border-white/10">
          <div className="space-y-3">
            {leads.map(lead => (
              <motion.div
                key={lead.id}
                whileHover={{ scale: 1.01 }}
                className="p-6 bg-black/60 rounded-lg border border-white/10 hover:border-[#39FF14]/50 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-white font-bold text-lg">{lead.name}</h3>
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{
                          backgroundColor: `${getStatusColor(lead.status)}20`,
                          color: getStatusColor(lead.status),
                          border: `1px solid ${getStatusColor(lead.status)}40`
                        }}
                      >
                        {lead.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm mb-1">{lead.company}</p>
                    <div className="flex items-center gap-4 text-white/40 text-xs">
                      <span className="flex items-center gap-1">
                        <Mail size={12} />
                        {lead.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone size={12} />
                        {lead.phone}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#39FF14] mb-1">
                      ${(lead.value / 1000).toFixed(0)}K
                    </p>
                    <div className="flex items-center gap-2 text-xs text-white/60">
                      <Bot size={12} className="text-[#39FF14]" />
                      <span>AI Score: {lead.aiScore}%</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <Calendar size={12} />
                    <span>Last contact: {lead.lastContact}</span>
                    <span>•</span>
                    <span>Source: {lead.source}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="text-xs">
                      <Phone size={12} className="mr-1" />
                      Call
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs">
                      <Mail size={12} className="mr-1" />
                      Email
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* AI Assistant */}
        <Card className="mt-6 p-6 bg-[#39FF14]/10 border-[#39FF14]/30">
          <div className="flex items-start gap-4">
            <Bot size={32} className="text-[#39FF14] flex-shrink-0" />
            <div>
              <h3 className="text-white font-bold mb-2">Lead Sniper AI Active</h3>
              <p className="text-white/60 text-sm">
                AI is continuously scraping for new leads, scoring prospects, and suggesting optimal contact times. 
                All leads are automatically enriched with company data and decision-maker information.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
