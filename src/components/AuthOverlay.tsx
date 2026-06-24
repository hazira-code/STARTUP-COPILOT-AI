import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Mail, Github, Compass, ShieldCheck, Sparkles, User, RefreshCw } from "lucide-react";

interface AuthOverlayProps {
  onSuccess: (user: { name: string; email: string; avatar: string }) => void;
  onClose: () => void;
}

export function AuthOverlay({ onSuccess, onClose }: AuthOverlayProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const handleEmailAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSuccess({
        name: email.split("@")[0].toUpperCase(),
        email: email,
        avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop&q=80`
      });
    }, 1200);
  };

  const handleOAuth = (platform: "Google" | "GitHub") => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSuccess({
        name: platform === "Google" ? "Sarah Jenkins" : "Michael Chen",
        email: platform === "Google" ? "sarah@startupcopilot.ai" : "michael@github.dev",
        avatar: platform === "Google" 
          ? `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&fit=crop&q=80` 
          : `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80`
      });
    }, 1000);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setResetSent(true);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-gray-950/70 backdrop-blur-md">
      {/* Visual glowing particle accents */}
      <div className="absolute top-[30%] left-[30%] w-[150px] h-[150px] bg-brand-purple/20 blur-[60px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[30%] w-[150px] h-[150px] bg-brand-blue/20 blur-[60px] pointer-events-none" />

      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="w-full max-w-md glass-panel-heavy p-8 rounded-3xl border border-white/10 relative shadow-2xl"
      >
        {/* Holographic header design */}
        <div className="flex flex-col items-center justify-center text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
            <Compass className="w-6 h-6 text-brand-cyan animate-spin" style={{ animationDuration: "12s" }} />
          </div>
          <h2 className="font-display font-black text-2xl text-white tracking-tight">
            {showReset ? "Reset Access Key" : isSignUp ? "Establish Founder ID" : "Sync Founder Session"}
          </h2>
          <p className="text-xs text-gray-400 font-mono mt-1 tracking-wider uppercase">
            {showReset ? "System Overrides" : isSignUp ? "Create a new local workspace" : "Secure System Verification"}
          </p>
        </div>

        {/* Loading Spinner */}
        <AnimatePresence>
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gray-950/80 backdrop-blur-sm rounded-3xl z-30 flex flex-col items-center justify-center"
            >
              <RefreshCw className="w-8 h-8 text-brand-purple animate-spin mb-3" />
              <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase">TUNING NEURAL FREQUENCIES...</span>
            </motion.div>
          )}
        </AnimatePresence>

        {showReset ? (
          <form onSubmit={handleResetPassword} className="space-y-4">
            {resetSent ? (
              <div className="text-center p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                <span className="text-sm font-semibold text-white block">Override Sequence Initiated</span>
                <p className="text-xs text-gray-400 mt-1">
                  We've simulated sending a recovery code to your founder email inbox!
                </p>
                <button 
                  type="button" 
                  onClick={() => { setShowReset(false); setResetSent(false); }}
                  className="mt-4 text-xs font-mono text-brand-purple hover:underline uppercase"
                >
                  Return to Verification
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 uppercase">Registered Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
                    <input 
                      type="email" 
                      required
                      placeholder="founder@unlimited.io"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/20 transition-all"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue text-sm font-bold hover:opacity-95 transition-all"
                >
                  Transmit Recovery Token
                </button>

                <div className="text-center mt-4">
                  <button 
                    type="button"
                    onClick={() => setShowReset(false)}
                    className="text-xs font-mono text-gray-500 hover:text-white transition-colors"
                  >
                    Back to Sign In
                  </button>
                </div>
              </>
            )}
          </form>
        ) : (
          <div className="space-y-5">
            {/* OAuth Single-Sign-On Simulation */}
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleOAuth("Google")}
                className="py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-white/10 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span className="text-red-400 font-extrabold text-xs font-mono">G</span>
                <span>Google Auth</span>
              </button>
              <button 
                onClick={() => handleOAuth("GitHub")}
                className="py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-white/10 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Github className="w-3.5 h-3.5 text-white" />
                <span>GitHub Auth</span>
              </button>
            </div>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-white/5" />
              <span className="flex-shrink mx-4 text-[10px] font-mono text-gray-600 uppercase">Or Secure Token</span>
              <div className="flex-grow border-t border-white/5" />
            </div>

            {/* Email form */}
            <form onSubmit={handleEmailAuth} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-gray-400 uppercase">Founder Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
                  <input 
                    type="email" 
                    required
                    placeholder="founder@unlimited.io"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/20 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-mono text-gray-400 uppercase">Secure Key (Password)</label>
                  <button 
                    type="button" 
                    onClick={() => setShowReset(true)}
                    className="text-[10px] font-mono text-brand-purple hover:underline uppercase"
                  >
                    Forgot Override?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/20 transition-all"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue text-sm font-bold text-white hover:opacity-95 shadow-lg shadow-brand-purple/25 active:scale-[0.98] transition-all cursor-pointer"
              >
                {isSignUp ? "Establish Local ID" : "Decrypt Workspace Access"}
              </button>
            </form>

            <div className="text-center pt-2 text-xs font-mono text-gray-500">
              {isSignUp ? "Already initialized?" : "First deployment here?"}{" "}
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-brand-cyan hover:underline hover:text-white transition-colors uppercase font-bold"
              >
                {isSignUp ? "Verificate User" : "Initialize Workspace"}
              </button>
            </div>
          </div>
        )}

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white text-xs font-mono uppercase transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </motion.div>
    </div>
  );
}
