import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Zap, Shield, Rocket, Play, HelpCircle, ArrowRight, Activity, Users } from "lucide-react";

interface LandingPageProps {
  onLaunch: () => void;
  onOpenDemo: () => void;
}

export function LandingPage({ onLaunch, onOpenDemo }: LandingPageProps) {
  const [showDemoModal, setShowDemoModal] = useState(false);

  return (
    <div className="relative min-h-screen text-gray-100 font-sans flex flex-col justify-between overflow-x-hidden">
      {/* Aurora Background Effects */}
      <div className="aurora-bg">
        <div className="aurora-orb w-[600px] h-[600px] bg-brand-purple/20 top-[-200px] left-[-100px]" />
        <div className="aurora-orb w-[500px] h-[500px] bg-brand-blue/15 bottom-[-100px] right-[-100px] [animation-delay:4s]" />
        <div className="aurora-orb w-[400px] h-[400px] bg-brand-cyan/10 top-[40%] left-[50%] [animation-delay:8s]" />
      </div>

      {/* Decorative Grid Lines */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0 opacity-40" />

      {/* Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-white/5 bg-gray-950/20 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center shadow-lg shadow-brand-purple/20">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-display font-extrabold text-xl tracking-tight text-white">STARTUP COPILOT</span>
            <span className="text-xs block text-brand-purple font-mono font-medium tracking-widest leading-none">AISTUDIO OS</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={onLaunch}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue text-sm font-semibold hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-brand-purple/20 cursor-pointer"
          >
            Launch OS
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 md:py-24 flex flex-col items-center text-center flex-grow justify-center">
        {/* Futuristic Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-brand-cyan mb-8 glow-purple"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>AUTONOMOUS STARTUP OPERATING SYSTEM v2.5</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-100 to-gray-500 max-w-4xl leading-[1.1] mb-6"
        >
          Build Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan">Unicorn</span> With AI
        </motion.h1>

        {/* Subheadline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl font-light mb-10 leading-relaxed"
        >
          Validate startup ideas, analyze competitors, generate investor-ready pitch decks, discover revenue models, and launch faster using your AI co-founder.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 w-full max-w-md"
        >
          <button 
            onClick={onLaunch}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan text-base font-bold text-white hover:opacity-95 shadow-xl shadow-brand-purple/20 transition-all active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Launch Startup Copilot</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => setShowDemoModal(true)}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 border border-white/15 text-base font-semibold text-white hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Play className="w-4 h-4 text-brand-cyan" />
            <span>Watch Live Demo</span>
          </button>
        </motion.div>

        {/* Floating statistics */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl relative z-10"
        >
          {[
            { metric: "5000+", label: "Ideas Validated", icon: Sparkles, color: "text-brand-purple" },
            { metric: "1000+", label: "Pitch Decks Created", icon: Rocket, color: "text-brand-blue" },
            { metric: "95%", label: "Founder Satisfaction", icon: Users, color: "text-brand-cyan" },
            { metric: "50+", label: "Industrics Covered", icon: Activity, color: "text-emerald-400" },
          ].map((item, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden group border border-white/5">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-purple/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <item.icon className={`w-5 h-5 ${item.color} mb-3`} />
              <span className="text-3xl font-display font-extrabold text-white block mb-1">{item.metric}</span>
              <span className="text-xs text-gray-400 font-mono tracking-wider uppercase">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8 text-center border-t border-white/5 bg-gray-950/20 text-xs text-gray-500 font-mono">
        <span>© 2026 Startup Copilot AI. Fueled by Google Gemini 3.5 & AI Studio Workspace.</span>
      </footer>

      {/* Watch Demo Modal */}
      <AnimatePresence>
        {showDemoModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-gray-950/80 backdrop-blur-lg"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-4xl glass-panel-heavy rounded-3xl overflow-hidden p-6 relative border border-white/10"
            >
              <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                <div className="flex items-center space-x-3">
                  <Activity className="w-5 h-5 text-brand-cyan animate-pulse" />
                  <span className="font-display font-bold text-lg text-white">STARTUP COPILOT - INTERACTIVE PLATFORM DEMO</span>
                </div>
                <button 
                  onClick={() => setShowDemoModal(false)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center text-sm font-bold transition-all cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Embedded video simulation / interactive walkthrough */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-2">
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-900 border border-white/10 flex flex-col justify-between p-6 shadow-2xl">
                  {/* Neon particles inside video frame */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/10 via-transparent to-brand-blue/10 pointer-events-none" />
                  <div className="flex justify-between items-start relative z-10">
                    <span className="px-2 py-1 rounded bg-black/60 text-[10px] font-mono text-brand-cyan">DEMO CONSOLE</span>
                    <span className="text-[10px] font-mono text-gray-500">SYSTEM: ACTIVE</span>
                  </div>
                  
                  <div className="my-auto flex flex-col items-center justify-center text-center relative z-10 py-6">
                    <div className="w-14 h-14 rounded-full bg-brand-purple/20 border border-brand-purple/50 flex items-center justify-center mb-4 animate-bounce">
                      <Rocket className="w-6 h-6 text-brand-purple" />
                    </div>
                    <span className="font-display font-extrabold text-xl text-white">Autonomous OS Overview</span>
                    <span className="text-xs text-gray-400 mt-1">Experience the holographic founder toolkit</span>
                  </div>

                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden relative z-10">
                    <div className="bg-gradient-to-r from-brand-purple to-brand-cyan h-full w-[70%] rounded-full animate-pulse" />
                  </div>
                </div>

                <div className="flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="text-white font-display font-bold text-lg mb-2">Futuristic Command Center</h4>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      Startup Copilot AI acts as your primary AI board of directors. Simply define your initial concept, and the neural engine immediately analyzes market size, targets direct rivals, compiles custom plans, and tracks roadmap checklist completions.
                    </p>
                    <ul className="space-y-2 text-xs text-gray-300 font-mono">
                      <li className="flex items-center space-x-2">
                        <span className="text-brand-purple">✓</span>
                        <span>TAM / SAM / SOM calculation automatically</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-brand-blue">✓</span>
                        <span>Interactive 12-slide Pitch Deck live editor</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-brand-cyan">✓</span>
                        <span>Autonomous pricing simulator & cash-flow forecasts</span>
                      </li>
                    </ul>
                  </div>

                  <button 
                    onClick={() => {
                      setShowDemoModal(false);
                      onLaunch();
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue text-sm font-bold text-white hover:opacity-95 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Launch Startup Copilot OS Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
