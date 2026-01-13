import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Loader2, Sparkles, Plus, Check, Search, User } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

export default function AgentBuilder() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAgent, setSelectedAgent] = useState<number | null>(null);
  const [isCreatingCustom, setIsCreatingCustom] = useState(false);
  const [customAgent, setCustomAgent] = useState({
    name: "",
    title: "",
    specialty: "",
    description: "",
    personality: "",
    systemPrompt: "",
  });

  const { data: agents, isLoading } = trpc.agents.list.useQuery();
  const createAgent = trpc.agents.create.useMutation();

  const filteredAgents = agents?.filter(agent =>
    agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectAgent = (agentId: number) => {
    setSelectedAgent(agentId);
    // In a real app, this would save the selection and navigate to the dashboard
    setTimeout(() => {
      setLocation("/");
    }, 500);
  };

  const handleCreateCustomAgent = async () => {
    if (!isAuthenticated) return;
    
    try {
      const result = await createAgent.mutateAsync(customAgent);
      setSelectedAgent(result.id);
      setIsCreatingCustom(false);
      setTimeout(() => {
        setLocation("/");
      }, 500);
    } catch (error) {
      console.error("Failed to create agent:", error);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#001a33] via-[#002b4d] to-[#003d1a] text-white relative overflow-hidden flex items-center justify-center">
        {/* Background Glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500/20 to-transparent blur-3xl" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-500/20 to-transparent blur-3xl" />
        </div>
        
        <Card className="bg-white/5 border-white/10 max-w-md w-full mx-4 relative z-10">
          <CardHeader className="text-center">
            <Sparkles className="w-12 h-12 mx-auto mb-4 text-green-400" />
            <CardTitle className="text-2xl text-white">Choose Your Agent</CardTitle>
            <CardDescription className="text-gray-300">
              Please log in to select or create your AI agent
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full bg-green-500 hover:bg-green-600 text-black">
              <a href={getLoginUrl()}>Login to Continue</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001a33] via-[#002b4d] to-[#003d1a] text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500/20 to-transparent blur-3xl" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-500/20 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Choose Your AI Agent
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Select from 20 world-class expert agents, each modeled after industry leaders, or create your own custom agent
          </p>
        </div>

        <Tabs defaultValue="celebrity" className="max-w-7xl mx-auto">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 bg-white/5 border border-white/10">
            <TabsTrigger value="celebrity" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              Celebrity Agents
            </TabsTrigger>
            <TabsTrigger value="custom" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              Create Custom
            </TabsTrigger>
          </TabsList>

          <TabsContent value="celebrity">
            {/* Search */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, specialty, or expertise..."
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* Agents Grid */}
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-green-400" />
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredAgents?.map((agent) => (
                  <Card
                    key={agent.id}
                    className={`bg-white/5 border-white/10 hover:bg-white/10 transition-all cursor-pointer ${
                      selectedAgent === agent.id ? "ring-2 ring-green-500" : ""
                    }`}
                    onClick={() => handleSelectAgent(agent.id)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between mb-3">
                        {agent.avatar ? (
                          <img
                            src={agent.avatar}
                            alt={agent.name}
                            className="w-16 h-16 rounded-full border-2 border-green-500"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
                            <User className="w-8 h-8 text-green-400" />
                          </div>
                        )}
                        {selectedAgent === agent.id && (
                          <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                            <Check className="w-4 h-4 text-black" />
                          </div>
                        )}
                      </div>
                      <CardTitle className="text-lg text-white">{agent.name}</CardTitle>
                      <CardDescription className="text-xs text-gray-400">
                        {agent.title}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Badge variant="outline" className="mb-3 border-green-500 text-green-400">
                        {agent.specialty}
                      </Badge>
                      <p className="text-sm text-gray-300 line-clamp-3">
                        {agent.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="custom">
            <Card className="max-w-2xl mx-auto bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Plus className="w-5 h-5 text-green-400" />
                  Create Your Custom Agent
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Design an AI agent with your own specifications and personality
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-white mb-2 block">
                    Agent Name
                  </label>
                  <Input
                    value={customAgent.name}
                    onChange={(e) => setCustomAgent({ ...customAgent, name: e.target.value })}
                    placeholder="e.g., Dr. Sarah Chen"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-white mb-2 block">
                    Title / Role
                  </label>
                  <Input
                    value={customAgent.title}
                    onChange={(e) => setCustomAgent({ ...customAgent, title: e.target.value })}
                    placeholder="e.g., AI Research Scientist"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-white mb-2 block">
                    Specialty
                  </label>
                  <Input
                    value={customAgent.specialty}
                    onChange={(e) => setCustomAgent({ ...customAgent, specialty: e.target.value })}
                    placeholder="e.g., Machine Learning & Data Science"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-white mb-2 block">
                    Description
                  </label>
                  <Textarea
                    value={customAgent.description}
                    onChange={(e) => setCustomAgent({ ...customAgent, description: e.target.value })}
                    placeholder="Describe your agent's expertise and approach..."
                    className="min-h-[100px] bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-white mb-2 block">
                    Personality Traits (JSON)
                  </label>
                  <Textarea
                    value={customAgent.personality}
                    onChange={(e) => setCustomAgent({ ...customAgent, personality: e.target.value })}
                    placeholder='{"traits": ["analytical", "creative"], "style": "direct", "focus": "innovation"}'
                    className="min-h-[80px] bg-white/5 border-white/10 text-white placeholder:text-gray-500 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-white mb-2 block">
                    System Prompt
                  </label>
                  <Textarea
                    value={customAgent.systemPrompt}
                    onChange={(e) => setCustomAgent({ ...customAgent, systemPrompt: e.target.value })}
                    placeholder="You are [name]. Focus on [specialty]. Your approach is [style]..."
                    className="min-h-[120px] bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                </div>

                <Button
                  onClick={handleCreateCustomAgent}
                  disabled={!customAgent.name || !customAgent.title || !customAgent.specialty || createAgent.isPending}
                  className="w-full bg-green-500 hover:bg-green-600 text-black"
                >
                  {createAgent.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating Agent...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Create Agent
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
