
import React from 'react';
import { 
  RefreshCw, CheckCircle, AlertTriangle, 
  Clock, Activity, Zap, Database
} from 'lucide-react';
import { useAdmin } from '@/lib/AdminProvider';
import { Button } from '@/components/ui/button';

const SyncDashboard = () => {
  const { config, syncSystem, triggerUnifiedSync } = useAdmin();

  // Helper to count services by status
  const services = Object.values(config.sync);
  const syncedCount = services.filter(s => s.status === 'synced').length;
  const activeCount = services.filter(s => s.enabled).length;

  return (
    <div className="space-y-6">
       {/* High-level Stats */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-6 bg-[#252526] rounded-xl border border-white/5">
             <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-lg bg-green-500/20 text-green-400">
                   <Activity size={24} />
                </div>
                <div className={`text-xs font-bold px-2 py-1 rounded uppercase ${syncSystem.status === 'syncing' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/10 text-green-400'}`}>
                   {syncSystem.status}
                </div>
             </div>
             <div className="text-3xl font-bold text-white mb-1">{syncedCount} / {activeCount}</div>
             <div className="text-sm text-gray-400">Services Synced</div>
          </div>
          
          <div className="p-6 bg-[#252526] rounded-xl border border-white/5">
             <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-lg bg-blue-500/20 text-blue-400">
                   <Clock size={24} />
                </div>
             </div>
             <div className="text-sm font-mono text-white mb-1 overflow-hidden text-ellipsis whitespace-nowrap">
                {syncSystem.lastFullSync ? new Date(syncSystem.lastFullSync).toLocaleTimeString() : 'Never'}
             </div>
             <div className="text-sm text-gray-400">Last Full Sync</div>
          </div>

          <div className="p-6 bg-[#252526] rounded-xl border border-white/5">
             <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-lg bg-purple-500/20 text-purple-400">
                   <Zap size={24} />
                </div>
                <div className="text-xs font-bold px-2 py-1 rounded bg-purple-500/10 text-purple-400">Auto</div>
             </div>
             <div className="text-3xl font-bold text-white mb-1">{syncSystem.interval / 1000}s</div>
             <div className="text-sm text-gray-400">Refresh Interval</div>
          </div>

          <div className="p-6 bg-[#252526] rounded-xl border border-white/5 flex flex-col justify-center items-center">
             <Button 
                onClick={() => triggerUnifiedSync('dashboard_button')}
                disabled={syncSystem.status === 'syncing'}
                className="w-full h-full bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold gap-2 text-lg"
             >
                <RefreshCw size={24} className={syncSystem.status === 'syncing' ? 'animate-spin' : ''} />
                {syncSystem.status === 'syncing' ? 'Syncing...' : 'Sync All'}
             </Button>
          </div>
       </div>

       {/* Detailed Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(config.sync).map(([key, service]) => (
             <div key={key} className="p-4 bg-[#252526] rounded-xl border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="p-2 bg-white/5 rounded-lg text-white">
                      <Database size={20} />
                   </div>
                   <div>
                      <div className="font-bold text-white capitalize">{key.replace('-', ' ')}</div>
                      <div className="text-xs text-gray-500 font-mono">
                         {service.lastSync ? new Date(service.lastSync).toLocaleTimeString() : 'Pending'}
                      </div>
                   </div>
                </div>
                <div className={`p-2 rounded-full ${service.status === 'synced' ? 'text-green-400 bg-green-500/10' : 'text-gray-400 bg-white/5'}`}>
                   {service.status === 'synced' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

export default SyncDashboard;
