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
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="container max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-orbitron">
            <span className="text-white">AI</span>{' '}
            <span className="text-[#0066FF] drop-shadow-[0_0_20px_rgba(0,102,255,0.6)]">CALENDAR</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Intelligent scheduling powered by Lead Sniper AI
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendar View */}
          <Card className="lg:col-span-2 p-8 bg-black/40 backdrop-blur-xl border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white font-orbitron">
                {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Today
                </Button>
                <Button 
                  onClick={() => setShowEventForm(true)}
                  className="bg-[#0066FF] hover:bg-[#0066FF]/80 text-white"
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
                <div key={day} className="text-center text-white/60 text-sm font-bold p-2">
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
                          ? 'bg-[#0066FF] text-white font-bold'
                          : 'bg-black/40 text-white/80 hover:bg-white/10'
                        : 'text-white/20'
                    }`}
                  >
                    {dayNum > 0 && dayNum <= 31 ? dayNum : ''}
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Today's Events */}
          <Card className="p-6 bg-black/40 backdrop-blur-xl border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 font-orbitron">Today's Schedule</h3>
            <div className="space-y-3">
              {events.map(event => (
                <motion.div
                  key={event.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 bg-black/60 rounded-lg border border-white/10 hover:border-[#0066FF]/50 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-white font-semibold text-sm">{event.title}</h4>
                    {event.autoScheduled && (
                      <Bot size={14} className="text-[#39FF14]" title="Auto-scheduled by AI" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-xs">
                    <Clock size={12} />
                    <span>{event.time}</span>
                    <span>•</span>
                    <span>{event.duration}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <Button 
              className="w-full mt-4 bg-[#39FF14] hover:bg-[#39FF14]/80 text-black"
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
              className="max-w-md w-full p-8 bg-black/90 border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold text-white mb-6 font-orbitron">New Event</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/60 mb-2 text-sm">Title</label>
                  <input
                    type="text"
                    placeholder="Event title"
                    className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF]/50"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 mb-2 text-sm">Date</label>
                    <input
                      type="date"
                      className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white focus:outline-none focus:border-[#0066FF]/50"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 mb-2 text-sm">Time</label>
                    <input
                      type="time"
                      className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white focus:outline-none focus:border-[#0066FF]/50"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/60 mb-2 text-sm">Duration</label>
                  <select className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white focus:outline-none focus:border-[#0066FF]/50">
                    <option>15 minutes</option>
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>2 hours</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/60 mb-2 text-sm">Description</label>
                  <textarea
                    placeholder="Event details..."
                    rows={3}
                    className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 resize-none focus:outline-none focus:border-[#0066FF]/50"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => setShowEventForm(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 bg-[#0066FF] hover:bg-[#0066FF]/80 text-white"
                  >
                    Create Event
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* AI Scheduling Assistant */}
        <Card className="mt-6 p-6 bg-[#0066FF]/10 border-[#0066FF]/30">
          <div className="flex items-start gap-4">
            <Bot size={32} className="text-[#0066FF] flex-shrink-0" />
            <div>
              <h3 className="text-white font-bold mb-2">AI Scheduling Assistant Active</h3>
              <p className="text-white/60 text-sm">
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
