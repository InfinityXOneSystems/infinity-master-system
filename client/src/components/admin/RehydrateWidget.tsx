/**
 * INFINITY X ONE SYSTEMS - Rehydrate Widget
 * Shows project summary, last step, future obligations, auto reminders
 * Pixel-perfect Manus dark mode design
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  RefreshCw, Clock, Target, Lightbulb, Bell, 
  ChevronRight, Calendar, CheckCircle2, AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ProjectSummary {
  name: string;
  phase: string;
  progress: number;
  lastStep: string;
  lastStepTime: string;
  nextStep: string;
}

interface Obligation {
  id: string;
  title: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  type: 'deadline' | 'meeting' | 'task' | 'idea';
  reminder?: boolean;
}

interface RehydrateWidgetProps {
  project?: ProjectSummary;
  obligations?: Obligation[];
  onRefresh?: () => void;
}

export default function RehydrateWidget({
  project,
  obligations = [],
  onRefresh,
}: RehydrateWidgetProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Default project data
  const defaultProject: ProjectSummary = project || {
    name: 'Infinity X AI Platform',
    phase: 'Phase 4: /admin Dashboard Build',
    progress: 65,
    lastStep: 'Created AdminSidebar with TODO, Calendar, Keep integration',
    lastStepTime: new Date().toISOString(),
    nextStep: 'Implement Google Workspace smart folder organization',
  };

  // Default obligations
  const defaultObligations: Obligation[] = obligations.length ? obligations : [
    { id: '1', title: 'Deploy Vision Cortex v2', dueDate: 'Today 5:00 PM', priority: 'high', type: 'deadline', reminder: true },
    { id: '2', title: 'Executive Strategy Meeting', dueDate: 'Tomorrow 9:00 AM', priority: 'high', type: 'meeting', reminder: true },
    { id: '3', title: 'Review agent performance metrics', dueDate: 'This Week', priority: 'medium', type: 'task' },
    { id: '4', title: 'Implement voice AI integration', dueDate: 'Next Sprint', priority: 'low', type: 'idea' },
    { id: '5', title: 'Neo calendar sync optimization', dueDate: 'Backlog', priority: 'low', type: 'idea' },
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    if (onRefresh) {
      await onRefresh();
    }
    // Simulate refresh delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastRefresh(new Date());
    setIsRefreshing(false);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400 border-red-500/50';
      case 'medium': return 'text-yellow-400 border-yellow-500/50';
      case 'low': return 'text-green-400 border-green-500/50';
      default: return 'text-gray-400 border-gray-500/50';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'deadline': return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'meeting': return <Calendar className="w-4 h-4 text-blue-400" />;
      case 'task': return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      case 'idea': return <Lightbulb className="w-4 h-4 text-yellow-400" />;
      default: return <Target className="w-4 h-4 text-gray-400" />;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <Card className="glass-panel border-white/15 bg-[rgba(5,10,35,0.8)]">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-white font-orbitron text-lg flex items-center gap-2">
            <RefreshCw className={`w-5 h-5 text-[#39FF14] ${isRefreshing ? 'animate-spin' : ''}`} />
            Rehydrate
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40">
              Last: {formatTime(lastRefresh)}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="text-white/60 hover:text-[#39FF14] hover:bg-white/5"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Current Project Summary */}
        <div className="p-4 rounded-lg bg-white/5 border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-medium">{defaultProject.name}</h3>
            <Badge variant="outline" className="border-[#0066FF]/50 text-[#0066FF]">
              {defaultProject.progress}%
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Target className="w-4 h-4 text-[#0066FF]" />
              <span className="text-white/60">Phase:</span>
              <span className="text-white/90">{defaultProject.phase}</span>
            </div>
            
            <div className="flex items-start gap-2 text-sm">
              <Clock className="w-4 h-4 text-[#39FF14] mt-0.5" />
              <div>
                <span className="text-white/60">Last Step:</span>
                <p className="text-white/90">{defaultProject.lastStep}</p>
                <p className="text-xs text-white/40 mt-1">
                  {new Date(defaultProject.lastStepTime).toLocaleString()}
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-2 text-sm">
              <ChevronRight className="w-4 h-4 text-yellow-400 mt-0.5" />
              <div>
                <span className="text-white/60">Next Step:</span>
                <p className="text-white/90">{defaultProject.nextStep}</p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${defaultProject.progress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-[#0066FF] to-[#39FF14] rounded-full"
                style={{ boxShadow: '0 0 10px rgba(57, 255, 20, 0.5)' }}
              />
            </div>
          </div>
        </div>

        {/* Obligations & Ideas */}
        <div>
          <h4 className="text-white/80 text-sm font-medium mb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#39FF14]" />
            Obligations & Ideas
          </h4>
          
          <ScrollArea className="h-48">
            <div className="space-y-2 pr-2">
              {defaultObligations.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-colors cursor-pointer group"
                >
                  {getTypeIcon(item.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white/90 truncate group-hover:text-[#39FF14] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs text-white/40">{item.dueDate}</p>
                  </div>
                  <Badge variant="outline" className={`text-xs ${getPriorityColor(item.priority)}`}>
                    {item.priority}
                  </Badge>
                  {item.reminder && (
                    <Bell className="w-3 h-3 text-[#39FF14] animate-pulse" />
                  )}
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Agent & Neo Calendar Quick Links */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="border-[#0066FF]/50 text-[#0066FF] hover:bg-[#0066FF]/10 hover:border-[#0066FF] transition-all"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Agent Calendar
          </Button>
          <Button
            variant="outline"
            className="border-[#39FF14]/50 text-[#39FF14] hover:bg-[#39FF14]/10 hover:border-[#39FF14] transition-all"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Neo Calendar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
