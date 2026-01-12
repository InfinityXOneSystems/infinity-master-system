
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, User, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import TriangleLogo from '@/components/ui/TriangleLogo';
import { useAuth } from '@/lib/AuthContext';
import { Helmet } from 'react-helmet';

const SignInSignUp = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    rememberMe: false
  });
  
  const { login, signup, resetPassword, loading, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check for remembered email
    const rememberedEmail = localStorage.getItem('remember_me_email');
    if (rememberedEmail) {
      setFormData(prev => ({ ...prev, email: rememberedEmail, rememberMe: true }));
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      // Redirect based on role or previous location
      const from = location.state?.from?.pathname;
      if (from) {
        navigate(from, { replace: true });
      } else {
        if (user?.role === 'admin') navigate('/admin');
        else if (user?.role === 'investor') navigate('/investor');
        else navigate('/dashboard');
      }
    }
  }, [isAuthenticated, navigate, user, location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isForgotPassword) {
      await resetPassword(formData.email);
      setIsForgotPassword(false);
      return;
    }

    if (isLogin) {
      await login(formData.email, formData.password, formData.rememberMe);
    } else {
      await signup({ 
        name: formData.name, 
        email: formData.email, 
        password: formData.password 
      });
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setIsForgotPassword(false);
    setFormData(prev => ({ ...prev, password: '' })); // Clear password on switch
  };

  return (
    <>
      <Helmet>
        <title>Access Control | Infinity X</title>
      </Helmet>
      
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black font-sans">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#0066FF]/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#39FF14]/10 rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-md p-6"
        >
          <div className="glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-white/5 rounded-full border border-white/10 shadow-[0_0_15px_rgba(0,102,255,0.3)]">
                  <TriangleLogo size={32} className="text-white" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">
                {isForgotPassword ? 'Reset Credentials' : (isLogin ? 'Welcome Back' : 'Join the Network')}
              </h2>
              <p className="text-white/40 text-sm">
                {isForgotPassword 
                  ? 'Enter your email to receive recovery protocols.' 
                  : (isLogin ? 'Authenticate to access your neural node.' : 'Initialize your presence on Infinity X.')}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="popLayout">
                {!isLogin && !isForgotPassword && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 overflow-hidden"
                  >
                    <div className="relative group">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[#39FF14] transition-colors" size={18} />
                      <Input 
                        type="text" 
                        placeholder="Full Name"
                        className="pl-10 bg-black/40 border-white/10 text-white focus:border-[#39FF14] h-12"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required={!isLogin}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[#0066FF] transition-colors" size={18} />
                <Input 
                  type="email" 
                  placeholder="Email Address"
                  className="pl-10 bg-black/40 border-white/10 text-white focus:border-[#0066FF] h-12"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>

              {!isForgotPassword && (
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[#39FF14] transition-colors" size={18} />
                  <Input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Password"
                    className="pl-10 pr-10 bg-black/40 border-white/10 text-white focus:border-[#39FF14] h-12"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              )}

              {/* Options */}
              {!isForgotPassword && (
                <div className="flex items-center justify-between text-xs text-white/60">
                  <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                    <input 
                      type="checkbox" 
                      className="rounded border-white/20 bg-white/10 accent-[#39FF14]"
                      checked={formData.rememberMe}
                      onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
                    />
                    Remember Me
                  </label>
                  <button 
                    type="button"
                    onClick={() => setIsForgotPassword(true)}
                    className="hover:text-[#39FF14] transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {/* Submit Button */}
              <Button 
                type="submit" 
                disabled={loading}
                className={`w-full h-12 text-md font-bold tracking-wide mt-6 ${isLogin ? 'bg-[#0066FF] hover:bg-[#0055EE]' : 'bg-[#39FF14] hover:bg-[#32cc12] text-black'}`}
              >
                {loading ? (
                   <span className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Processing...
                   </span>
                ) : (
                   <span className="flex items-center gap-2">
                      {isForgotPassword ? 'Send Reset Link' : (isLogin ? 'Sign In' : 'Create Account')}
                      {!isForgotPassword && <ArrowRight size={18} />}
                   </span>
                )}
              </Button>
            </form>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              {isForgotPassword ? (
                <button 
                  onClick={() => setIsForgotPassword(false)}
                  className="text-white/60 hover:text-white text-sm flex items-center justify-center gap-2 w-full transition-colors"
                >
                  <ArrowLeft size={16} /> Back to Sign In
                </button>
              ) : (
                <p className="text-white/40 text-sm">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}
                  <button 
                    onClick={toggleMode}
                    className="ml-2 text-white font-bold hover:text-[#39FF14] transition-colors"
                  >
                    {isLogin ? "Sign Up" : "Sign In"}
                  </button>
                </p>
              )}
            </div>
            
            <div className="mt-6 flex justify-center gap-4 opacity-50">
               <ShieldCheck size={16} className="text-[#39FF14]" />
               <span className="text-[10px] text-white/40 uppercase tracking-widest">256-Bit Encrypted Connection</span>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SignInSignUp;
