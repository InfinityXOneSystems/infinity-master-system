import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NeuralNetworkCanvas from '@/components/NeuralNetworkCanvas';
import { ChevronLeft, ChevronRight, Sparkles, Zap, Target } from 'lucide-react';

// Full-body cyborg agent data
const AGENTS = [
  {
    id: 1,
    name: 'Visionary X',
    title: 'The Elon Musk of Innovation Strategy',
    industry: 'Technology & Innovation',
    image: '/agents/visionary-x-fullbody.png',
    color: '#00E5FF',
    motto: 'Think 10x, Build 100x',
    stats: { power: 95, intelligence: 98, creativity: 100, speed: 85, specialty: 'Disruption' }
  },
  {
    id: 2,
    name: 'Oracle Prime',
    title: 'The Warren Buffett of Financial Intelligence',
    industry: 'Finance & Investment',
    image: '/agents/oracle-prime-fullbody.png',
    color: '#FFD700',
    motto: 'Patience Pays, Wisdom Wins',
    stats: { power: 88, intelligence: 100, creativity: 75, speed: 70, specialty: 'Analysis' }
  },
  {
    id: 3,
    name: 'Influence Nova',
    title: 'The Oprah of Brand Building',
    industry: 'Marketing & Influence',
    image: '/agents/influence-nova-fullbody.png',
    color: '#FF1493',
    motto: 'Inspire, Connect, Transform',
    stats: { power: 90, intelligence: 85, creativity: 95, speed: 92, specialty: 'Persuasion' }
  },
  {
    id: 4,
    name: 'Swift Echo',
    title: 'The Jeff Bezos of Operations',
    industry: 'Operations & Logistics',
    image: '/agents/swift-echo-fullbody.png',
    color: '#00FF41',
    motto: 'Speed is Strategy',
    stats: { power: 85, intelligence: 90, creativity: 70, speed: 100, specialty: 'Execution' }
  },
  {
    id: 5,
    name: 'Rock Titan',
    title: 'The Dwayne Johnson of Leadership',
    industry: 'Leadership & Culture',
    image: '/agents/rock-titan-fullbody.png',
    color: '#FF6B35',
    motto: 'Lead with Heart, Win with Grit',
    stats: { power: 100, intelligence: 80, creativity: 85, speed: 88, specialty: 'Motivation' }
  },
  {
    id: 6,
    name: 'Sage Quantum',
    title: 'The Einstein of Problem Solving',
    industry: 'Science & Research',
    image: '/agents/sage-quantum-fullbody.png',
    color: '#9D4EDD',
    motto: 'Question Everything, Solve Anything',
    stats: { power: 75, intelligence: 100, creativity: 98, speed: 65, specialty: 'Innovation' }
  },
  {
    id: 7,
    name: 'Atlas Commerce',
    title: 'The Steve Jobs of Product Design',
    industry: 'Product & Design',
    image: '/agents/atlas-commerce-fullbody.png',
    color: '#FF3366',
    motto: 'Simplicity is Genius',
    stats: { power: 80, intelligence: 92, creativity: 100, speed: 85, specialty: 'Design' }
  },
  {
    id: 8,
    name: 'Nexus Strategy',
    title: 'The Sun Tzu of Business Strategy',
    industry: 'Strategy & Planning',
    image: '/agents/nexus-strategy-fullbody.png',
    color: '#00D9FF',
    motto: 'Win Before the Battle Begins',
    stats: { power: 90, intelligence: 98, creativity: 88, speed: 80, specialty: 'Tactics' }
  },
  {
    id: 9,
    name: 'Quantum Code',
    title: 'The Bill Gates of Software',
    industry: 'Software Engineering',
    image: '/agents/quantum-code-fullbody.png',
    color: '#39FF14',
    motto: 'Code is Poetry, Logic is Art',
    stats: { power: 70, intelligence: 100, creativity: 90, speed: 95, specialty: 'Engineering' }
  },
  {
    id: 10,
    name: 'Neural Sage',
    title: 'The Andrew Ng of AI/ML',
    industry: 'Artificial Intelligence',
    image: '/agents/neural-sage-fullbody.png',
    color: '#FF00FF',
    motto: 'Intelligence Amplified, Future Realized',
    stats: { power: 85, intelligence: 100, creativity: 95, speed: 90, specialty: 'AI' }
  },
  {
    id: 11,
    name: 'Phoenix Beat',
    title: 'The Quincy Jones of Music Production',
    industry: 'Music & Entertainment',
    image: '/agents/phoenix-beat-fullbody.png',
    color: '#D946EF',
    motto: 'Feel the Rhythm, Create the Magic',
    stats: { power: 80, intelligence: 85, creativity: 100, speed: 92, specialty: 'Production' }
  },
  {
    id: 12,
    name: 'Luna Pulse',
    title: 'The MrBeast of Viral Content',
    industry: 'Content Creation',
    image: '/agents/luna-pulse-fullbody.png',
    color: '#FF69B4',
    motto: 'Engage, Entertain, Elevate',
    stats: { power: 75, intelligence: 80, creativity: 98, speed: 100, specialty: 'Virality' }
  },
  {
    id: 13,
    name: 'Titan Victory',
    title: 'The Michael Jordan of Sports Excellence',
    industry: 'Sports & Athletics',
    image: '/agents/titan-victory-fullbody.png',
    color: '#00E5FF',
    motto: 'Champions are Made, Not Born',
    stats: { power: 100, intelligence: 85, creativity: 80, speed: 98, specialty: 'Performance' }
  },
  {
    id: 14,
    name: 'Vital Core',
    title: 'The Dr. Oz of Healthcare Innovation',
    industry: 'Healthcare & Medicine',
    image: '/agents/vital-core-fullbody.png',
    color: '#00CED1',
    motto: 'Heal with Science, Care with Heart',
    stats: { power: 85, intelligence: 98, creativity: 85, speed: 80, specialty: 'Medicine' }
  },
  {
    id: 15,
    name: 'Justice Prime',
    title: 'The Ruth Bader Ginsburg of Legal Strategy',
    industry: 'Legal & Compliance',
    image: '/agents/justice-prime-fullbody.png',
    color: '#FFD700',
    motto: 'Justice Through Intelligence',
    stats: { power: 90, intelligence: 100, creativity: 85, speed: 75, specialty: 'Law' }
  },
  {
    id: 16,
    name: 'Pulse Rhythm',
    title: 'The Billie Eilish of Gen Z Music',
    industry: 'Music & Youth Culture',
    image: '/agents/pulse-rhythm-fullbody.png',
    color: '#9D4EDD',
    motto: 'Vibe Different, Sound Unique',
    stats: { power: 78, intelligence: 82, creativity: 100, speed: 95, specialty: 'Artistry' }
  },
  {
    id: 17,
    name: 'Apex Gamer',
    title: 'The Faker of Esports Dominance',
    industry: 'Gaming & Esports',
    image: '/agents/apex-gamer-fullbody.png',
    color: '#FF3366',
    motto: 'Play Smart, Win Big',
    stats: { power: 88, intelligence: 92, creativity: 85, speed: 100, specialty: 'Gaming' }
  },
  {
    id: 18,
    name: 'Viral Maven',
    title: 'The PewDiePie of Digital Influence',
    industry: 'Digital Content',
    image: '/agents/viral-maven-fullbody.png',
    color: '#FF8C00',
    motto: 'Create, Connect, Conquer',
    stats: { power: 80, intelligence: 85, creativity: 98, speed: 95, specialty: 'Content' }
  },
  {
    id: 19,
    name: 'Code Prodigy',
    title: 'The Mark Zuckerberg of Startups',
    industry: 'Tech Entrepreneurship',
    image: '/agents/code-prodigy-fullbody.png',
    color: '#00E5FF',
    motto: 'Build Fast, Scale Faster',
    stats: { power: 75, intelligence: 98, creativity: 95, speed: 100, specialty: 'Startups' }
  },
  {
    id: 20,
    name: 'Impact Youth',
    title: 'The Greta Thunberg of Activism',
    industry: 'Social Impact',
    image: '/agents/impact-youth-fullbody.png',
    color: '#39FF14',
    motto: 'Change Starts Now',
    stats: { power: 92, intelligence: 88, creativity: 90, speed: 85, specialty: 'Activism' }
  }
];

