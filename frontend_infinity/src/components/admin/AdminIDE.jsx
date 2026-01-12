
import React, { useState } from 'react';
import { 
  FileCode, Search, GitBranch, Box, Bot, Shield, 
  Terminal, Globe, Puzzle, MoreVertical, 
  X, Layout, Cloud, RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAdmin } from '@/lib/AdminProvider';
import { AgentWorkstation } from './ide/AgentWorkstation';
import AdminGitHub from './AdminGitHub';
import AdminCloudConsole from './cloud/AdminCloudConsole';

// Re-using DockerPanel logic inside here to ensure it works
const DockerPanel = () => {
  const { docker } = useAdmin();
  return (
    <div className="p-6 text-white h-full overflow-y-auto">
      <h2 className="text-xl font-light mb-6 flex items-center gap-2"><Box className="text-blue-400" /> Docker Management</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-bold text-white/40 uppercase mb-3">Active Containers</h3>
          <div className="space-y-2">
            {docker.containers.map(c => (
              <div key={c.id} className="glass-panel p-3 bg-black/40 backdrop-blur-xl rounded border border-white/10 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <div>
                    <div className="font-mono text-sm">{c.name}</div>
                    <div className="text-xs text-white/50">{c.image} • Port: {c.port}</div>
                  </div>
                </div>
                <button className="px-2 py-1 text-xs bg-red-500/10 text-red-400 border border-red-500/20 rounded">Stop</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ExtensionsPanel = () => (
  <div className="p-4 text-white">
    <div className="glass-panel bg-black/40 border border-white/10 p-2 rounded flex items-center gap-2 mb-4">
      <Search size={14} className="text-white/40" />
      <input placeholder="Search" className="bg-transparent border-none outline-none text-xs w-full text-white" />
    </div>
    <div className="space-y-4">
      {[
        { name: 'Vision Cortex AI', desc: 'AI Pair Programmer', installed: true },
        { name: 'Docker', desc: 'Container management', installed: true }
      ].map((ext, i) => (
        <div key={i} className="flex gap-3 glass-panel p-2 rounded border border-white/10 bg-black/40">
          <div className="w-8 h-8 bg-blue-500/20 rounded flex items-center justify-center text-blue-400 font-bold border border-blue-500/20">
            {ext.name[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold truncate">{ext.name}</div>
            <div className="text-xs text-white/50 truncate">{ext.desc}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SystemTerminal = () => {
  const [history, setHistory] = useState(['> System initialized.', '> Connected to secure node.', '> Ready for input...']);
  const [input, setInput] = useState('');
  
  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim();
      setHistory([...history, `➜ ${cmd}`]);
      let response = `Command executed: ${cmd}`;
      if (cmd === 'clear') { setHistory([]); setInput(''); return; }
      setTimeout(() => setHistory(prev => [...prev, response]), 100);
      setInput('');
    }
  };

  return (
    <div className="h-full flex flex-col bg-black/40 backdrop-blur-xl font-mono text-xs p-2">
      <div className="flex-1 overflow-y-auto space-y-1 mb-2">
        {history.map((line, i) => <div key={i} className="text-white/60 whitespace-pre-wrap">{line}</div>)}
      </div>
      <div className="flex items-center gap-2 text-white border-t border-white/10 pt-2">
        <span className="text-blue-400">admin@infinity</span>$
        <input 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleCommand}
          className="flex-1 bg-transparent border-none outline-none"
        />
      </div>
    </div>
  );
};

const AdminIDE = () => {
  const [activeSidebar, setActiveSidebar] = useState('explorer');
  const [activeTab, setActiveTab] = useState('welcome');
  const { vault } = useAdmin();

  const renderMainContent = () => {
    switch(activeTab) {
      case 'agents': return <AgentWorkstation />;
      case 'github': return <div className="p-4 h-full overflow-auto"><AdminGitHub /></div>;
      case 'cloud': return <div className="p-4 h-full overflow-auto"><AdminCloudConsole /></div>;
      case 'docker': return <DockerPanel />;
      case 'welcome': return (
        <div className="flex flex-col items-center justify-center h-full text-white/40 gap-4 p-6 text-center">
          <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500 mb-4 border border-blue-500/20">
            <Bot size={40} />
          </div>
          <h1 className="text-2xl font-light text-white">Vision Cortex IDE</h1>
          <p className="max-w-md">Select a tool from the activity bar to begin.</p>
        </div>
      );
      default: return <div className="p-10 text-white/40">Editor empty</div>;
    }
  };

  return (
    <div className="flex h-[calc(100vh-140px)] bg-transparent rounded-xl overflow-hidden border border-white/10 shadow-2xl flex-col md:flex-row">
      {/* Activity Bar - Horizontal on Mobile, Vertical on Desktop */}
      <div className="w-full h-12 md:w-12 md:h-full bg-black/60 backdrop-blur-xl border-b md:border-b-0 md:border-r border-white/10 flex md:flex-col items-center py-0 md:py-4 gap-4 md:gap-6 z-10 overflow-x-auto md:overflow-visible px-4 md:px-0">
        {[
          { id: 'explorer', icon: FileCode },
          { id: 'search', icon: Search },
          { id: 'github', icon: GitBranch, action: () => setActiveTab('github') },
          { id: 'docker', icon: Box, action: () => setActiveTab('docker') },
          { id: 'cloud', icon: Cloud, action: () => setActiveTab('cloud') },
          { id: 'agents', icon: Bot, action: () => setActiveTab('agents') },
          { id: 'vault', icon: Shield },
          { id: 'extensions', icon: Puzzle },
        ].map(item => (
          <button
            key={item.id}
            onClick={() => { 
              setActiveSidebar(item.id); 
              if(item.action) item.action();
            }}
            className={cn(
              "p-2 rounded-lg transition-all relative group shrink-0",
              activeSidebar === item.id ? "text-white" : "text-white/40 hover:text-white"
            )}
          >
            <item.icon size={20} />
            {activeSidebar === item.id && <div className="absolute left-0 bottom-0 w-full h-0.5 md:w-0.5 md:h-full md:left-0 md:top-2 md:bottom-2 bg-white rounded" />}
          </button>
        ))}
      </div>

      {/* Sidebar Panel - Hidden on small mobile to save space */}
      <div className="hidden md:flex w-64 bg-black/40 backdrop-blur-xl border-r border-white/10 flex-col">
        <div className="p-3 text-xs font-bold uppercase text-white/40 flex justify-between items-center border-b border-white/5">
          <span>{activeSidebar.toUpperCase()}</span>
          <MoreVertical size={14} className="cursor-pointer hover:text-white" />
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {activeSidebar === 'explorer' && (
            <div className="p-4 text-sm text-white/40">
              <div className="mb-2 font-bold text-white/60">OPEN EDITORS</div>
              <div className="pl-2 border-l border-white/10 mb-4">
                <div className="py-1 text-blue-400 cursor-pointer">AdminProvider.jsx</div>
              </div>
            </div>
          )}
          
          {activeSidebar === 'vault' && (
             <div className="p-4">
                <div className="text-xs font-bold text-white/50 mb-2">ACTIVE KEYS</div>
                {vault.keys.map(k => (
                   <div key={k.id} className="glass-panel p-2 mb-2 bg-black/40 rounded border border-white/10">
                      <div className="text-white text-xs font-bold">{k.service}</div>
                      <div className="text-[10px] text-green-400 mt-1">{k.status}</div>
                   </div>
                ))}
             </div>
          )}

          {activeSidebar === 'extensions' && <ExtensionsPanel />}
        </div>
        
        {/* Sync Status Footer */}
        <div className="h-6 bg-[#007acc] flex items-center px-2 text-[10px] text-white gap-3 justify-between border-t border-white/10">
           <div className="flex items-center gap-3">
              <span className="flex items-center gap-1"><GitBranch size={10} /> main</span>
           </div>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-black/20 backdrop-blur-sm">
        {/* Tabs */}
        <div className="flex bg-black/40 backdrop-blur-xl overflow-x-auto border-b border-white/10">
          {[
             { id: 'welcome', label: 'Welcome', icon: Layout },
             { id: 'agents', label: 'Workstation', icon: Bot },
             { id: 'docker', label: 'Docker', icon: Box },
          ].map(tab => (
             <div 
               key={tab.id}
               onClick={() => setActiveTab(tab.id)}
               className={cn(
                  "flex items-center gap-2 px-4 py-2 text-xs cursor-pointer border-r border-white/5 select-none min-w-[100px]",
                  activeTab === tab.id ? "bg-black/20 text-white border-b-2 border-b-blue-500" : "text-white/50 hover:bg-white/5"
               )}
             >
                <tab.icon size={12} className={activeTab === tab.id ? "text-blue-400" : "text-white/50"} />
                <span className="truncate">{tab.label}</span>
                <X size={12} className="ml-auto text-white/40 hover:text-white" />
             </div>
          ))}
        </div>

        {/* Editor Content */}
        <div className="flex-1 overflow-hidden relative">
           {renderMainContent()}
        </div>

        {/* Integrated Terminal */}
        <div className="h-48 border-t border-white/10 hidden md:block">
           <div className="flex bg-black/40 backdrop-blur-xl px-4 py-1 text-xs gap-4 border-b border-white/10">
              <span className="uppercase font-bold text-white border-b border-white pb-1">Terminal</span>
           </div>
           <SystemTerminal />
        </div>
      </div>
    </div>
  );
};

export default AdminIDE;
