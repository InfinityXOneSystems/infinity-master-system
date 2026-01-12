
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { 
  Hammer, Code, Database, Server, Play, 
  Settings, Download, Share2, Layers, Cpu,
  Terminal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import WorkflowNeuralGrid from '@/components/WorkflowNeuralGrid';
import ChatWidget from '@/components/ChatWidget';

const QuantumXPage = () => {
  const [prompt, setPrompt] = useState('');
  const [isBuilding, setIsBuilding] = useState(false);

  const handleBuild = () => {
    if (!prompt.trim()) return;
    setIsBuilding(true);
    // Logic now handled by ChatWidget simulation mostly, but button remains for explicit action
  };

  return (
    <>
      <Helmet>
        <title>Quantum X Builder | Infinity X</title>
      </Helmet>

      <div className="min-h-screen pt-20 pb-10 px-4 md:px-8">
        <div className="max-w-[1800px] mx-auto h-[calc(100vh-8rem)] flex flex-col">
           
           {/* Header */}
           <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 shrink-0 gap-4">
              <div>
                 <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
                    <Hammer className="text-[#00CCFF]" /> Quantum X <span className="text-[#00CCFF] text-xs px-2 py-1 rounded border border-[#00CCFF]/30 bg-[#00CCFF]/10">BETA</span>
                 </h1>
                 <p className="text-white/50">Generative Architecture Engine v2.1</p>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                 <Button variant="outline" className="border-[#C0C0C0] text-white/70 flex-1 md:flex-none">
                    <Settings size={16} className="mr-2" /> Config
                 </Button>
                 <Button variant="outline" className="border-[#C0C0C0] text-white/70 flex-1 md:flex-none">
                    <Download size={16} className="mr-2" /> Export
                 </Button>
              </div>
           </div>

           {/* Main Workspace */}
           <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0 h-full">
              
              {/* Left Col: Input & Controls (25%) */}
              <div className="glass-panel p-6 rounded-2xl border border-[#C0C0C0] flex flex-col gap-6 lg:col-span-1 overflow-y-auto">
                 <div>
                    <label className="text-sm font-bold text-white mb-2 block uppercase tracking-wider">Project Definition</label>
                    <textarea 
                       value={prompt}
                       onChange={(e) => setPrompt(e.target.value)}
                       placeholder="Describe your application (e.g., 'A decentralized marketplace for digital assets with user auth and payment processing')..."
                       className="w-full h-40 bg-black/40 border border-white/10 rounded-xl p-4 text-sm text-white resize-none focus:border-[#00CCFF] outline-none transition-colors"
                    />
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10 cursor-pointer hover:border-[#00CCFF] transition-all group">
                       <Database size={20} className="text-[#00CCFF] mb-2 group-hover:scale-110 transition-transform" />
                       <div className="text-xs font-bold text-white">PostgreSQL</div>
                       <div className="text-[10px] text-white/40">Database</div>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10 cursor-pointer hover:border-[#00CCFF] transition-all group">
                       <Server size={20} className="text-[#00CCFF] mb-2 group-hover:scale-110 transition-transform" />
                       <div className="text-xs font-bold text-white">Node/Express</div>
                       <div className="text-[10px] text-white/40">Backend</div>
                    </div>
                 </div>

                 <Button 
                    onClick={handleBuild}
                    disabled={isBuilding || !prompt.trim()}
                    className="mt-auto w-full h-12 bg-[#00CCFF] text-black hover:bg-[#33ddff] font-bold text-md transition-all shadow-[0_0_20px_rgba(0,204,255,0.3)]"
                 >
                    {isBuilding ? 'Constructing...' : 'Generate Architecture'} <Play size={16} className="ml-2" />
                 </Button>
              </div>

              {/* Middle Col: Visualization (50%) */}
              <div className="glass-panel rounded-2xl border border-[#C0C0C0] relative overflow-hidden bg-black/40 flex flex-col min-h-[300px] lg:col-span-2">
                 <div className="absolute top-4 left-4 z-10 flex gap-2">
                    <div className="bg-black/60 backdrop-blur px-3 py-1 rounded-full border border-white/10 text-[10px] text-white/60">
                       Live Canvas
                    </div>
                 </div>
                 <div className="flex-1 relative">
                    <WorkflowNeuralGrid />
                 </div>
              </div>

              {/* Right Col: Full Chat UI (25%) */}
              <div className="lg:col-span-1 h-full min-h-[400px] lg:min-h-0">
                 <ChatWidget 
                   mode="embedded" 
                   title="Quantum Copilot" 
                   subtitle="Builder Mode"
                   initialMessages={[
                     { id: '1', role: 'system', content: 'Quantum Builder v2.1 online. Describe your architectural requirements or use the form to the left.' },
                     { id: '2', role: 'assistant', content: 'I am ready to scaffold your full-stack application. Waiting for input...' }
                   ]}
                 />
              </div>

           </div>
        </div>
      </div>
    </>
  );
};

export default QuantumXPage;
