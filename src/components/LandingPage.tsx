import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Zap, Shield, Rocket, Play, HelpCircle, ArrowRight, 
  Activity, Users, TrendingUp, Cpu, Globe, Landmark, Code2, Flame
} from "lucide-react";

interface LandingPageProps {
  onLaunch: () => void;
  onOpenDemo: () => void;
}

export function LandingPage({ onLaunch, onOpenDemo }: LandingPageProps) {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"radar" | "revenue" | "growth">("radar");
  const [simulatedScore, setSimulatedScore] = useState(78);

  // Growth Simulator ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setSimulatedScore(prev => {
        const next = prev + (Math.random() > 0.5 ? 1 : -1);
        return Math.max(72, Math.min(94, next));
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen text-slate-100 font-sans flex flex-col justify-between overflow-x-hidden bg-[#05070F]">
      {/* Aurora Sky Moving Background */}
      <div className="aurora-bg">
        <div className="aurora-orb w-[800px] h-[800px] bg-indigo-500/10 -top-40 -left-40" />
        <div className="aurora-orb w-[700px] h-[700px] bg-rose-500/5 bottom-[-200px] right-[-200px] [animation-delay:6s]" />
        <div className="aurora-orb w-[600px] h-[600px] bg-cyan-500/10 top-[30%] left-[40%] [animation-delay:12s]" />
        <div className="aurora-orb w-[500px] h-[500px] bg-amber-500/5 top-[10%] right-[20%] [animation-delay:18s]" />
      </div>

      {/* Luxury Light Beams & Particle Trails */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-purple/15 via-transparent to-transparent pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[linear-gradient(rgba(124,58,237,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,0.015)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none z-0 opacity-60" />

      {/* Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-white/10 bg-slate-950/40 backdrop-blur-md">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center shadow-lg shadow-brand-purple/15">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-display font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
              STARTUP COPILOT <span className="text-[10px] bg-brand-purple/20 text-brand-purple px-1.5 py-0.5 rounded font-mono font-bold tracking-widest leading-none">AI</span>
            </span>
            <span className="text-[10px] block text-slate-400 font-mono font-medium tracking-widest leading-none uppercase">The Luxury Startup OS</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={onLaunch}
            className="px-5 py-2.5 rounded-xl bg-white text-slate-950 text-sm font-semibold hover:bg-slate-100 active:scale-95 transition-all shadow-md shadow-slate-950/10 cursor-pointer"
          >
            Launch OS
          </button>
        </div>
      </header>

      {/* Hero Content */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-grow">
        
        {/* Left Side: Brand Story & High-end Typography */}
        <div className="lg:col-span-6 text-left flex flex-col justify-center space-y-8">
          
          {/* Pulsing Luxury Tag */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-full bg-slate-900/50 border border-slate-800/80 text-xs font-mono text-brand-purple shadow-sm self-start"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-purple animate-pulse" />
            <span className="tracking-wider uppercase font-bold text-[10px]">Autonomous Neural Operating System v2.5</span>
          </motion.div>

          {/* Epic Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-5xl sm:text-6xl md:text-7xl tracking-tight text-white leading-[1.08]"
          >
            Build The Future <br />
            Of Startups.
          </motion.h1>

          {/* Luxury Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl font-light leading-relaxed max-w-lg"
          >
            Transform raw concepts into high-valuation companies using the world's most elegant, intelligent, and autonomous startup operating system.
          </motion.p>

          {/* Premium Call to Action Suite */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md"
          >
            <button 
              onClick={onLaunch}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan text-base font-bold text-white hover:opacity-95 shadow-lg shadow-brand-purple/20 transition-all active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Launch Copilot AI</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
            
            <button 
              onClick={() => setShowDemoModal(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/50 border border-slate-800 text-base font-semibold text-slate-300 hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Play className="w-4 h-4 text-brand-purple" />
              <span>Watch Live Demo</span>
            </button>
          </motion.div>

          {/* Micro Trust Stats */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-lg"
          >
            <div>
              <span className="block text-2xl font-display font-extrabold text-white">98.4%</span>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Prediction Accuracy</span>
            </div>
            <div>
              <span className="block text-2xl font-display font-extrabold text-white">$2.4B+</span>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Unicorn Funding Target</span>
            </div>
            <div>
              <span className="block text-2xl font-display font-extrabold text-white">10x</span>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Outreach Speedup</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: suspended, floating 3D Command Center mock preview */}
        <div className="lg:col-span-6 relative flex justify-center items-center">
          
          {/* Behind glowing orbs */}
          <div className="absolute w-72 h-72 bg-gradient-to-tr from-brand-purple/10 to-brand-cyan/15 rounded-full blur-3xl pointer-events-none" />

          {/* Centerpiece 3D Suspended Command Center */}
          <motion.div 
            initial={{ opacity: 0, y: 40, rotateX: 12, rotateY: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 6, rotateY: -4 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full max-w-lg command-center-mockup relative z-10"
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
          >
            <div className="rounded-3xl glass-panel-heavy p-6 shadow-2xl border border-white/10 relative overflow-hidden flex flex-col justify-between space-y-6 glow-purple">
              
              {/* Internal shiny reflection line */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              
              {/* Header inside simulated terminal mockup */}
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="text-[10px] font-mono text-slate-400 pl-2">neural-core-processor.app</span>
                </div>
                <div className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-[9px] font-mono text-emerald-400 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1" />
                  <span>ONLINE</span>
                </div>
              </div>

              {/* Simulated UI: Core metrics and AI advisor preview */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Simulated Glass Widget 1 */}
                <div className="p-4 rounded-2xl bg-slate-950/40 border border-slate-800/80 flex flex-col justify-between space-y-2 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Unicorn Score</span>
                    <TrendingUp className="w-3.5 h-3.5 text-brand-purple" />
                  </div>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-display font-black text-brand-purple">{simulatedScore}%</span>
                    <span className="text-[9px] font-bold text-emerald-500 font-mono">+4.2%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-brand-purple to-brand-blue h-full rounded-full transition-all duration-1000" style={{ width: `${simulatedScore}%` }} />
                  </div>
                </div>

                {/* Simulated Glass Widget 2: Beautiful Pulsing AI Advisor Orb */}
                <div className="p-4 rounded-2xl bg-gradient-to-tr from-brand-purple/5 to-brand-blue/5 border border-slate-800/40 flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden">
                  
                  {/* Glowing core */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-purple to-brand-cyan opacity-80 flex items-center justify-center relative animate-pulse shadow-lg shadow-brand-purple/30">
                    <Cpu className="w-5 h-5 text-white" />
                    {/* Ring */}
                    <div className="absolute inset-[-4px] rounded-full border border-brand-purple/40 animate-ping" style={{ animationDuration: "2s" }} />
                  </div>

                  <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider mt-3 block">Copilot Prime</span>
                  <span className="text-[8px] font-mono text-slate-400 uppercase">Holographic Orb Active</span>
                </div>
              </div>

              {/* Simulated Interactive Grid Tab walkthrough mockup */}
              <div className="rounded-2xl bg-slate-950/50 border border-slate-800/80 p-4 space-y-3">
                <div className="flex space-x-1.5 border-b border-slate-800 pb-2">
                  {["radar", "revenue", "growth"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab as any)}
                      className={`text-[9px] font-mono uppercase tracking-wider px-2 py-1 rounded-lg transition-all cursor-pointer ${
                        activeTab === tab 
                          ? "bg-white text-slate-950 font-bold" 
                          : "text-slate-400 hover:text-slate-100 hover:bg-slate-800"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === "radar" && (
                    <motion.div
                      key="radar"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between text-[10px]">
                        <span className="font-medium text-slate-300">Market Anomaly Scanning</span>
                        <span className="font-mono text-brand-purple">94% Overlap</span>
                      </div>
                      <p className="text-[9px] text-slate-400 leading-relaxed">
                        AetherOps AI bypasses Sentry & CloudWatch alert fatigue by using predictive self-healing loops.
                      </p>
                    </motion.div>
                  )}

                  {activeTab === "revenue" && (
                    <motion.div
                      key="revenue"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between text-[10px]">
                        <span className="font-medium text-slate-300">MRR Scaling Curve</span>
                        <span className="font-mono text-emerald-500">+$24k/mo</span>
                      </div>
                      <p className="text-[9px] text-slate-400 leading-relaxed">
                        Usage-Based pricing structure automatically optimized based on cluster CPU utilization trends.
                      </p>
                    </motion.div>
                  )}

                  {activeTab === "growth" && (
                    <motion.div
                      key="growth"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between text-[10px]">
                        <span className="font-medium text-slate-300">Unicorn Launch Readiness</span>
                        <span className="font-mono text-brand-blue">Tier-1 Venture</span>
                      </div>
                      <p className="text-[9px] text-slate-400 leading-relaxed">
                        Our investor alignment reports match AetherOps with active multi-stage seed leads in America.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom tag info */}
              <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 pt-1">
                <span>Velo: 8.4x Founder Rate</span>
                <span>Seed Valuation: $12.5M est.</span>
              </div>
            </div>

            {/* Accent Floating Badges around mockup to create 3D atmosphere */}
            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 rounded-2xl glass-panel p-3 shadow-lg border border-white/10 flex items-center space-x-2"
            >
              <div className="p-1 rounded-lg bg-indigo-500/10 text-brand-purple">
                <Landmark className="w-3.5 h-3.5" />
              </div>
              <div className="text-left">
                <span className="block text-[8px] text-slate-500 font-mono">INVESTOR ALIGNED</span>
                <span className="block text-[10px] font-bold text-white">Sequoia Match 98%</span>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 rounded-2xl glass-panel p-3 shadow-lg border border-white/10 flex items-center space-x-2"
            >
              <div className="p-1 rounded-lg bg-cyan-500/10 text-brand-cyan animate-pulse">
                <Code2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-left">
                <span className="block text-[8px] text-slate-500 font-mono">AUTOMATED CODEBASE</span>
                <span className="block text-[10px] font-bold text-white">12 Slides Prepared</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Bento-style visual grid detailing Startup operating system features */}
      <section className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 border-t border-slate-800/80">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] font-mono font-bold text-brand-purple uppercase tracking-widest block">System Intelligence Modules</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white animate-pulse" style={{ animationDuration: "3s" }}>A Billion Dollar Command Cockpit</h2>
          <p className="text-slate-400 font-light text-sm">
            Bypass standard sheets and static spreadsheets. Startup Copilot AI combines streaming AI mentors, investor radar, and real-time validation scores.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-brand-purple">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">Unicorn Potential Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Proprietary market fit models audit your industry vertical, calculating custom confidence ratings and structured investor preparation tasks.
            </p>
          </div>

          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-brand-blue">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">Cinematic Analytics Suite</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              High-definition visual representations of your total addressable market (TAM), competitor positioning grid, and multi-year pricing trajectory.
            </p>
          </div>

          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-brand-cyan">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">Startup DNA helix</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Creates a unique innovation fingerprint mapping your value proposition strengths, channel advantages, and competitive barriers to entry.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8 text-center border-t border-slate-800/80 text-[10px] text-slate-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-4">
        <span>© 2026 Startup Copilot AI. All design assets crafted under luxury glass standard guidelines.</span>
        <span>Powered by Google Gemini 3.5 & AI Studio workspace modules.</span>
      </footer>

      {/* Live Demo Modal with interactive walkthrough */}
      <AnimatePresence>
        {showDemoModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/75 backdrop-blur-lg"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-2xl glass-panel-heavy rounded-3xl overflow-hidden p-6 relative border border-white/10 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-3">
                  <Flame className="w-5 h-5 text-brand-purple animate-pulse" />
                  <span className="font-display font-extrabold text-lg text-white tracking-tight">STARTUP COPILOT - INTERACTIVE PLATFORM PREVIEW</span>
                </div>
                <button 
                  onClick={() => setShowDemoModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center text-sm font-bold transition-all cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Embedded video simulation walkthrough */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-2">
                
                <div className="md:col-span-6 relative aspect-video md:aspect-square rounded-2xl overflow-hidden bg-slate-900/30 border border-slate-800 flex flex-col justify-between p-6 shadow-sm">
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/5 to-brand-cyan/5 pointer-events-none" />
                  
                  <div className="flex justify-between items-start relative z-10">
                    <span className="px-2 py-0.5 rounded bg-slate-950 text-[8px] font-mono text-white tracking-widest font-bold">WALKTHROUGH</span>
                    <span className="text-[8px] font-mono text-slate-500">CORE MODULE v2.5</span>
                  </div>
                  
                  <div className="my-auto flex flex-col items-center justify-center text-center relative z-10 py-6">
                    <div className="w-14 h-14 rounded-full bg-brand-purple/10 border border-brand-purple/30 flex items-center justify-center mb-4 animate-bounce">
                      <Rocket className="w-6 h-6 text-brand-purple" />
                    </div>
                    <span className="font-display font-extrabold text-lg text-white leading-tight">Autonomous Command Deck</span>
                    <span className="text-[11px] text-slate-400 mt-1 max-w-[180px]">Experience high-definition co-founder parameters</span>
                  </div>

                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden relative z-10">
                    <div className="bg-gradient-to-r from-brand-purple to-brand-cyan h-full w-[80%] rounded-full animate-pulse" />
                  </div>
                </div>

                <div className="md:col-span-6 flex flex-col justify-between space-y-4 text-left">
                  <div className="space-y-3">
                    <h4 className="text-white font-display font-bold text-base">Next-Generation Autonomous OS</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      Your AI board of directors has never been this capable. Open the application instantly to explore target market projections, structure customizable cashflows, customize pitch decks, and build real-world investor lists.
                    </p>
                    <div className="space-y-1.5">
                      {[
                        "TAM / SAM / SOM calculation automatically",
                        "Interactive 12-slide Pitch Deck live editor",
                        "Dynamic pricing simulator & cash-flow forecasts",
                        "Continuous AI co-founder mentor streaming chat"
                      ].map((item, i) => (
                        <div key={i} className="flex items-center space-x-2 text-[10px] text-slate-400 font-mono">
                          <span className="text-brand-purple font-bold">✓</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setShowDemoModal(false);
                      onLaunch();
                    }}
                    className="w-full py-3.5 rounded-xl bg-white text-slate-950 hover:bg-slate-100 text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-md"
                  >
                    <span>Launch OS in Full-screen</span>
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
