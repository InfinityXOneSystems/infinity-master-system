import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Plus, Clock, MapPin, Users, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showEventForm, setShowEventForm] = useState(false);

  // Mock events - replace with actual tRPC query
  const events = [
    {
      id: 1,
      title: 'Lead Follow-up Call',
      time: '10:00 AM',
      duration: '30 min',
      type: 'call',
      autoScheduled: true
    },
    {
      id: 2,
      title: 'Team Meeting',
      time: '2:00 PM',
      duration: '1 hour',
      type: 'meeting',
      autoScheduled: false
    },
    {
      id: 3,
      title: 'Client Presentation',
      time: '4:00 PM',
      duration: '45 min',
      type: 'presentation',
      autoScheduled: false
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-black relative overflow-hidden"
      style={{
        background: 'radial-gradient(circle at top left, rgba(0,229,255,0.15) 0%, transparent 30%), radial-gradient(circle at bottom right, rgba(255,200,0,0.15) 0%, transparent 30%), #000000'
      }}>
      <div className="container max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 relative z-10"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-orbitron leading-tight">
            <span className="bg-gradient-to-r from-[#00E5FF] to-[#9D4EDD] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(0,229,255,0.4)]">AI</span>{' '}
            <span className="bg-gradient-to-r from-[#FF1493] to-[#FFD700] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,20,147,0.4)]">CALENDAR</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Intelligent scheduling powered by Lead Sniper AI
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendar View */}
          <Card className="lg:col-span-2 p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg shadow-[#00E5FF]/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-[#00E5FF] to-[#00FF41] bg-clip-text text-transparent font-orbitron">
                {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="border-[#00E5FF] text-[#00E5FF] hover:bg-[#00E5FF]/20">
                  Today
                </Button>
                <Button 
                  onClick={() => setShowEventForm(true)}
                  className="bg-[#FF1493] hover:bg-[#FF1493]/80 text-white shadow-lg shadow-[#FF1493]/20"
                  size="sm"
                >
                  <Plus size={16} className="mr-2" />
                  New Event
                </Button>
              </div>
            </div>

            {/* Simple calendar grid */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-white/70 text-sm font-bold p-2">
                  {day}
                </div>
              ))}
              {Array.from({ length: 35 }, (_, i) => {
                const dayNum = i - 5; // Adjust based on month start
                const isToday = dayNum === selectedDate.getDate();
                return (
                  <button
                    key={i}
                    className={`aspect-square p-2 rounded-lg text-sm transition-all ${
                      dayNum > 0 && dayNum <= 31
                        ? isToday
                          ? 'bg-[#00E5FF] text-black font-bold shadow-md shadow-[#00E5FF]/20'
                          : 'bg-black/40 text-white/80 hover:bg-white/10 hover:border-[#00E5FF]/50 border border-transparent transition-all duration-200'
                        : 'text-white/30'
                    }`}
                  >
                    {dayNum > 0 && dayNum <= 31 ? dayNum : ''}
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Today's Events */}
          <Card className="p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg shadow-[#FFD700]/10">
            <h3 className="text-xl font-bold bg-gradient-to-r from-[#FFD700] to-[#FF6B35] bg-clip-text text-transparent mb-4 font-orbitron">Today's Schedule</h3>
            <div className="space-y-3">
              {events.map(event => (
                <motion.div
                  key={event.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 bg-black/60 rounded-lg border border-white/10 hover:border-[#00E5FF]/50 transition-all cursor-pointer shadow-md shadow-transparent hover:shadow-[#00E5FF]/10"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-white font-semibold text-sm">{event.title}</h4>
                    {event.autoScheduled && (
                      <Bot size={14} className="text-[#00FF41]" title="Auto-scheduled by AI" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-white/70 text-xs">
                    <Clock size={12} />
                    <span>{event.time}</span>
                    <span>•</span>
                    <span>{event.duration}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <Button 
              className="w-full mt-4 bg-[#00FF41] hover:bg-[#00FF41]/80 text-black shadow-lg shadow-[#00FF41]/20"
            >
              <Bot size={16} className="mr-2" />
              Auto-Schedule with AI
            </Button>
          </Card>
        </div>

        {/* Event Form Modal */}
        {showEventForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowEventForm(false)}
          >
            <Card 
              className="max-w-md w-full p-8 bg-black/90 border border-white/20 rounded-2xl shadow-xl shadow-[#9D4EDD]/10"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#9D4EDD] to-[#FF1493] bg-clip-text text-transparent mb-6 font-orbitron">New Event</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/70 mb-2 text-sm">Title</label>
                  <input
                    type="text"
                    placeholder="Event title"
                    className="w-full p-3 bg-black/60 rounded-2xl border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00E5FF]/50 transition-all duration-200"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/70 mb-2 text-sm">Date</label>
                    <input
                      type="date"
                      className="w-full p-3 bg-black/60 rounded-2xl border border-white/10 text-white focus:outline-none focus:border-[#00E5FF]/50 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2 text-sm">Time</label>
                    <input
                      type="time"
                      className="w-full p-3 bg-black/60 rounded-2xl border border-white/10 text-white focus:outline-none focus:border-[#00E5FF]/50 transition-all duration-200"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/70 mb-2 text-sm">Duration</label>
                  <select className="w-full p-3 bg-black/60 rounded-2xl border border-white/10 text-white focus:outline-none focus:border-[#00E5FF]/50 transition-all duration-200">
                    <option>15 minutes</option>
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>2 hours</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/70 mb-2 text-sm">Description</label>
                  <textarea
                    placeholder="Event details..."
                    rows={3}
                    className="w-full p-3 bg-black/60 rounded-2xl border border-white/10 text-white placeholder:text-white/40 resize-none focus:outline-none focus:border-[#00E5FF]/50 transition-all duration-200"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => setShowEventForm(false)}
                    variant="outline"
                    className="flex-1 border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/20"
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 bg-[#00E5FF] hover:bg-[#00E5FF]/80 text-black shadow-lg shadow-[#00E5FF]/20"
                  >
                    Create Event
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* AI Scheduling Assistant */}
        <Card className="mt-6 p-6 bg-[#00E5FF]/10 border border-[#00E5FF]/30 rounded-2xl shadow-lg shadow-[#00E5FF]/10">
          <div className="flex items-start gap-4">
            <Bot size={32} className="text-[#00E5FF] flex-shrink-0" />
            <div>
              <h3 className="text-white font-bold mb-2">AI Scheduling Assistant Active</h3>
              <p className="text-white/70 text-sm">
                Lead Sniper AI is monitoring your calendar and will automatically schedule follow-ups, 
                meetings, and calls based on your preferences and lead priorities.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
