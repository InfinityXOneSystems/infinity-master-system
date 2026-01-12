/**
 * INFINITY X ONE SYSTEMS - Admin Sidebar
 * Left menu with TODO, Calendar, Keep, Workspace, Agents
 * Pixel-perfect Manus dark mode design
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckSquare, Calendar, StickyNote, FolderOpen, Bot,
  ChevronDown, ChevronRight, ExternalLink, Plus,
  FileText, Sheet, Presentation, HardDrive
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

// Google Workspace Icons
const GoogleCalendarIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#4285F4" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z"/>
    <path fill="#fff" d="M19 20H5V9h14v11z"/>
    <path fill="#EA4335" d="M12 13h5v5h-5z"/>
  </svg>
);

const GoogleKeepIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#FBBC05" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
    <path fill="#fff" d="M12 6c-1.1 0-2 .9-2 2v4l3 3 1.5-1.5-2.5-2.5V8c0-1.1-.9-2-2-2z"/>
  </svg>
);

const GoogleDriveIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#4285F4" d="M12 10L6.5 2H17.5L12 10Z"/>
    <path fill="#FBBC05" d="M6.5 2L1 12L6.5 22H12L6.5 12L12 2H6.5Z"/>
    <path fill="#34A853" d="M17.5 2L12 12L17.5 22H23L17.5 12L12 2H17.5Z"/>
  </svg>
);

const GoogleDocsIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#4285F4" d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6z"/>
    <path fill="#fff" d="M14 8V2l6 6h-6z"/>
    <path fill="#fff" d="M8 12h8v1H8zm0 2h8v1H8zm0 2h5v1H8z"/>
  </svg>
);

const GoogleSheetsIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#34A853" d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6z"/>
    <path fill="#fff" d="M14 8V2l6 6h-6z"/>
    <path fill="#fff" d="M8 12h3v2H8zm4 0h4v2h-4zm-4 3h3v2H8zm4 0h4v2h-4z"/>
  </svg>
);

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  dueDate?: string;
}

interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  type: 'meeting' | 'deadline' | 'reminder';
}

interface KeepNote {
  id: string;
  title: string;
  preview: string;
  color: string;
}

interface Agent {
  id: string;
  name: string;
  workflow: string;
  status: 'online' | 'busy' | 'offline';
  icon: string;
}

interface AdminSidebarProps {
  todos?: TodoItem[];
  events?: CalendarEvent[];
  notes?: KeepNote[];
  agents?: Agent[];
  onTodoToggle?: (id: string) => void;
  onAgentSelect?: (agent: Agent) => void;
}

export default function AdminSidebar({
  todos = [],
  events = [],
  notes = [],
  agents = [],
  onTodoToggle,
  onAgentSelect,
}: AdminSidebarProps) {
  const [expandedSections, setExpandedSections] = useState({
    todo: true,
    calendar: true,
    keep: true,
    workspace: false,
    agents: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Default data for demo
  const defaultTodos: TodoItem[] = todos.length ? todos : [
    { id: '1', text: 'Review Vision Cortex deployment', completed: false, priority: 'high', dueDate: 'Today' },
    { id: '2', text: 'Update agent configurations', completed: false, priority: 'medium', dueDate: 'Tomorrow' },
    { id: '3', text: 'Sync with Google Workspace', completed: true, priority: 'low' },
  ];

  const defaultEvents: CalendarEvent[] = events.length ? events : [
    { id: '1', title: 'Executive Standup', time: '9:00 AM', type: 'meeting' },
    { id: '2', title: 'Sprint Review', time: '2:00 PM', type: 'meeting' },
    { id: '3', title: 'Deploy v4.3', time: '5:00 PM', type: 'deadline' },
  ];

  const defaultNotes: KeepNote[] = notes.length ? notes : [
    { id: '1', title: 'Agent Ideas', preview: 'New workflow for lead scoring...', color: '#39FF14' },
    { id: '2', title: 'Architecture Notes', preview: 'Vision Cortex integration...', color: '#0066FF' },
  ];

  const defaultAgents: Agent[] = agents.length ? agents : [
    { id: '1', name: 'Executive Orchestrator', workflow: 'Strategy', status: 'online', icon: '🧠' },
    { id: '2', name: 'Code Generator', workflow: 'Development', status: 'online', icon: '💻' },
    { id: '3', name: 'Workflow Automator', workflow: 'Operations', status: 'busy', icon: '⚡' },
    { id: '4', name: 'Memory Manager', workflow: 'Data', status: 'online', icon: '📊' },
    { id: '5', name: 'Quality Validator', workflow: 'QA', status: 'online', icon: '✅' },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-[#39FF14]';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const SectionHeader = ({ 
    title, 
    icon: Icon, 
    section, 
    count 
  }: { 
    title: string; 
    icon: any; 
    section: keyof typeof expandedSections;
    count?: number;
  }) => (
    <button
      onClick={() => toggleSection(section)}
      className="w-full flex items-center justify-between p-3 hover:bg-white/5 rounded-lg transition-colors group"
    >
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5 text-[#0066FF] group-hover:text-[#39FF14] transition-colors" />
        <span className="text-white/90 font-medium text-sm">{title}</span>
        {count !== undefined && (
          <Badge variant="outline" className="bg-white/5 border-white/10 text-white/60 text-xs">
            {count}
          </Badge>
        )}
      </div>
      {expandedSections[section] ? (
        <ChevronDown className="w-4 h-4 text-white/40" />
      ) : (
        <ChevronRight className="w-4 h-4 text-white/40" />
      )}
    </button>
  );

  return (
    <div className="w-72 h-full bg-[#020410] border-r border-white/10 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0066FF] to-[#39FF14] flex items-center justify-center">
            <span className="text-white font-bold text-lg">∞</span>
          </div>
          <div>
            <h2 className="text-white font-orbitron font-bold text-sm">INFINITY X AI</h2>
            <p className="text-white/40 text-xs">Admin Dashboard</p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 px-2 py-3">
        {/* TODO Section */}
        <div className="mb-2">
          <SectionHeader title="TODO" icon={CheckSquare} section="todo" count={defaultTodos.filter(t => !t.completed).length} />
          <AnimatePresence>
            {expandedSections.todo && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pl-4 pr-2 space-y-1">
                  {defaultTodos.map(todo => (
                    <div
                      key={todo.id}
                      onClick={() => onTodoToggle?.(todo.id)}
                      className={`flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors ${
                        todo.completed ? 'opacity-50' : ''
                      }`}
                    >
                      <div className={`w-4 h-4 rounded border ${
                        todo.completed 
                          ? 'bg-[#39FF14] border-[#39FF14]' 
                          : 'border-white/30'
                      } flex items-center justify-center`}>
                        {todo.completed && <span className="text-black text-xs">✓</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm truncate ${todo.completed ? 'line-through text-white/40' : 'text-white/80'}`}>
                          {todo.text}
                        </p>
                        {todo.dueDate && (
                          <p className="text-xs text-white/40">{todo.dueDate}</p>
                        )}
                      </div>
                      <div className={`w-2 h-2 rounded-full ${getPriorityColor(todo.priority)}`} />
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" className="w-full justify-start text-white/40 hover:text-[#39FF14] hover:bg-white/5">
                    <Plus className="w-4 h-4 mr-2" />
                    Add task
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Calendar Section */}
        <div className="mb-2">
          <SectionHeader title="Calendar" icon={Calendar} section="calendar" count={defaultEvents.length} />
          <AnimatePresence>
            {expandedSections.calendar && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pl-4 pr-2 space-y-1">
                  {defaultEvents.map(event => (
                    <div key={event.id} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
                      <GoogleCalendarIcon />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white/80 truncate">{event.title}</p>
                        <p className="text-xs text-white/40">{event.time}</p>
                      </div>
                      <Badge variant="outline" className={`text-xs ${
                        event.type === 'deadline' ? 'border-red-500/50 text-red-400' : 'border-blue-500/50 text-blue-400'
                      }`}>
                        {event.type}
                      </Badge>
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" className="w-full justify-start text-white/40 hover:text-[#39FF14] hover:bg-white/5">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open Calendar
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Keep Section */}
        <div className="mb-2">
          <SectionHeader title="Keep" icon={StickyNote} section="keep" count={defaultNotes.length} />
          <AnimatePresence>
            {expandedSections.keep && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pl-4 pr-2 space-y-1">
                  {defaultNotes.map(note => (
                    <div 
                      key={note.id} 
                      className="p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors"
                      style={{ borderLeft: `3px solid ${note.color}` }}
                    >
                      <p className="text-sm text-white/80 font-medium">{note.title}</p>
                      <p className="text-xs text-white/40 truncate">{note.preview}</p>
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" className="w-full justify-start text-white/40 hover:text-[#39FF14] hover:bg-white/5">
                    <Plus className="w-4 h-4 mr-2" />
                    New note
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Workspace Section - Special Neon Border */}
        <div className="mb-2">
          <div 
            className="mx-2 rounded-lg p-[1px] bg-gradient-to-r from-[#0066FF] via-[#39FF14] to-[#0066FF]"
            style={{ 
              boxShadow: '0 0 15px rgba(57, 255, 20, 0.3), 0 0 30px rgba(0, 102, 255, 0.2)',
              animation: 'pulse 2s infinite'
            }}
          >
            <div className="bg-[#020410] rounded-lg">
              <SectionHeader title="Workspace" icon={FolderOpen} section="workspace" />
              <AnimatePresence>
                {expandedSections.workspace && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-3 pb-3 space-y-2">
                      <a 
                        href="https://drive.google.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors"
                      >
                        <GoogleDriveIcon />
                        <span className="text-sm text-white/80">Google Drive</span>
                        <ExternalLink className="w-3 h-3 text-white/40 ml-auto" />
                      </a>
                      <a 
                        href="https://docs.google.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors"
                      >
                        <GoogleDocsIcon />
                        <span className="text-sm text-white/80">Docs</span>
                        <ExternalLink className="w-3 h-3 text-white/40 ml-auto" />
                      </a>
                      <a 
                        href="https://sheets.google.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors"
                      >
                        <GoogleSheetsIcon />
                        <span className="text-sm text-white/80">Sheets</span>
                        <ExternalLink className="w-3 h-3 text-white/40 ml-auto" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Agents Section */}
        <div className="mb-2">
          <SectionHeader title="Agents" icon={Bot} section="agents" count={defaultAgents.filter(a => a.status === 'online').length} />
          <AnimatePresence>
            {expandedSections.agents && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pl-4 pr-2 space-y-1">
                  {defaultAgents.map(agent => (
                    <div
                      key={agent.id}
                      onClick={() => onAgentSelect?.(agent)}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors group"
                    >
                      <span className="text-lg">{agent.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white/80 truncate group-hover:text-[#39FF14] transition-colors">
                          {agent.name}
                        </p>
                        <p className="text-xs text-white/40">{agent.workflow}</p>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)}`} />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0066FF] to-[#39FF14]" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white/80 truncate">Admin User</p>
            <p className="text-xs text-white/40">Owner</p>
          </div>
        </div>
      </div>
    </div>
  );
}
