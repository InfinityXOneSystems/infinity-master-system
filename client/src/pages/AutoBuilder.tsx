import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

export default function AutoBuilder() {
  const [projectDescription, setProjectDescription] = useState("");
  const [projectName, setProjectName] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildProgress, setBuildProgress] = useState(0);

  const handleBuild = async () => {
    setIsBuilding(true);
    setBuildProgress(0);
    
    // Simulate build progress
    const interval = setInterval(() => {
      setBuildProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsBuilding(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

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
          <div className="inline-block px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 font-semibold mb-4">
            ⚡ Powered by Infinity X AI
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text text-transparent mb-4">
            Auto Builder
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Describe your vision. Watch it build itself. Autonomous code generation powered by multi-agent AI.
          </p>
        </div>

        {/* Main Builder Interface */}
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left: Input Section */}
            <div className="space-y-6">
              <div className="p-8 bg-white/5 border border-white/10 rounded-lg">
                <h2 className="text-2xl font-bold text-white mb-6">What do you want to build?</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Project Name
                    </label>
                    <Input
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      placeholder="e.g., AI-Powered CRM"
                      className="bg-white/5 border-white/20 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Describe Your Vision
                    </label>
                    <Textarea
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      placeholder="Describe what you want to build in detail. Include features, design preferences, target users, and any specific requirements..."
                      rows={12}
                      className="bg-white/5 border-white/20 text-white placeholder:text-gray-500 resize-none"
                    />
                    <p className="text-xs text-gray-400 mt-2">
                      {projectDescription.length} characters • Be as detailed as possible
                    </p>
                  </div>

                  <Button
                    onClick={handleBuild}
                    disabled={isBuilding || !projectName || !projectDescription}
                    className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isBuilding ? "Building..." : "🚀 Build Automatically"}
                  </Button>
                </div>
              </div>

              {/* Features */}
              <div className="p-6 bg-gradient-to-br from-blue-500/10 to-green-500/10 border border-white/20 rounded-lg">
                <h3 className="text-lg font-bold text-white mb-4">What Auto Builder Does</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-black font-bold text-sm flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <div className="font-semibold text-white">Autonomous Architecture</div>
                      <div className="text-sm text-gray-400">Designs optimal system architecture</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-black font-bold text-sm flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <div className="font-semibold text-white">Multi-Agent Code Generation</div>
                      <div className="text-sm text-gray-400">20+ specialist agents write production code</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-black font-bold text-sm flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <div className="font-semibold text-white">Automated Testing</div>
                      <div className="text-sm text-gray-400">Generates and runs comprehensive tests</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-black font-bold text-sm flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <div className="font-semibold text-white">Instant Deployment</div>
                      <div className="text-sm text-gray-400">Deploys to production with one click</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Output Section */}
            <div className="space-y-6">
              {isBuilding ? (
                <div className="p-8 bg-white/5 border border-green-500/30 rounded-lg">
                  <h2 className="text-2xl font-bold text-white mb-6">Building {projectName}...</h2>
                  
                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between text-sm text-gray-400 mb-2">
                      <span>Progress</span>
                      <span>{buildProgress}%</span>
                    </div>
                    <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500"
                        style={{ width: `${buildProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Build Steps */}
                  <div className="space-y-4">
                    <div className={`flex items-center gap-3 ${buildProgress >= 10 ? "text-green-400" : "text-gray-500"}`}>
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${buildProgress >= 10 ? "border-green-500 bg-green-500/20" : "border-gray-600"}`}>
                        {buildProgress >= 10 ? "✓" : "1"}
                      </div>
                      <span className="font-semibold">Analyzing requirements</span>
                    </div>
                    <div className={`flex items-center gap-3 ${buildProgress >= 30 ? "text-green-400" : "text-gray-500"}`}>
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${buildProgress >= 30 ? "border-green-500 bg-green-500/20" : "border-gray-600"}`}>
                        {buildProgress >= 30 ? "✓" : "2"}
                      </div>
                      <span className="font-semibold">Designing architecture</span>
                    </div>
                    <div className={`flex items-center gap-3 ${buildProgress >= 50 ? "text-green-400" : "text-gray-500"}`}>
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${buildProgress >= 50 ? "border-green-500 bg-green-500/20" : "border-gray-600"}`}>
                        {buildProgress >= 50 ? "✓" : "3"}
                      </div>
                      <span className="font-semibold">Generating code</span>
                    </div>
                    <div className={`flex items-center gap-3 ${buildProgress >= 70 ? "text-green-400" : "text-gray-500"}`}>
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${buildProgress >= 70 ? "border-green-500 bg-green-500/20" : "border-gray-600"}`}>
                        {buildProgress >= 70 ? "✓" : "4"}
                      </div>
                      <span className="font-semibold">Running tests</span>
                    </div>
                    <div className={`flex items-center gap-3 ${buildProgress >= 90 ? "text-green-400" : "text-gray-500"}`}>
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${buildProgress >= 90 ? "border-green-500 bg-green-500/20" : "border-gray-600"}`}>
                        {buildProgress >= 90 ? "✓" : "5"}
                      </div>
                      <span className="font-semibold">Deploying application</span>
                    </div>
                  </div>

                  {buildProgress === 100 && (
                    <div className="mt-8 p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
                      <div className="text-green-400 font-bold mb-2">✓ Build Complete!</div>
                      <div className="text-sm text-gray-300">
                        Your application is ready. View it at:{" "}
                        <a href="#" className="text-green-400 underline">
                          https://{projectName.toLowerCase().replace(/\s+/g, "-")}.infinityxai.app
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-8 bg-white/5 border border-white/10 rounded-lg">
                  <h2 className="text-2xl font-bold text-white mb-6">Ready to Build</h2>
                  <p className="text-gray-300 mb-6">
                    Enter your project details and click "Build Automatically" to start the autonomous build process.
                  </p>
                  
                  {/* Example Projects */}
                  <div className="space-y-3">
                    <div className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
                      Example Projects
                    </div>
                    <button className="w-full text-left p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-green-500/30 transition-all">
                      <div className="font-semibold text-white">AI-Powered CRM</div>
                      <div className="text-sm text-gray-400">Customer relationship management with AI insights</div>
                    </button>
                    <button className="w-full text-left p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-green-500/30 transition-all">
                      <div className="font-semibold text-white">E-commerce Platform</div>
                      <div className="text-sm text-gray-400">Full-featured online store with payment processing</div>
                    </button>
                    <button className="w-full text-left p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-green-500/30 transition-all">
                      <div className="font-semibold text-white">Analytics Dashboard</div>
                      <div className="text-sm text-gray-400">Real-time data visualization and reporting</div>
                    </button>
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              <div className="p-6 bg-white/5 border border-white/10 rounded-lg">
                <h3 className="text-lg font-bold text-white mb-4">Built With</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded text-center">
                    <div className="text-2xl mb-1">⚛️</div>
                    <div className="text-sm font-semibold text-blue-400">React 19</div>
                  </div>
                  <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded text-center">
                    <div className="text-2xl mb-1">🎨</div>
                    <div className="text-sm font-semibold text-cyan-400">Tailwind</div>
                  </div>
                  <div className="p-3 bg-green-500/10 border border-green-500/20 rounded text-center">
                    <div className="text-2xl mb-1">🚀</div>
                    <div className="text-sm font-semibold text-green-400">Node.js</div>
                  </div>
                  <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded text-center">
                    <div className="text-2xl mb-1">🗄️</div>
                    <div className="text-sm font-semibold text-yellow-400">Database</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid gap-6 md:grid-cols-4">
          <div className="p-6 bg-white/5 border border-white/10 rounded-lg text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">10 min</div>
            <div className="text-gray-300">Average Build Time</div>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-lg text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">98%</div>
            <div className="text-gray-300">Success Rate</div>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-lg text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">500+</div>
            <div className="text-gray-300">Apps Built</div>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-lg text-center">
            <div className="text-3xl font-bold text-yellow-400 mb-2">24/7</div>
            <div className="text-gray-300">Always Available</div>
          </div>
        </div>
      </div>
    </div>
  );
}
