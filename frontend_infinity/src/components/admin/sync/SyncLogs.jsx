
import React from 'react';
import { Terminal } from 'lucide-react';
import { useAdmin } from '@/lib/AdminProvider';

const SyncLogs = () => {
  const { syncLogs } = useAdmin();

  return (
    <div className="h-full flex flex-col bg-[#0A0A0A] rounded-xl border border-white/10 overflow-hidden font-mono">
       <div className="p-4 border-b border-white/5 bg-[#252526] flex items-center gap-2 text-white font-bold">
          <Terminal size={16} /> Audit Trail
       </div>
       <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {syncLogs.map(log => (
             <div key={log.id} className="flex gap-4 text-xs">
                <span className="text-gray-500 w-32 shrink-0">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                <span className={`flex-1 break-all ${
                   log.type === 'error' ? 'text-red-400' :
                   log.type === 'success' ? 'text-green-400' :
                   'text-white/80'
                }`}>
                   {log.type === 'error' && <span className="font-bold mr-2">[ERROR]</span>}
                   {log.type === 'success' && <span className="font-bold mr-2">[OK]</span>}
                   {log.message}
                </span>
             </div>
          ))}
          {syncLogs.length === 0 && <div className="text-gray-600 text-center py-10">No logs available</div>}
       </div>
    </div>
  );
};

export default SyncLogs;
