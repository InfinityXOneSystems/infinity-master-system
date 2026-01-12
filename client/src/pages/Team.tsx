import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";

export default function Team() {
  const { data: agents, isLoading } = trpc.agents.list.useQuery();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", "business", "technology", "investing", "leadership", "productivity"];

  const filteredAgents = agents?.filter((agent: any) => {
    if (selectedCategory === "all") return true;
    return agent.specialty.toLowerCase().includes(selectedCategory);
  });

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
            Meet Our AI Agents
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            20 world-class AI agents, each modeled after industry leaders with specialized capabilities
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-green-500 text-black"
                    : "bg-white/5 border border-white/20 text-white hover:bg-white/10"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-6 md:grid-cols-4 mb-16">
          <div className="p-6 bg-white/5 border border-green-500/30 rounded-lg text-center">
            <div className="text-4xl font-bold text-green-400 mb-2">20</div>
            <div className="text-gray-300">Expert Agents</div>
          </div>
          <div className="p-6 bg-white/5 border border-blue-500/30 rounded-lg text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">24/7</div>
            <div className="text-gray-300">Always Available</div>
          </div>
          <div className="p-6 bg-white/5 border border-cyan-500/30 rounded-lg text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">100+</div>
            <div className="text-gray-300">Specialized Skills</div>
          </div>
          <div className="p-6 bg-white/5 border border-yellow-500/30 rounded-lg text-center">
            <div className="text-4xl font-bold text-yellow-400 mb-2">∞</div>
            <div className="text-gray-300">Learning Capacity</div>
          </div>
        </div>

        {/* Agents Grid */}
        {isLoading ? (
          <div className="text-center py-20">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-green-500 border-t-transparent" />
            <p className="mt-4 text-gray-300">Loading agents...</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAgents?.map((agent: any) => (
              <div
                key={agent.id}
                className="group p-6 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-green-500/50 transition-all cursor-pointer"
              >
                {/* Agent Avatar */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-2xl font-bold">
                    {agent.name.split(" ").map((n: string) => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">
                      {agent.name}
                    </h3>
                    <p className="text-sm text-gray-400">{agent.role}</p>
                  </div>
                </div>

                {/* Specialty Badge */}
                <div className="inline-block px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-sm text-green-400 mb-3">
                  {agent.specialty}
                </div>

                {/* Description */}
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                  {agent.description}
                </p>

                {/* Capabilities */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    Key Capabilities
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {agent.capabilities?.slice(0, 3).map((capability: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-500/20 border border-blue-500/30 rounded text-xs text-blue-400"
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <div className="text-lg font-bold text-green-400">98%</div>
                    <div className="text-xs text-gray-400">Accuracy</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-blue-400">5.2k</div>
                    <div className="text-xs text-gray-400">Tasks</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-cyan-400">4.9</div>
                    <div className="text-xs text-gray-400">Rating</div>
                  </div>
                </div>

                {/* Action Button */}
                <button className="mt-4 w-full py-2 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 font-semibold hover:bg-green-500 hover:text-black transition-all">
                  Chat with {agent.name.split(" ")[0]}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="p-8 bg-gradient-to-r from-blue-500/10 to-green-500/10 border border-white/20 rounded-lg max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4">
              Can't Find the Right Agent?
            </h2>
            <p className="text-gray-300 mb-6">
              Create your own custom AI agent with specialized capabilities tailored to your exact needs
            </p>
            <button className="px-8 py-3 bg-green-500 hover:bg-green-600 text-black font-bold rounded-lg transition-all">
              Build Custom Agent →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
