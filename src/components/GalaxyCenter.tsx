import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Globe, Compass, Activity, Landmark, 
  ArrowUpRight, Users, Heart, Award, Cpu, Star, 
  Search, Sliders, Play, TrendingUp, Zap, HelpCircle, Shield
} from "lucide-react";

interface GalaxyCenterProps {
  startup: {
    name: string;
    industry: string;
    description: string;
  };
}

export function GalaxyCenter({ startup }: GalaxyCenterProps) {
  const [activeEngine, setActiveEngine] = useState<"galaxy" | "radar" | "investors" | "timeline" | "simulator">("galaxy");
  
  // Growth Simulator State variables
  const [price, setPrice] = useState(49);
  const [users, setUsers] = useState(120);
  const [viralK, setViralK] = useState(0.8);

  // Radar Scan active logs
  const [radarLogs, setRadarLogs] = useState<string[]>([
    "Scanning cloud-native cluster indices...",
    "Anomaly: AWS CloudWatch pricing fatigue detected",
    "Opportunity identified: Auto-remediation workflows (high margin)"
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const logs = [
        `Detected market signal in ${startup.industry} sector`,
        "VC funding queries matching SRE self-healing models +14%",
        "Telemetry suggests 82% of CTOs seek lower licensing alternatives",
        "Competitor gap mapped in predictive log ingestion models"
      ];
      setRadarLogs(prev => [logs[Math.floor(Math.random() * logs.length)], prev[0], prev[1]].slice(0, 3));
    }, 5000);
    return () => clearInterval(interval);
  }, [startup.industry]);

  // Compute live growth simulator parameters
  const calculatedMRR = price * users;
  const viralBoost = Math.round(users * viralK);
  const estimatedValuation = calculatedMRR * 12 * 22; // 22x SaaS ARR Multiple
  const monthsToUnicorn = Math.max(1, Math.round(Math.log(1000000000 / (estimatedValuation || 1)) * 8));

  // Premium interactive node coordinates for Startup Galaxy
  const galaxyStars = [
    { name: "SpaceX", val: "$180B", x: 15, y: 25, isUser: false, color: "text-amber-500 bg-amber-500/10" },
    { name: "Stripe", val: "$65B", x: 45, y: 15, isUser: false, color: "text-brand-purple bg-brand-purple/10" },
    { name: "Figma", val: "$20B", x: 75, y: 35, isUser: false, color: "text-brand-blue bg-brand-blue/10" },
    { name: startup.name, val: "$15M Est", x: 50, y: 65, isUser: true, color: "text-brand-cyan bg-brand-cyan/20 animate-pulse border border-brand-cyan" },
    { name: "Datadog", val: "$38B", x: 25, y: 80, isUser: false, color: "text-emerald-500 bg-emerald-500/10" },
    { name: "HashiCorp", val: "$6.4B", x: 80, y: 75, isUser: false, color: "text-rose-500 bg-rose-500/10" }
  ];

  // Investor Network Nodes
  const investorNodes = [
    { name: "Sequoia Capital", ticket: "$5M - $25M", focus: "Enterprise AI & DevTools", match: 98, x: 20, y: 35 },
    { name: "Andreessen Horowitz", ticket: "$8M - $50M", focus: "Infrastructure Software", match: 92, x: 50, y: 20 },
    { name: "Benchmark Capital", ticket: "$3M - $15M", focus: "Open Source Systems", match: 88, x: 80, y: 45 },
    { name: "Founders Fund", ticket: "$5M - $30M", focus: "DeepTech / Hard Problem Solving", match: 94, x: 35, y: 75 },
    { name: "Accel Partners", ticket: "$2M - $18M", focus: "SaaS Ecosystem Platforms", match: 85, x: 65, y: 80 }
  ];

  const [selectedStar, setSelectedStar] = useState<any>(galaxyStars[3]);
  const [selectedInvestor, setSelectedInvestor] = useState<any>(investorNodes[0]);

  return (
    <div id="galaxy-command-engine" className="space-y-8 font-sans">
      
      {/* Introduction Banner with Pulsing Orbs */}
      <div className="glass-panel p-6 rounded-3xl relative overflow-hidden border border-white/60">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-purple/10 rounded-full blur-[40px] pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-cyan/15 rounded-full blur-[40px] pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono font-bold text-brand-purple uppercase tracking-widest block mb-1">Wow Interactive Core</span>
            <h3 className="font-display font-black text-2xl text-slate-900 tracking-tight flex items-center gap-2">
              <Globe className="w-6 h-6 text-brand-purple animate-spin" style={{ animationDuration: "20s" }} />
              <span>GALAXY COMMAND & GROWTH HARNESS</span>
            </h3>
            <p className="text-slate-500 text-sm mt-2 max-w-2xl leading-relaxed">
              Explore dynamic multi-dimensional representations of your startup, scan active industry radars, evaluate VC match metrics, and simulate user scaling milestones with crystal glass dashboards.
            </p>
          </div>

          {/* AI Interactive Orb */}
          <div className="flex items-center space-x-3.5 bg-white/40 border border-slate-200/60 p-3 rounded-2xl shadow-sm self-start">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-purple to-brand-cyan relative flex items-center justify-center shadow-md shadow-brand-purple/20">
              <Cpu className="w-5 h-5 text-white" />
              <div className="absolute inset-[-3px] rounded-full border border-brand-purple/30 animate-ping" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-slate-800 block">AI ORB: ACTIVE</span>
              <span className="text-[9px] font-mono text-slate-400 block uppercase">Pulsing with telemetry</span>
            </div>
          </div>
        </div>
      </div>

      {/* Engine Switcher */}
      <div className="flex flex-wrap gap-2 pb-2">
        {[
          { id: "galaxy", label: "Startup Galaxy", desc: "Star coordinate map", icon: Star },
          { id: "radar", label: "AI Opportunity Radar", desc: "Trend signal scanner", icon: Compass },
          { id: "investors", label: "Investor Universe", desc: "Network alignment finder", icon: Landmark },
          { id: "timeline", label: "Journey Timeline", desc: "Seed to IPO progress", icon: Activity },
          { id: "simulator", label: "Growth Simulator", desc: "Live outcome calculation", icon: Sliders }
        ].map(engine => {
          const Icon = engine.icon;
          const isActive = activeEngine === engine.id;
          return (
            <button
              key={engine.id}
              onClick={() => setActiveEngine(engine.id as any)}
              className={`flex-1 min-w-[150px] text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                isActive 
                  ? "bg-slate-950 text-white border-slate-950 shadow-md" 
                  : "bg-white/50 hover:bg-white text-slate-600 hover:text-slate-900 border-slate-200/60 shadow-sm"
              }`}
            >
              <div className="flex items-center space-x-2 mb-1">
                <Icon className={`w-4 h-4 ${isActive ? "text-brand-cyan" : "text-brand-purple"}`} />
                <span className="text-xs font-bold font-display tracking-tight leading-none">{engine.label}</span>
              </div>
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block leading-none">{engine.desc}</span>
            </button>
          );
        })}
      </div>

      {/* Screen viewports */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Main Interactive sandbox viewport */}
        <div className="lg:col-span-8 rounded-3xl glass-panel p-6 border border-white/60 shadow-lg relative min-h-[420px] flex flex-col justify-between">
          <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent" />

          <AnimatePresence mode="wait">
            {activeEngine === "galaxy" && (
              <motion.div
                key="galaxy"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="relative flex-grow flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-display font-extrabold text-base text-slate-950 flex items-center space-x-2">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                    <span>STARTUP GALAXY (VALUATION ORBITS)</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Visualizing multi-billion dollar companies as major stars. Click any coordinate star to inspect its seed valuation parameters.
                  </p>
                </div>

                {/* Star coordinate canvas map */}
                <div className="w-full h-64 bg-slate-950/5 rounded-2xl border border-slate-150/60 mt-6 relative overflow-hidden bg-radial-gradient">
                  {/* Space Coordinate Grids */}
                  <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 border border-slate-200/20 pointer-events-none" />
                  
                  {galaxyStars.map((star, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.25 }}
                      onClick={() => setSelectedStar(star)}
                      className={`absolute w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all ${star.color}`}
                      style={{ left: `${star.x}%`, top: `${star.y}%` }}
                    >
                      <Star className={`w-4 h-4 ${star.isUser ? "text-brand-cyan fill-brand-cyan" : "text-slate-800 hover:text-slate-950"}`} />
                    </motion.button>
                  ))}

                  {/* Dynamic Laser Line linking to User's Star */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line 
                      x1="50%" 
                      y1="65%" 
                      x2={`${selectedStar?.x}%`} 
                      y2={`${selectedStar?.y}%`} 
                      stroke="#0891B2" 
                      strokeWidth="1" 
                      strokeDasharray="4 4"
                      className="animate-pulse"
                    />
                  </svg>
                </div>

                <div className="text-[10px] font-mono text-slate-400 pt-4 flex justify-between">
                  <span>Coordinates: Galactic Quadrant Sigma-7</span>
                  <span>Active Selection: <span className="font-bold text-slate-800">{selectedStar?.name}</span></span>
                </div>
              </motion.div>
            )}

            {activeEngine === "radar" && (
              <motion.div
                key="radar"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative flex-grow flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-display font-extrabold text-base text-slate-950 flex items-center space-x-2">
                    <Compass className="w-5 h-5 text-brand-purple animate-pulse" />
                    <span>AI OPPORTUNITY RADAR (CONCENTRIC SWEEPER)</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Continuous sweep scanning active industry trends and competitive telemetry vectors live.
                  </p>
                </div>

                {/* Radar sweep animation area */}
                <div className="w-full h-64 bg-slate-950/90 rounded-2xl border border-white/10 mt-6 relative overflow-hidden flex items-center justify-center">
                  {/* Concentric rings */}
                  <div className="w-48 h-48 border border-brand-cyan/20 rounded-full absolute flex items-center justify-center">
                    <div className="w-32 h-32 border border-brand-cyan/30 rounded-full flex items-center justify-center">
                      <div className="w-16 h-16 border border-brand-cyan/40 rounded-full flex items-center justify-center" />
                    </div>
                  </div>

                  {/* Sweep line */}
                  <div className="w-24 h-24 origin-bottom-right absolute right-[50%] bottom-[50%] bg-gradient-to-tr from-brand-cyan/20 to-transparent rounded-tr-full animate-spin" style={{ animationDuration: "6s" }} />

                  {/* Simulated scanning signals */}
                  <div className="absolute top-[20%] left-[30%] flex flex-col items-center">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping absolute" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[7px] font-mono text-emerald-400 mt-1 uppercase">Predictive Logs</span>
                  </div>

                  <div className="absolute bottom-[25%] right-[25%] flex flex-col items-center">
                    <span className="w-2 h-2 rounded-full bg-brand-cyan/30 animate-ping absolute" />
                    <span className="w-2 h-2 rounded-full bg-brand-cyan" />
                    <span className="text-[7px] font-mono text-brand-cyan mt-1 uppercase">Self-Healing SRE</span>
                  </div>

                  {/* Central Core Signal */}
                  <span className="w-3 h-3 rounded-full bg-brand-purple relative z-10" />
                </div>

                <div className="text-[10px] font-mono text-slate-400 pt-4 flex justify-between">
                  <span>Frequency: 840Ghz Neural Sweep</span>
                  <span>Sweep Status: <span className="text-emerald-500 font-bold">Continuous Sweep</span></span>
                </div>
              </motion.div>
            )}

            {activeEngine === "investors" && (
              <motion.div
                key="investors"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative flex-grow flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-display font-extrabold text-base text-slate-950 flex items-center space-x-2">
                    <Landmark className="w-5 h-5 text-brand-blue" />
                    <span>INVESTOR UNIVERSE (MATCH NETWORK)</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Evaluate premier venture firms. Click any node to check average investment size and strategic match scores.
                  </p>
                </div>

                <div className="w-full h-64 bg-slate-50 rounded-2xl border border-slate-200/60 mt-6 relative overflow-hidden">
                  {/* Network line links */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    {investorNodes.map((n, i) => (
                      <line
                        key={i}
                        x1="50%"
                        y1="50%"
                        x2={`${n.x}%`}
                        y2={`${n.y}%`}
                        stroke="rgba(37,99,235,0.15)"
                        strokeWidth="1.5"
                      />
                    ))}
                  </svg>

                  {/* Central User Node */}
                  <div className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-brand-cyan/20 border-2 border-brand-cyan flex items-center justify-center shadow-lg">
                    <span className="text-[9px] font-mono font-bold text-slate-900">{startup.name.substring(0, 3)}</span>
                  </div>

                  {investorNodes.map((node, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.15 }}
                      onClick={() => setSelectedInvestor(node)}
                      className={`absolute w-10 h-10 rounded-full flex items-center justify-center cursor-pointer border shadow-sm ${
                        selectedInvestor?.name === node.name
                          ? "bg-brand-blue border-brand-blue text-white"
                          : "bg-white border-slate-200 text-slate-600"
                      }`}
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    >
                      <Landmark className="w-4 h-4" />
                    </motion.button>
                  ))}
                </div>

                <div className="text-[10px] font-mono text-slate-400 pt-4 flex justify-between">
                  <span>Network Nodes: 5 Premier Leads Mapped</span>
                  <span>Selected Node: <span className="font-bold text-slate-800">{selectedInvestor?.name}</span></span>
                </div>
              </motion.div>
            )}

            {activeEngine === "timeline" && (
              <motion.div
                key="timeline"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative flex-grow flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-display font-extrabold text-base text-slate-950 flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-brand-purple" />
                    <span>FOUNDER JOURNEY TIMELINE (CONCEPTS TO UNICORN)</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    An interactive path displaying your startup milestones from primary idea formulation up to IPO bell ringing.
                  </p>
                </div>

                <div className="w-full py-8 mt-6 space-y-6 flex flex-col justify-center">
                  <div className="relative flex items-center justify-between w-full px-4">
                    {/* Background track line */}
                    <div className="absolute left-6 right-6 h-1 bg-slate-200 z-0" />
                    <div className="absolute left-6 h-1 bg-gradient-to-r from-brand-purple to-brand-cyan z-0" style={{ width: "60%" }} />

                    {[
                      { step: "01", name: "Idea Feasibility", status: "complete" },
                      { step: "02", name: "Competitor Radar", status: "complete" },
                      { step: "03", name: "Pitch Studio", status: "active" },
                      { step: "04", name: "Seed Investment", status: "todo" },
                      { step: "05", name: "Unicorn IPO", status: "todo" }
                    ].map((item, idx) => (
                      <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-bold border transition-all ${
                          item.status === "complete"
                            ? "bg-gradient-to-tr from-brand-purple to-brand-blue text-white border-transparent"
                            : item.status === "active"
                            ? "bg-brand-cyan border-brand-cyan text-white animate-pulse"
                            : "bg-white border-slate-200 text-slate-400"
                        }`}>
                          {item.step}
                        </div>
                        <span className="text-[10px] font-bold text-slate-800 mt-2 block max-w-[80px] leading-tight">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-[10px] font-mono text-slate-400 pt-4 flex justify-between">
                  <span>Journey Progress: Phase 3 of 5</span>
                  <span>Next Venture Task: <span className="text-brand-purple font-bold">Compile Pitch Deck Studio</span></span>
                </div>
              </motion.div>
            )}

            {activeEngine === "simulator" && (
              <motion.div
                key="simulator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative flex-grow flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-display font-extrabold text-base text-slate-950 flex items-center space-x-2">
                    <Sliders className="w-5 h-5 text-brand-purple" />
                    <span>GROWTH SIMULATOR (MULTIPLIER METRICS)</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Tune sliders to calculate live Monthly Recurring Revenue (MRR), viral multiplier metrics, and valuation trajectory.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Sliders Side */}
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-600">Subscription Price / Seat</span>
                        <span className="font-mono font-bold text-slate-900">${price}/mo</span>
                      </div>
                      <input 
                        type="range" 
                        min="9" 
                        max="299" 
                        value={price}
                        onChange={(e) => setPrice(Number(e.target.value))}
                        className="w-full accent-brand-purple cursor-pointer h-1 bg-slate-200 rounded-full appearance-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-600">Paid Monthly Users</span>
                        <span className="font-mono font-bold text-slate-900">{users}</span>
                      </div>
                      <input 
                        type="range" 
                        min="10" 
                        max="10000" 
                        value={users}
                        onChange={(e) => setUsers(Number(e.target.value))}
                        className="w-full accent-brand-blue cursor-pointer h-1 bg-slate-200 rounded-full appearance-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-600">Viral Growth K-Factor</span>
                        <span className="font-mono font-bold text-slate-900">{viralK}x</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="3" 
                        step="0.1"
                        value={viralK}
                        onChange={(e) => setViralK(Number(e.target.value))}
                        className="w-full accent-brand-cyan cursor-pointer h-1 bg-slate-200 rounded-full appearance-none"
                      />
                    </div>
                  </div>

                  {/* Calculations Output Side */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-150 flex flex-col justify-between space-y-3">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">MRR Forecast</span>
                      <span className="text-sm font-bold text-slate-900">${calculatedMRR.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Viral Growth Boost</span>
                      <span className="text-xs font-bold text-emerald-500">+{viralBoost} users/mo</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Estimated Valuation</span>
                      <span className="text-sm font-black text-brand-purple">${estimatedValuation.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Months to Unicorn</span>
                      <span className="text-xs font-bold text-brand-blue">{monthsToUnicorn} Months</span>
                    </div>
                  </div>
                </div>

                <div className="text-[10px] font-mono text-slate-400 pt-4 flex justify-between">
                  <span>Growth Index: Exponential Core Multiplexer</span>
                  <span>Calculation Engine: <span className="text-brand-purple font-bold">Standard SaaS 22x Multiple</span></span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Interactive informational intelligence cards */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Intelligence Profile Card */}
          <div className="glass-panel p-5 rounded-3xl border border-white/60 shadow-md">
            <h4 className="font-display font-extrabold text-sm text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-purple animate-spin" style={{ animationDuration: "10s" }} />
              <span>Telemetry Matrix</span>
            </h4>

            {activeEngine === "galaxy" && (
              <div className="space-y-4">
                <div className="space-y-1 bg-white/40 p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block">Startup Name</span>
                  <span className="text-xs font-bold text-slate-800">{selectedStar?.name}</span>
                </div>
                <div className="space-y-1 bg-white/40 p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block">Valuation Scale</span>
                  <span className="text-xs font-bold text-brand-purple">{selectedStar?.val}</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Startups with high-growth multipliers are visualized in higher coordinates. Hovering on any coordinates provides direct valuation insights for comparison models.
                </p>
              </div>
            )}

            {activeEngine === "radar" && (
              <div className="space-y-4">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block">Real-time Scanner Logs</span>
                <div className="space-y-2">
                  {radarLogs.map((log, lIdx) => (
                    <div key={lIdx} className="p-2.5 rounded-xl bg-slate-950 text-[10px] font-mono text-emerald-400 leading-normal">
                      &gt; {log}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Opportunity scans help you bypass direct competition and identify massive market gaps with zero pricing resistance.
                </p>
              </div>
            )}

            {activeEngine === "investors" && (
              <div className="space-y-4">
                <div className="bg-white/40 p-3.5 rounded-2xl border border-slate-100 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-900">{selectedInvestor?.name}</span>
                    <span className="text-[9px] bg-brand-blue/10 text-brand-blue px-1.5 py-0.5 rounded font-mono font-bold">{selectedInvestor?.match}% Match</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] pt-1">
                    <div>
                      <span className="text-slate-400 block font-mono">Ticket Size</span>
                      <span className="font-medium text-slate-700">{selectedInvestor?.ticket}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-mono">Investment Focus</span>
                      <span className="font-medium text-slate-700 truncate block">{selectedInvestor?.focus}</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  These premier institutional funds represent active leading investors seeking startups in the developer-automation and enterprise cloud SaaS space.
                </p>
              </div>
            )}

            {activeEngine === "timeline" && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-white/40 border border-slate-150 space-y-2">
                  <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block">Active Phase Detail</span>
                  <span className="text-xs font-bold text-slate-800 block">Phase 3: Pitch Deck Studio Setup</span>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    You've successfully validated your business feasibility metrics. Next, compile a detailed 12-slide Pitch Deck to unlock investor discovery outreach logs.
                  </p>
                </div>
              </div>
            )}

            {activeEngine === "simulator" && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-brand-purple/5 to-brand-blue/5 border border-purple-100/40 text-center space-y-1">
                  <span className="text-[10px] font-mono font-bold text-brand-purple uppercase tracking-widest block">Valuation Prediction</span>
                  <span className="text-lg font-black text-slate-900">${estimatedValuation.toLocaleString()}</span>
                  <span className="text-[10px] text-slate-400 block leading-none">Estimated base venture ARR multiple</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  By adjusting variables, you can see how minor changes in seat price and viral loops can accelerate your unicorn path and decrease funding dependence.
                </p>
              </div>
            )}
          </div>

          {/* Luxury Highlights Widget */}
          <div className="glass-panel p-5 rounded-3xl border border-white/60 shadow-md relative overflow-hidden bg-gradient-to-tr from-amber-500/5 to-transparent">
            <span className="text-[8px] font-mono font-bold text-amber-600 uppercase tracking-widest block mb-1">Luxury Tip</span>
            <span className="text-xs font-bold text-slate-900 block mb-1">Accelerate Scaling Velocity</span>
            <p className="text-xs text-slate-500 leading-relaxed">
              We recommend setting up your Pricing Tiers utilizing the **Revenue Model** tab to automatically populate cashflow parameters in your pitch deck.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
