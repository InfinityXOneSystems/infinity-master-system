import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NeuralNetworkCanvas from '@/components/NeuralNetworkCanvas';
import HumanoidAgent3D from '@/components/HumanoidAgent3D';
import { INDUSTRY_AGENTS, IndustryAgent } from '@/data/industryAgents';
import { ChevronLeft, ChevronRight, Sparkles, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AgentBuilder = () => {
  const [selectedAgent, setSelectedAgent] = useState<IndustryAgent>(INDUSTRY_AGENTS[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handlePrevious = () => {
    const newIndex = currentIndex === 0 ? INDUSTRY_AGENTS.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    setSelectedAgent(INDUSTRY_AGENTS[newIndex]);
  };

  const handleNext = () => {
    const newIndex = currentIndex === INDUSTRY_AGENTS.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    setSelectedAgent(INDUSTRY_AGENTS[newIndex]);
  };

  const handleSelectAgent = (agent: IndustryAgent, index: number) => {
    setSelectedAgent(agent);
    setCurrentIndex(index);
    setIsCustomMode(false);
  };

  return (
    <div className="fixed inset-0 bg-black text-white flex overflow-hidden">
      {/* Neural Network Background */}
      <div className="fixed inset-0 z-0">
        <NeuralNetworkCanvas />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30 pointer-events-none z-0" />

      <div className="relative z-10 w-full h-full flex">
        {/* Left Side - 3D Agent Visualization */}
        <div className="w-1/3 flex flex-col items-center justify-center p-8 border-r border-white/10 bg-black/20 backdrop-blur-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedAgent.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full flex items-center justify-center"
            >
              <HumanoidAgent3D
                agentName={selectedAgent.name}
                agentColor={selectedAgent.color}
                className="w-full max-w-md"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side - Agent Info & Carousel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-8 border-b border-white/10 bg-black/20 backdrop-blur-xl">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold mb-2"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <span className="text-[#3399FF] text-glow">AGENT</span> BUILDER
            </motion.h1>
            <p className="text-white/70">Choose from 20 industry-leading AI agents or build your own</p>
          </div>

          {/* Agent Statistics Panel */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedAgent.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Agent Header */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-3xl font-bold mb-2" style={{ color: selectedAgent.color }}>
                        {selectedAgent.name}
                      </h2>
                      <p className="text-white/60 text-sm mb-1">Inspired by {selectedAgent.inspiredBy}</p>
                      <p className="text-white/80 font-medium">{selectedAgent.industry}</p>
                    </div>
                    <motion.div
                      className="px-4 py-2 rounded-xl"
                      style={{
                        background: `${selectedAgent.color}20`,
                        border: `2px solid ${selectedAgent.color}`,
                        boxShadow: `0 0 20px ${selectedAgent.color}40`
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Sparkles className="w-6 h-6" style={{ color: selectedAgent.color }} />
                    </motion.div>
                  </div>
                  <p className="text-lg italic text-white/90">"{selectedAgent.tagline}"</p>
                </div>

                {/* About */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                  <h3 className="text-xl font-bold mb-3 text-white/90">About</h3>
                  <p className="text-white/80 leading-relaxed">{selectedAgent.about}</p>
                </div>

                {/* Specialties */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                  <h3 className="text-xl font-bold mb-3 text-white/90">Specialties</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedAgent.specialties.map((specialty, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white/90"
                      >
                        {specialty}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                  <h3 className="text-xl font-bold mb-3 text-white/90">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedAgent.skills.map((skill, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: `${selectedAgent.color}20`,
                          border: `1px solid ${selectedAgent.color}40`,
                          color: selectedAgent.color
                        }}
                      >
                        {skill}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Personality Traits */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                  <h3 className="text-xl font-bold mb-3 text-white/90">Personality Traits</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedAgent.personalityTraits.map((trait, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-4 py-2 rounded-lg bg-white/10 text-sm text-white/90"
                      >
                        {trait}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Core Beliefs */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                  <h3 className="text-xl font-bold mb-3 text-white/90">Core Beliefs</h3>
                  <ul className="space-y-2">
                    {selectedAgent.coreBeliefs.map((belief, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <div
                          className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: selectedAgent.color, boxShadow: `0 0 10px ${selectedAgent.color}` }}
                        />
                        <p className="text-white/80">{belief}</p>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel */}
          <div className="p-6 border-t border-white/10 bg-black/20 backdrop-blur-xl">
            {/* Build My Own Agent Button */}
            <motion.button
              onClick={() => setIsCustomMode(true)}
              className="w-full mb-4 px-6 py-4 rounded-xl flex items-center justify-center gap-3 font-bold text-white overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #9333EA 0%, #D946EF 50%, #EC4899 100%)',
                border: '2px solid #D946EF',
                boxShadow: '0 0 30px rgba(217, 70, 239, 0.5)'
              }}
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 40px rgba(217, 70, 239, 0.7)'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <Plus className="w-5 h-5" />
              <span>Build My Own Agent</span>
            </motion.button>

            {/* Agent Carousel */}
            <div className="relative">
              <div className="flex items-center gap-4">
                <motion.button
                  onClick={handlePrevious}
                  className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>

                <div className="flex-1 overflow-hidden">
                  <div
                    ref={carouselRef}
                    className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
                    style={{ scrollSnapType: 'x mandatory' }}
                  >
                    {INDUSTRY_AGENTS.map((agent, index) => (
                      <motion.div
                        key={agent.id}
                        onClick={() => handleSelectAgent(agent, index)}
                        className="flex-shrink-0 w-32 cursor-pointer"
                        style={{ scrollSnapAlign: 'start' }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <div
                          className="relative p-4 rounded-xl transition-all duration-300"
                          style={{
                            background: selectedAgent.id === agent.id ? `${agent.color}20` : 'rgba(255,255,255,0.05)',
                            border: selectedAgent.id === agent.id ? `2px solid ${agent.color}` : '2px solid rgba(255,255,255,0.1)',
                            boxShadow: selectedAgent.id === agent.id ? `0 0 30px ${agent.color}60` : 'none'
                          }}
                        >
                          {/* Agent Avatar Placeholder */}
                          <div
                            className="w-full aspect-square rounded-lg mb-2 flex items-center justify-center"
                            style={{
                              background: `linear-gradient(135deg, ${agent.color}40, ${agent.color}20)`,
                              border: `1px solid ${agent.color}60`
                            }}
                          >
                            <Sparkles className="w-8 h-8" style={{ color: agent.color }} />
                          </div>
                          <p className="text-xs font-bold text-center truncate text-white/90">{agent.name}</p>
                          <p className="text-[10px] text-center text-white/60 truncate">{agent.industry.split(' ')[0]}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.button
                  onClick={handleNext}
                  className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronRight className="w-6 h-6" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentBuilder;
