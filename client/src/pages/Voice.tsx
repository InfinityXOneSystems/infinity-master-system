import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, Volume2, VolumeX, Phone, PhoneOff, Upload, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';

export default function Voice() {
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [audioText, setAudioText] = useState('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        // TODO: Send to backend for transcription
        setTranscript('Transcription will appear here...');
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const speakText = () => {
    if ('speechSynthesis' in window && audioText) {
      const utterance = new SpeechSynthesisUtterance(audioText);
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const toggleCall = () => {
    setIsCallActive(!isCallActive);
    // TODO: Integrate with Twilio or similar for actual calling
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="container max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-orbitron">
            <span className="text-white">ECHO</span>{' '}
            <span className="text-[#39FF14] drop-shadow-[0_0_20px_rgba(57,255,20,0.6)]">AI VOICE</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Meet Echo - Your AI assistant orchestrator with speech-to-text, text-to-speech, and intelligent voice calling
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Speech-to-Text */}
          <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10">
            <h2 className="text-2xl font-bold mb-6 text-white font-orbitron flex items-center gap-3">
              <Mic className="text-[#39FF14]" />
              Speech-to-Text
            </h2>
            
            <div className="space-y-6">
              <div className="flex justify-center">
                <Button
                  onClick={isRecording ? stopRecording : startRecording}
                  size="lg"
                  className={`w-32 h-32 rounded-full ${
                    isRecording 
                      ? 'bg-red-500 hover:bg-red-600' 
                      : 'bg-[#39FF14] hover:bg-[#39FF14]/80'
                  } text-black`}
                >
                  {isRecording ? <MicOff size={48} /> : <Mic size={48} />}
                </Button>
              </div>

              {isRecording && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-red-500 font-bold"
                >
                  Recording...
                </motion.div>
              )}

              <div className="min-h-[200px] p-4 bg-black/60 rounded-lg border border-white/10">
                <p className="text-white/80 text-sm">
                  {transcript || 'Click the microphone to start recording...'}
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1">
                  <Upload className="mr-2" size={16} />
                  Upload Audio
                </Button>
                <Button variant="outline" className="flex-1">
                  <Download className="mr-2" size={16} />
                  Export
                </Button>
              </div>
            </div>
          </Card>

          {/* Text-to-Speech */}
          <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10">
            <h2 className="text-2xl font-bold mb-6 text-white font-orbitron flex items-center gap-3">
              <Volume2 className="text-[#0066FF]" />
              Text-to-Speech
            </h2>
            
            <div className="space-y-6">
              <textarea
                value={audioText}
                onChange={(e) => setAudioText(e.target.value)}
                placeholder="Enter text to convert to speech..."
                className="w-full h-[200px] p-4 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 resize-none focus:outline-none focus:border-[#0066FF]/50"
              />

              <div className="flex justify-center">
                <Button
                  onClick={isSpeaking ? stopSpeaking : speakText}
                  size="lg"
                  disabled={!audioText}
                  className={`w-32 h-32 rounded-full ${
                    isSpeaking 
                      ? 'bg-red-500 hover:bg-red-600' 
                      : 'bg-[#0066FF] hover:bg-[#0066FF]/80'
                  } text-white`}
                >
                  {isSpeaking ? <VolumeX size={48} /> : <Volume2 size={48} />}
                </Button>
              </div>

              {isSpeaking && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-[#0066FF] font-bold"
                >
                  Speaking...
                </motion.div>
              )}
            </div>
          </Card>

          {/* AI Voice Calling */}
          <Card className="p-8 bg-black/40 backdrop-blur-xl border-white/10 md:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-white font-orbitron flex items-center gap-3">
              <Phone className="text-[#39FF14]" />
              AI Voice Calling
            </h2>
            
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/60 mb-2 text-sm">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#39FF14]/50"
                  />
                </div>
                <div>
                  <label className="block text-white/60 mb-2 text-sm">Call Purpose</label>
                  <select className="w-full p-3 bg-black/60 rounded-lg border border-white/10 text-white focus:outline-none focus:border-[#39FF14]/50">
                    <option>Lead Follow-up</option>
                    <option>Appointment Reminder</option>
                    <option>Customer Support</option>
                    <option>Sales Outreach</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={toggleCall}
                  size="lg"
                  className={`w-32 h-32 rounded-full ${
                    isCallActive 
                      ? 'bg-red-500 hover:bg-red-600' 
                      : 'bg-[#39FF14] hover:bg-[#39FF14]/80'
                  } text-black`}
                >
                  {isCallActive ? <PhoneOff size={48} /> : <Phone size={48} />}
                </Button>
              </div>

              {isCallActive && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <p className="text-[#39FF14] font-bold mb-2">Call Active</p>
                  <p className="text-white/60 text-sm">AI agent is speaking with the contact...</p>
                </motion.div>
              )}

              <div className="p-4 bg-[#39FF14]/10 border border-[#39FF14]/30 rounded-lg">
                <p className="text-white/80 text-sm">
                  <strong className="text-[#39FF14]">Note:</strong> AI voice calling requires Twilio integration. 
                  Configure your Twilio credentials in Settings to enable this feature.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
