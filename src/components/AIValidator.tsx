import React, { useState } from "react";
import { ValidationResult, StartupInput } from "../types";
import { Sparkles, CheckSquare, Square, AlertTriangle, Play, HelpCircle, Activity, Heart, Award, ArrowUpRight } from "lucide-react";

interface AIValidatorProps {
  startup: StartupInput;
  result: ValidationResult | null;
  onValidate: (input: StartupInput) => void;
  loading: boolean;
}

export function AIValidator({ startup, result, onValidate, loading }: AIValidatorProps) {
  const [name, setName] = useState(startup.name);
  const [description, setDescription] = useState(startup.description);
  const [industry, setIndustry] = useState(startup.industry || "AI & Automation");
  const [targetAudience, setTargetAudience] = useState(startup.targetAudience);
  const [problemStatement, setProblemStatement] = useState(startup.problemStatement);
  const [region, setRegion] = useState(startup.region || "North America");
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onValidate({ name, description, industry, targetAudience, problemStatement, region });
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Introduction Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-white/10">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-brand-purple/10 rounded-full blur-[40px] pointer-events-none" />
        <h3 className="font-display font-black text-xl text-white flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-brand-purple animate-pulse" />
          <span>AI IDEA VALIDATION ENGINE</span>
        </h3>
        <p className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-widest leading-none font-bold">
          Evaluate venture feasibility via deep multi-variable reasoning
        </p>
        <p className="text-slate-300 text-sm mt-3 max-w-3xl leading-relaxed">
          Define your startup idea, target audience, and localized operational constraints below. Our engine will cross-reference current market trends and provide venture readiness profiles instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Form Card */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-2xl border border-white/10 h-fit shadow-md">
          <h4 className="font-display font-bold text-base text-white mb-4 flex items-center space-x-2">
            <Activity className="w-4 h-4 text-brand-cyan" />
            <span>Venture Definition</span>
          </h4>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Startup Name</label>
              <input 
                type="text" 
                required
                placeholder="e.g. AetherOps AI"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all shadow-inner"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Elevator Description</label>
              <textarea 
                rows={3}
                required
                placeholder="Explain what the product actively executes..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all resize-none shadow-inner"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Industry Sector</label>
                <select 
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all [&>option]:bg-slate-950 [&>option]:text-white"
                >
                  <option value="AI & Automation">AI & Automation</option>
                  <option value="SaaS & Developer Tools">SaaS & Developer Tools</option>
                  <option value="FinTech">FinTech</option>
                  <option value="HealthTech">HealthTech</option>
                  <option value="EdTech">EdTech</option>
                  <option value="Web3 & Decentralized Web">Web3 & Decentralized Web</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Core Region</label>
                <select 
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all [&>option]:bg-slate-950 [&>option]:text-white"
                >
                  <option value="North America">North America</option>
                  <option value="Europe">Europe</option>
                  <option value="Asia-Pacific">Asia-Pacific</option>
                  <option value="Global">Global</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Target Audience Segments</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Kubernetes Admins, SRE Leads"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all shadow-inner"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Core Problem Addressed</label>
              <textarea 
                rows={2}
                required
                placeholder="e.g. SRE alert fatigue, long outage triages..."
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all resize-none shadow-inner"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan text-xs font-bold font-mono tracking-widest text-white uppercase hover:opacity-95 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2 shadow-lg shadow-brand-purple/15"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>DECRYPTING MARKET SIGNS...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>ANALYZE WITH GEMINI</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results Overview */}
        <div className="lg:col-span-7 space-y-6">
          {result ? (
            <>
              {/* Scorecard Widget Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { title: "Venture Score", score: result.validationScore, desc: "Demand validation" },
                  { title: "Growth Index", score: result.growthScore, desc: "Market multiplier" },
                  { title: "Market Fit Ratio", score: result.marketFitScore, desc: "Audience friction" },
                  { title: "VC Readiness", score: result.fundingReadinessScore, desc: "Investability index" },
                ].map((item, idx) => (
                  <div key={idx} className="glass-panel p-4 rounded-xl border border-white/10 text-center relative overflow-hidden shadow-sm">
                    <span className="text-[10px] font-bold text-slate-400 block mb-1 font-sans">{item.title}</span>
                    <div className="relative inline-flex items-center justify-center my-2">
                      {/* Symmetrical simple progress gauge */}
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle cx="32" cy="32" r="26" stroke="rgba(255,255,255,0.06)" strokeWidth="4" fill="transparent" />
                        <circle cx="32" cy="32" r="26" stroke="url(#gradient-score)" strokeWidth="4" fill="transparent" 
                          strokeDasharray={163} strokeDashoffset={163 - (163 * item.score) / 100} strokeLinecap="round" />
                        <defs>
                          <linearGradient id="gradient-score" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#7C3AED" />
                            <stop offset="100%" stopColor="#0891B2" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <span className="absolute text-sm font-display font-black text-white">{item.score}%</span>
                    </div>
                    <span className="text-[9px] text-slate-500 block font-mono uppercase tracking-wider leading-none mt-1">{item.desc}</span>
                  </div>
                ))}
              </div>

              {/* Feasibility Summary Text */}
              <div className="glass-panel p-5 rounded-xl border border-white/10 shadow-sm">
                <span className="text-[10px] font-mono font-bold text-brand-cyan uppercase tracking-wider">HOLOGRAPHIC EXECUTIVE BRIEFING</span>
                <p className="text-sm text-slate-300 mt-2.5 leading-relaxed font-light">
                  {result.feasibilityAnalysis}
                </p>
              </div>

              {/* SWOT Matrix Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Strengths */}
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-900/40 hover:border-emerald-800 transition-all shadow-sm">
                  <div className="flex items-center space-x-2 text-emerald-400 mb-3">
                    <Award className="w-4 h-4" />
                    <span className="font-display font-bold text-sm text-white">Venture Strengths</span>
                  </div>
                  <ul className="space-y-2">
                    {result.strengths.map((str, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-start space-x-2 leading-relaxed">
                        <span className="text-emerald-400 text-xs font-mono">✦</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-900/40 hover:border-amber-800 transition-all shadow-sm">
                  <div className="flex items-center space-x-2 text-amber-400 mb-3">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="font-display font-bold text-sm text-white">Structural Weaknesses</span>
                  </div>
                  <ul className="space-y-2">
                    {result.weaknesses.map((wk, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-start space-x-2 leading-relaxed">
                        <span className="text-amber-400 text-xs font-mono">▲</span>
                        <span>{wk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Opportunities */}
                <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-900/40 hover:border-purple-800 transition-all shadow-sm">
                  <div className="flex items-center space-x-2 text-purple-400 mb-3">
                    <ArrowUpRight className="w-4 h-4" />
                    <span className="font-display font-bold text-sm text-white">Market Opportunities</span>
                  </div>
                  <ul className="space-y-2">
                    {result.opportunities.map((op, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-start space-x-2 leading-relaxed">
                        <span className="text-purple-400 text-xs font-mono">◉</span>
                        <span>{op}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Risks */}
                <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-900/40 hover:border-rose-800 transition-all shadow-sm">
                  <div className="flex items-center space-x-2 text-rose-400 mb-3">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="font-display font-bold text-sm text-white">Strategic Risks</span>
                  </div>
                  <ul className="space-y-2">
                    {result.risks.map((rk, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-start space-x-2 leading-relaxed">
                        <span className="text-rose-400 text-xs font-mono">■</span>
                        <span>{rk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommended Next Steps */}
              <div className="glass-panel p-5 rounded-xl border border-white/10 shadow-sm">
                <span className="text-[10px] font-mono font-bold text-brand-cyan uppercase tracking-wider block mb-3">CRITICAL PROGRESS PATH</span>
                <div className="space-y-3">
                  {result.recommendedNextSteps.map((step, idx) => (
                    <div 
                      key={idx}
                      onClick={() => toggleStep(idx)}
                      className="flex items-start space-x-3 p-3 rounded-xl bg-slate-950/40 border border-slate-800/80 hover:bg-slate-900/50 transition-colors cursor-pointer select-none"
                    >
                      {checkedSteps[idx] ? (
                        <CheckSquare className="w-4 h-4 text-brand-cyan flex-shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs ${checkedSteps[idx] ? "line-through text-slate-500" : "text-slate-300"}`}>
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="glass-panel p-12 rounded-xl border border-white/10 flex flex-col items-center justify-center text-center h-full min-h-[350px] shadow-sm">
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
                <HelpCircle className="w-6 h-6 text-slate-500 animate-bounce" />
              </div>
              <span className="font-display font-semibold text-white">No active analytical model found</span>
              <p className="text-xs text-slate-400 max-w-sm mt-1 mb-6">
                Fill out your venture parameters on the left panel to compile structured analysis report from Gemini.
              </p>
              <button 
                onClick={() => onValidate({ name, description, industry, targetAudience, problemStatement, region })}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-mono font-bold text-slate-300 transition-colors cursor-pointer"
              >
                COMPILE DEMO DATA
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
