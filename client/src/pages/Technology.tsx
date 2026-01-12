export default function Technology() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001a33] via-[#002b4d] to-[#003d1a] text-white">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500/20 to-transparent blur-3xl" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-500/20 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text text-transparent mb-4">
            Technology Stack
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Built on cutting-edge AI and distributed systems architecture for 24/7 autonomous operation
          </p>
        </div>

        {/* Architecture Overview */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">System Architecture</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="p-6 bg-white/5 border border-green-500/30 rounded-lg">
              <div className="text-green-400 text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-white mb-2">Real-Time Processing</h3>
              <p className="text-gray-300">
                Event-driven architecture with WebSocket connections for instant updates and predictions
              </p>
            </div>

            <div className="p-6 bg-white/5 border border-blue-500/30 rounded-lg">
              <div className="text-blue-400 text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-bold text-white mb-2">Multi-Agent AI</h3>
              <p className="text-gray-300">
                Distributed AI agents with specialized capabilities working in parallel 24/7
              </p>
            </div>

            <div className="p-6 bg-white/5 border border-cyan-500/30 rounded-lg">
              <div className="text-cyan-400 text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-white mb-2">Enterprise Security</h3>
              <p className="text-gray-300">
                End-to-end encryption, role-based access control, and audit logging
              </p>
            </div>
          </div>
        </div>

        {/* Core Technologies */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Core Technologies</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {/* AI & Machine Learning */}
            <div className="p-8 bg-white/5 border border-white/10 rounded-lg">
              <h3 className="text-2xl font-bold text-green-400 mb-4">AI & Machine Learning</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  <span className="text-gray-300">GPT-4 & Claude for natural language processing</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  <span className="text-gray-300">Custom prediction models (LSTM, Transformer)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  <span className="text-gray-300">Reinforcement learning for agent optimization</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  <span className="text-gray-300">Real-time sentiment analysis</span>
                </div>
              </div>
            </div>

            {/* Backend Infrastructure */}
            <div className="p-8 bg-white/5 border border-white/10 rounded-lg">
              <h3 className="text-2xl font-bold text-blue-400 mb-4">Backend Infrastructure</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                  <span className="text-gray-300">Node.js + TypeScript for type safety</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                  <span className="text-gray-300">tRPC for end-to-end type-safe APIs</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                  <span className="text-gray-300">Drizzle ORM with MySQL/TiDB</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                  <span className="text-gray-300">Redis for caching and pub/sub</span>
                </div>
              </div>
            </div>

            {/* Frontend Stack */}
            <div className="p-8 bg-white/5 border border-white/10 rounded-lg">
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">Frontend Stack</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span className="text-gray-300">React 19 with TypeScript</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span className="text-gray-300">Tailwind CSS 4 for styling</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span className="text-gray-300">shadcn/ui component library</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span className="text-gray-300">Vite for lightning-fast builds</span>
                </div>
              </div>
            </div>

            {/* Data & Analytics */}
            <div className="p-8 bg-white/5 border border-white/10 rounded-lg">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">Data & Analytics</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                  <span className="text-gray-300">Real-time data pipelines</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                  <span className="text-gray-300">Autonomous web scraping (Playwright)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                  <span className="text-gray-300">Time-series prediction models</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                  <span className="text-gray-300">Custom analytics dashboard</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Technical Capabilities</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="p-6 bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20 rounded-lg">
              <h3 className="text-lg font-bold text-green-400 mb-2">99.9% Uptime</h3>
              <p className="text-gray-400 text-sm">Distributed architecture with automatic failover</p>
            </div>

            <div className="p-6 bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20 rounded-lg">
              <h3 className="text-lg font-bold text-blue-400 mb-2">&lt;100ms Latency</h3>
              <p className="text-gray-400 text-sm">Edge computing for global low-latency access</p>
            </div>

            <div className="p-6 bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/20 rounded-lg">
              <h3 className="text-lg font-bold text-cyan-400 mb-2">Infinite Scale</h3>
              <p className="text-gray-400 text-sm">Auto-scaling infrastructure handles any load</p>
            </div>

            <div className="p-6 bg-gradient-to-br from-yellow-500/10 to-transparent border border-yellow-500/20 rounded-lg">
              <h3 className="text-lg font-bold text-yellow-400 mb-2">24/7 Autonomous</h3>
              <p className="text-gray-400 text-sm">Self-healing systems with zero downtime</p>
            </div>
          </div>
        </div>

        {/* Innovation Highlights */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Innovation Highlights</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="p-6 bg-white/5 border border-white/10 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-3">Multi-Agent Orchestration</h3>
              <p className="text-gray-300 mb-4">
                20+ specialized AI agents work together, each with unique capabilities modeled after industry leaders
              </p>
              <span className="text-green-400 text-sm font-semibold">Patent Pending</span>
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-3">Predictive Intelligence Engine</h3>
              <p className="text-gray-300 mb-4">
                Proprietary algorithms combine multiple data sources for 80%+ prediction accuracy
              </p>
              <span className="text-green-400 text-sm font-semibold">Proprietary Technology</span>
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-3">Autonomous Learning Loop</h3>
              <p className="text-gray-300 mb-4">
                System continuously learns from outcomes and improves predictions without human intervention
              </p>
              <span className="text-green-400 text-sm font-semibold">Self-Improving AI</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
