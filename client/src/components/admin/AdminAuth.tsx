/**
 * INFINITY X ONE SYSTEMS - Admin Authentication
 * Multi-provider sign-in with branded Google & GitHub buttons
 * Pixel-perfect Manus dark mode design
 */

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import NeuralNetworkCanvas from '@/components/NeuralNetworkCanvas';

// Google Icon SVG
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 mr-3">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

// GitHub Icon SVG
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 mr-3 fill-current">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

interface AdminAuthProps {
  onGoogleSignIn?: () => void;
  onGitHubSignIn?: () => void;
}

export default function AdminAuth({ onGoogleSignIn, onGitHubSignIn }: AdminAuthProps) {
  const handleGoogleSignIn = () => {
    if (onGoogleSignIn) {
      onGoogleSignIn();
    } else {
      // Default: redirect to Google OAuth
      window.location.href = '/api/auth/google';
    }
  };

  const handleGitHubSignIn = () => {
    if (onGitHubSignIn) {
      onGitHubSignIn();
    } else {
      // Default: redirect to GitHub OAuth
      window.location.href = '/api/auth/github';
    }
  };

  return (
    <div className="min-h-screen bg-[#020410] relative overflow-hidden">
      {/* Neural Network Background */}
      <div className="absolute inset-0 z-0">
        <NeuralNetworkCanvas />
      </div>

      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-[#0066FF]/20 to-transparent blur-3xl" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#39FF14]/20 to-transparent blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-black/40 backdrop-blur-md mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-[#39FF14] animate-pulse" />
              <span className="text-white/90 text-xs tracking-widest uppercase font-bold">Admin Portal</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl font-black tracking-tighter font-orbitron text-white mb-2">
              INFINITY <span className="text-[#0066FF] text-glow">X</span> AI
            </h1>
            <p className="text-white/60 text-sm">Enterprise Command Center</p>
          </div>

          {/* Auth Card */}
          <Card className="glass-panel border-white/15 bg-[rgba(5,10,35,0.8)] backdrop-blur-xl">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-white text-xl font-orbitron">Sign In</CardTitle>
              <CardDescription className="text-white/60">
                Access your admin dashboard
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 pt-4">
              {/* Google Sign In Button */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={handleGoogleSignIn}
                  className="w-full h-12 bg-white hover:bg-gray-100 text-gray-800 font-medium rounded-lg flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <GoogleIcon />
                  Continue with Google
                </Button>
              </motion.div>

              {/* GitHub Sign In Button */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={handleGitHubSignIn}
                  className="w-full h-12 bg-[#24292e] hover:bg-[#2f363d] text-white font-medium rounded-lg flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl border border-white/10"
                >
                  <GitHubIcon />
                  Continue with GitHub
                </Button>
              </motion.div>

              <div className="relative my-6">
                <Separator className="bg-white/10" />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#050a23] px-3 text-white/40 text-xs">
                  OR
                </span>
              </div>

              {/* Manus OAuth Fallback */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="outline"
                  className="w-full h-12 bg-transparent border-[#39FF14]/50 text-[#39FF14] hover:bg-[#39FF14]/10 hover:border-[#39FF14] font-medium rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_20px_rgba(57,255,20,0.3)]"
                  onClick={() => window.location.href = '/api/oauth/login'}
                >
                  <div className="w-5 h-5 mr-3 rounded-full bg-gradient-to-br from-[#39FF14] to-[#0066FF]" />
                  Continue with Manus
                </Button>
              </motion.div>

              {/* Terms */}
              <p className="text-center text-white/40 text-xs mt-6">
                By signing in, you agree to our{' '}
                <a href="/terms" className="text-[#0066FF] hover:text-[#39FF14] transition-colors">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="/privacy" className="text-[#0066FF] hover:text-[#39FF14] transition-colors">
                  Privacy Policy
                </a>
              </p>
            </CardContent>
          </Card>

          {/* Footer */}
          <p className="text-center text-white/30 text-xs mt-6">
            © 2026 Infinity X One Systems. All rights reserved.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