const AgentBuilder = () => {
  const [selectedAgent, setSelectedAgent] = useState(AGENTS[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handlePrevious = () => {
    const newIndex = currentIndex === 0 ? AGENTS.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    setSelectedAgent(AGENTS[newIndex]);
  };

  const handleNext = () => {
    const newIndex = currentIndex === AGENTS.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    setSelectedAgent(AGENTS[newIndex]);
  };

  const handleSelectAgent = (agent: typeof AGENTS[0], index: number) => {
    setSelectedAgent(agent);
    setCurrentIndex(index);
  };

  return (
    <div className="fixed inset-0 bg-black text-white flex overflow-hidden">
      {/* Neural Network Background */}
      <div className="fixed inset-0 z-0">
        <NeuralNetworkCanvas />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30 pointer-events-none z-0" />

      <div className="relative z-10 w-full h-full flex">
        {/* Left Side - Full-Body Cyborg Agent with Environment Background */}
        <div className="w-1/2 flex flex-col items-center justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedAgent.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              {/* Full-Body Agent Image WITH Background */}
              <motion.img
                src={selectedAgent.image}
                alt={selectedAgent.name}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  filter: `brightness(1.1) contrast(1.1)`,
                }}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />

              {/* Gradient Overlay for Better Text Contrast on Right Side */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/60" />

              {/* Color Accent Glow */}
              <motion.div
                className="absolute inset-0 opacity-20 mix-blend-overlay"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${selectedAgent.color}, transparent 70%)`
                }}
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.3, 0.2]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />

              {/* Floating Particles */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full"
                  style={{
                    background: selectedAgent.color,
                    boxShadow: `0 0 10px ${selectedAgent.color}`,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`
                  }}
                  animate={{
                    y: [0, -100],
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0]
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: 'easeOut'
                  }}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Border Accent */}
          <div className="absolute right-0 top-0 bottom-0 w-1" style={{ background: selectedAgent.color, boxShadow: `0 0 20px ${selectedAgent.color}` }} />
        </div>

        {/* Right Side - Agent Stats & Selection */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-8 border-b border-white/10 bg-black/20 backdrop-blur-xl">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold mb-2"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <span className="text-[#00E5FF]" style={{ textShadow: '0 0 20px #00E5FF' }}>AGENT</span>{' '}
              <span className="text-white">BUILDER</span>
            </motion.h1>
            <p className="text-white/70 text-lg">Select your AI cyborg agent - Video game character selection</p>
          </div>

          {/* Agent Info Panel */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedAgent.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Agent Header */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: `linear-gradient(135deg, ${selectedAgent.color}40, transparent)`
                    }}
                  />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <Target className="w-8 h-8" style={{ color: selectedAgent.color }} />
                      <h2 className="text-4xl font-bold" style={{ color: selectedAgent.color, textShadow: `0 0 20px ${selectedAgent.color}` }}>
                        {selectedAgent.name}
                      </h2>
                    </div>
                    <p className="text-xl text-white/90 mb-2">{selectedAgent.title}</p>
                    <p className="text-white/70">{selectedAgent.industry}</p>
                    <div className="mt-4 px-4 py-2 rounded-lg bg-black/40 border border-white/20 inline-block">
                      <p className="text-lg italic" style={{ color: selectedAgent.color }}>"{selectedAgent.motto}"</p>
                    </div>
                  </div>
                </div>

                {/* RPG Stats */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <Zap className="w-6 h-6" style={{ color: selectedAgent.color }} />
                    <span>RPG STATISTICS</span>
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(selectedAgent.stats).map(([stat, value], index) => (
                      <motion.div
                        key={stat}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white/90 font-bold uppercase text-sm">{stat}</span>
                          <span className="text-white/70 font-mono">{typeof value === 'number' ? `${value}/100` : value}</span>
                        </div>
                        {typeof value === 'number' && (
                          <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/10">
                            <motion.div
                              className="h-full rounded-full"
                              style={{
                                background: `linear-gradient(90deg, ${selectedAgent.color}, ${selectedAgent.color}80)`,
                                boxShadow: `0 0 10px ${selectedAgent.color}`
                              }}
                              initial={{ width: 0 }}
                              animate={{ width: `${value}%` }}
                              transition={{ duration: 0.8, delay: index * 0.1 }}
                            />
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Select Agent Button */}
                <motion.button
                  className="w-full py-6 rounded-2xl font-bold text-2xl text-white relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${selectedAgent.color}, ${selectedAgent.color}80)`,
                    border: `2px solid ${selectedAgent.color}`,
                    boxShadow: `0 0 40px ${selectedAgent.color}60`
                  }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: `0 0 60px ${selectedAgent.color}80`
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    animate={{
                      x: ['-100%', '100%']
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'linear'
                    }}
                  />
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Sparkles className="w-8 h-8" />
                    SELECT {selectedAgent.name.toUpperCase()}
                  </span>
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Character Selection Carousel */}
          <div className="p-6 border-t border-white/10 bg-black/20 backdrop-blur-xl">
            <div className="relative">
              <div className="flex items-center gap-4">
                <motion.button
                  onClick={handlePrevious}
                  className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(0,229,255,0.5)' }}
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
                    {AGENTS.map((agent, index) => (
                      <motion.div
                        key={agent.id}
                        onClick={() => handleSelectAgent(agent, index)}
                        className="flex-shrink-0 w-28 cursor-pointer"
                        style={{ scrollSnapAlign: 'start' }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <div
                          className="relative p-3 rounded-xl transition-all duration-300"
                          style={{
                            background: selectedAgent.id === agent.id ? `${agent.color}20` : 'rgba(255,255,255,0.05)',
                            border: selectedAgent.id === agent.id ? `2px solid ${agent.color}` : '2px solid rgba(255,255,255,0.1)',
                            boxShadow: selectedAgent.id === agent.id ? `0 0 30px ${agent.color}60` : 'none'
                          }}
                        >
                          {/* Agent Portrait */}
                          <div className="w-full aspect-square rounded-lg mb-2 overflow-hidden bg-black/40 border border-white/10">
                            <img
                              src={agent.image}
                              alt={agent.name}
                              className="w-full h-full object-cover"
                              style={{
                                filter: selectedAgent.id === agent.id ? `drop-shadow(0 0 10px ${agent.color})` : 'none'
                              }}
                            />
                          </div>
                          <p className="text-xs font-bold text-center truncate text-white/90">{agent.name}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.button
                  onClick={handleNext}
                  className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(0,229,255,0.5)' }}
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
