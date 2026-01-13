import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code, Rocket, Download, Play, Zap } from 'lucide-react';

interface AppTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
}

export default function NoCodeBuilder() {
  const [selectedTemplate, setSelectedTemplate] = useState<AppTemplate | null>(null);
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [building, setBuilding] = useState(false);
  const [buildResult, setBuildResult] = useState<any>(null);

  const templates: AppTemplate[] = [
    {
      id: 'crm',
      name: 'CRM System',
      description: 'Customer Relationship Management with contacts, deals, and pipeline',
      category: 'Business',
      icon: '📊'
    },
    {
      id: 'dashboard',
      name: 'Analytics Dashboard',
      description: 'Real-time analytics dashboard with charts and metrics',
      category: 'Analytics',
      icon: '📈'
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce Store',
      description: 'Online store with products, cart, and checkout',
      category: 'E-Commerce',
      icon: '🛒'
    },
    {
      id: 'blog',
      name: 'Blog Platform',
      description: 'Content management system for blogging',
      category: 'Content',
      icon: '📝'
    },
    {
      id: 'portfolio',
      name: 'Portfolio Website',
      description: 'Personal portfolio with projects and resume',
      category: 'Personal',
      icon: '💼'
    },
    {
      id: 'forms',
      name: 'Form Builder',
      description: 'Dynamic forms with validation and submissions',
      category: 'Tools',
      icon: '📋'
    },
    {
      id: 'saas',
      name: 'SaaS Platform',
      description: 'Multi-tenant SaaS with auth, billing, and admin',
      category: 'SaaS',
      icon: '🚀'
    },
    {
      id: 'custom',
      name: 'Custom App',
      description: 'Start from scratch with AI assistance',
      category: 'Custom',
      icon: '✨'
    }
  ];

  const handleBuildApp = async () => {
    if (!selectedTemplate || !projectName) return;

    setBuilding(true);
    setBuildResult(null);

    try {
      const response = await fetch('/api/nocode/build', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateId: selectedTemplate.id,
          projectName,
          description: projectDescription
        })
      });

      const result = await response.json();
      setBuildResult(result);
    } catch (error) {
      console.error('Build failed:', error);
      setBuildResult({ success: false, error: String(error) });
    } finally {
      setBuilding(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020410] via-[#0a1628] to-[#020410] text-white">
      {/* Header */}
      <div className="border-b border-[#0066FF]/20 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-[#39FF14]" />
            <div>
              <h1 className="text-2xl font-bold text-[#39FF14]">NO-CODE APP BUILDER</h1>
              <p className="text-sm text-gray-400">Build production-ready apps in minutes</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Step 1: Choose Template */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span className="text-[#0066FF]">01</span>
            <span>Choose Your Template</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((template) => (
              <motion.div
                key={template.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedTemplate(template)}
                className={`p-6 rounded-xl cursor-pointer transition-all ${
                  selectedTemplate?.id === template.id
                    ? 'bg-[#0066FF]/20 border-2 border-[#0066FF]'
                    : 'bg-white/5 border border-white/10 hover:border-[#39FF14]/50'
                }`}
              >
                <div className="text-5xl mb-4">{template.icon}</div>
                <h3 className="text-xl font-bold mb-2">{template.name}</h3>
                <p className="text-sm text-gray-400 mb-3">{template.description}</p>
                <span className="inline-block px-3 py-1 rounded-full text-xs bg-[#39FF14]/10 text-[#39FF14]">
                  {template.category}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Step 2: Configure Project */}
        {selectedTemplate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="text-[#0066FF]">02</span>
              <span>Configure Your Project</span>
            </h2>

            <div className="bg-white/5 border border-white/10 rounded-xl p-8 max-w-2xl">
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Project Name</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="My Awesome App"
                  className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg focus:outline-none focus:border-[#0066FF] transition-colors"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Description (Optional)</label>
                <textarea
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Describe what your app does..."
                  rows={4}
                  className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg focus:outline-none focus:border-[#0066FF] transition-colors resize-none"
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={handleBuildApp}
                  disabled={!projectName || building}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-[#0066FF] to-[#39FF14] text-white font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {building ? (
                    <>
                      <Zap className="w-5 h-5 animate-pulse" />
                      Building...
                    </>
                  ) : (
                    <>
                      <Rocket className="w-5 h-5" />
                      Build App
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Build Result */}
        {buildResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="text-[#0066FF]">03</span>
              <span>Your App is Ready!</span>
            </h2>

            {buildResult.success ? (
              <div className="bg-white/5 border border-[#39FF14]/30 rounded-xl p-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="p-4 bg-[#39FF14]/10 rounded-lg">
                    <Sparkles className="w-8 h-8 text-[#39FF14]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">Build Successful!</h3>
                    <p className="text-gray-400 mb-4">
                      Your app has been generated with {buildResult.files?.length || 0} files.
                    </p>
                    <p className="text-sm text-gray-500">
                      Project ID: <code className="text-[#39FF14]">{buildResult.projectId}</code>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <button className="px-6 py-3 bg-[#0066FF]/20 border border-[#0066FF] rounded-lg hover:bg-[#0066FF]/30 transition-colors flex items-center justify-center gap-2">
                    <Code className="w-5 h-5" />
                    View Code
                  </button>
                  <button className="px-6 py-3 bg-[#39FF14]/20 border border-[#39FF14] rounded-lg hover:bg-[#39FF14]/30 transition-colors flex items-center justify-center gap-2">
                    <Play className="w-5 h-5" />
                    Preview
                  </button>
                  <button className="px-6 py-3 bg-white/5 border border-white/20 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" />
                    Download
                  </button>
                </div>

                {buildResult.deploymentUrl && (
                  <div className="p-4 bg-black/30 rounded-lg">
                    <p className="text-sm text-gray-400 mb-2">Deployment URL:</p>
                    <a
                      href={buildResult.deploymentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0066FF] hover:text-[#39FF14] transition-colors font-mono text-sm"
                    >
                      {buildResult.deploymentUrl}
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-8">
                <h3 className="text-xl font-bold text-red-500 mb-2">Build Failed</h3>
                <p className="text-gray-400">{buildResult.error || 'Unknown error occurred'}</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <div className="w-12 h-12 bg-[#0066FF]/20 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-[#0066FF]" />
            </div>
            <h3 className="text-xl font-bold mb-2">AI-Powered</h3>
            <p className="text-gray-400 text-sm">
              Vertex AI generates production-ready code with best practices
            </p>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <div className="w-12 h-12 bg-[#39FF14]/20 rounded-lg flex items-center justify-center mb-4">
              <Code className="w-6 h-6 text-[#39FF14]" />
            </div>
            <h3 className="text-xl font-bold mb-2">Full Stack</h3>
            <p className="text-gray-400 text-sm">
              Complete apps with frontend, backend, database, and APIs
            </p>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <div className="w-12 h-12 bg-[#0066FF]/20 rounded-lg flex items-center justify-center mb-4">
              <Rocket className="w-6 h-6 text-[#0066FF]" />
            </div>
            <h3 className="text-xl font-bold mb-2">One-Click Deploy</h3>
            <p className="text-gray-400 text-sm">
              Deploy to Google Cloud Run with a single click
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
