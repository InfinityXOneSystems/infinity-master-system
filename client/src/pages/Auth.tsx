import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getLoginUrl } from '@/const';

// Google brand color
const GOOGLE_COLORS = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC05',
  green: '#34A853'
};

export default function Auth() {
  const [email, setEmail] = useState('info@infinityxone@gmail.com');
  const [password, setPassword] = useState('Success1234!!');

  const handleGoogleLogin = () => {
    // Redirect to Manus OAuth with Google provider hint
    window.location.href = getLoginUrl();
  };

  const handleGitHubLogin = () => {
    // Redirect to Manus OAuth with GitHub provider hint
    window.location.href = getLoginUrl();
  };

  const handleEmailLogin = () => {
    // For now, redirect to Manus OAuth
    // In production, this would validate credentials first
    window.location.href = getLoginUrl();
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#0066FF" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* Neon Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0066FF]/20 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#39FF14]/20 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <h1 className="text-5xl md:text-6xl font-bold font-orbitron mb-2">
              <span className="text-white">INFINITY</span>{' '}
              <span className="text-[#39FF14] drop-shadow-[0_0_20px_rgba(57,255,20,0.6)]">X</span>
            </h1>
            <p className="text-white/60 text-sm uppercase tracking-wider">Intelligence Redefined</p>
          </motion.div>
        </div>

        {/* Auth Card */}
        <Card className="p-8 bg-black/60 backdrop-blur-xl border-white/10">
          <div className="space-y-6">
            {/* OAuth Buttons */}
            <div className="space-y-3">
              <Button
                onClick={handleGoogleLogin}
                className="w-full h-12 bg-white hover:bg-white/90 text-black font-semibold flex items-center justify-center gap-3 transition-all"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill={GOOGLE_COLORS.blue}
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill={GOOGLE_COLORS.green}
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill={GOOGLE_COLORS.yellow}
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill={GOOGLE_COLORS.red}
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </Button>

              <Button
                onClick={handleGitHubLogin}
                className="w-full h-12 bg-[#24292e] hover:bg-[#24292e]/90 text-white font-semibold flex items-center justify-center gap-3 transition-all"
              >
                <Github size={20} />
                Continue with GitHub
              </Button>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-black px-2 text-white/40">Or continue with email</span>
              </div>
            </div>

            {/* Email/Password Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-white/60 mb-2 text-sm">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="info@infinityxone@gmail.com"
                    className="w-full h-12 pl-11 pr-4 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF]/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/60 mb-2 text-sm">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-12 pl-11 pr-4 bg-black/60 rounded-lg border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF]/50 transition-colors"
                  />
                </div>
              </div>

              <Button
                onClick={handleEmailLogin}
                className="w-full h-12 bg-[#0066FF] hover:bg-[#0066FF]/80 text-white font-semibold flex items-center justify-center gap-2 transition-all"
              >
                Sign In
                <ArrowRight size={18} />
              </Button>
            </div>

            {/* Info Banner */}
            <div className="p-4 bg-[#39FF14]/10 border border-[#39FF14]/30 rounded-lg">
              <div className="flex items-start gap-3">
                <Sparkles className="text-[#39FF14] flex-shrink-0 mt-0.5" size={18} />
                <p className="text-white/80 text-sm">
                  <strong className="text-[#39FF14]">AI-Powered Platform:</strong> Access Lead Sniper, 
                  autonomous agents, and advanced business intelligence tools.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Footer Links */}
        <div className="mt-6 text-center text-sm text-white/40">
          <p>
            By continuing, you agree to our{' '}
            <a href="/terms" className="text-[#0066FF] hover:text-[#0066FF]/80 transition-colors">
              Terms of Service
            </a>
            {' '}and{' '}
            <a href="/privacy" className="text-[#0066FF] hover:text-[#0066FF]/80 transition-colors">
              Privacy Policy
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
