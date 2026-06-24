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
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-brand-purple/10 rounded-full blur-[40px] pointer-events-none" />
        <h3 className="font-display font-black text-xl text-white flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-brand-purple" />
          <span>AI IDEA VALIDATION ENGINE</span>
        </h3>
        <p className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-widest leading-none">
          Evaluate venture feasibility via deep multi-variable reasoning
        </p>
        <p className="text-gray-400 text-sm mt-3 max-w-3xl leading-relaxed">
          Define your startup idea, target audience, and localized operational constraints below. Our engine will cross-reference current market trends and provide venture readiness profiles instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form Card */}
        <div className="lg:col-span-1 glass-panel p-6 rounded-2xl border border-white/5 h-fit">
          <h4 className="font-display font-bold text-base text-white mb-4 flex items-center space-x-2">
            <Activity className="w-4 h-4 text-brand-cyan" />
            <span>Venture Definition</span>
          </h4>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Startup Name</label>
              <input 
                type="text" 
                required
                placeholder="e.g. AetherOps AI"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Elevator Description</label>
              <textarea 
                rows={3}
                required
                placeholder="Explain what the product actively executes..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Industry Sector</label>
                <select 
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all"
                >
                  <option className="bg-gray-900" value="AI & Automation">AI & Automation</option>
                  <option className="bg-gray-900" value="SaaS & Developer Tools">SaaS & Developer Tools</option>
                  <option className="bg-gray-900" value="FinTech">FinTech</option>
                  <option className="bg-gray-900" value="HealthTech">HealthTech</option>
                  <option className="bg-gray-900" value="EdTech">EdTech</option>
                  <option className="bg-gray-900" value="Web3 & Decentralized Web">Web3 & Decentralized Web</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Core Region</label>
                <select 
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all"
                >
                  <option className="bg-gray-900" value="North America">North America</option>
                  <option className="bg-gray-900" value="Europe">Europe</option>
                  <option className="bg-gray-900" value="Asia-Pacific">Asia-Pacific</option>
                  <option className="bg-gray-900" value="Global">Global</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Target Audience Segments</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Kubernetes Admins, SRE Leads"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Core Problem Addressed</label>
              <textarea 
                rows={2}
                required
                placeholder="e.g. SRE alert fatigue, long outage triages..."
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all resize-none"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan text-xs font-bold font-mono tracking-widest uppercase hover:opacity-95 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2 shadow-lg shadow-brand-purple/10"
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
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <>
              {/* Scorecard Widget Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { title: "Venture Score", score: result.validationScore, desc: "Demand validation", color: "from-brand-purple to-pink-500" },
                  { title: "Growth Index", score: result.growthScore, desc: "Market multiplier", color: "from-brand-blue to-brand-cyan" },
                  { title: "Market Fit Ratio", score: result.marketFitScore, desc: "Audience friction", color: "from-brand-cyan to-emerald-400" },
                  { title: "VC Readiness", score: result.fundingReadinessScore, desc: "Investability index", color: "from-purple-600 to-indigo-500" },
                ].map((item, idx) => (
                  <div key={idx} className="glass-panel p-4 rounded-xl border border-white/5 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    <span className="text-xs text-gray-400 block mb-1 font-sans">{item.title}</span>
                    <div className="relative inline-flex items-center justify-center my-2">
                      {/* Symmetrical simple progress gauge */}
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle cx="32" cy="32" r="26" stroke="rgba(255,255,255,0.04)" strokeWidth="4" fill="transparent" />
                        <circle cx="32" cy="32" r="26" stroke="url(#gradient-score)" strokeWidth="4" fill="transparent" 
                          strokeDasharray={163} strokeDashoffset={163 - (163 * item.score) / 100} strokeLinecap="round" />
                        <defs>
                          <linearGradient id="gradient-score" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#8B5CF6" />
                            <stop offset="100%" stop-color="#06B6D4" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <span className="absolute text-base font-display font-black text-white">{item.score}%</span>
                    </div>
                    <span className="text-[10px] text-gray-500 block font-mono uppercase tracking-wider">{item.desc}</span>
                  </div>
                ))}
              </div>

              {/* Feasibility Summary Text */}
              <div className="glass-panel p-5 rounded-xl border border-white/5">
                <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider">HOLOGRAPHIC EXECUTIVE BRIEFING</span>
                <p className="text-sm text-gray-300 mt-2.5 leading-relaxed font-light">
                  {result.feasibilityAnalysis}
                </p>
              </div>

              {/* SWOT Matrix Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Strengths */}
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 hover:border-emerald-500/20 transition-all">
                  <div className="flex items-center space-x-2 text-emerald-400 mb-3">
                    <Award className="w-4 h-4" />
                    <span className="font-display font-bold text-sm text-white">Venture Strengths</span>
                  </div>
                  <ul className="space-y-2">
                    {result.strengths.map((str, idx) => (
                      <li key={idx} className="text-xs text-gray-300 flex items-start space-x-2 leading-relaxed">
                        <span className="text-emerald-400 text-xs font-mono">✦</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 hover:border-amber-500/20 transition-all">
                  <div className="flex items-center space-x-2 text-amber-400 mb-3">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="font-display font-bold text-sm text-white">Structural Weaknesses</span>
                  </div>
                  <ul className="space-y-2">
                    {result.weaknesses.map((wk, idx) => (
                      <li key={idx} className="text-xs text-gray-300 flex items-start space-x-2 leading-relaxed">
                        <span className="text-amber-400 text-xs font-mono">▲</span>
                        <span>{wk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Opportunities */}
                <div className="p-4 rounded-xl bg-brand-purple/5 border border-brand-purple/10 hover:border-brand-purple/20 transition-all">
                  <div className="flex items-center space-x-2 text-brand-purple mb-3">
                    <ArrowUpRight className="w-4 h-4" />
                    <span className="font-display font-bold text-sm text-white">Market Opportunities</span>
                  </div>
                  <ul className="space-y-2">
                    {result.opportunities.map((op, idx) => (
                      <li key={idx} className="text-xs text-gray-300 flex items-start space-x-2 leading-relaxed">
                        <span className="text-brand-purple text-xs font-mono">◉</span>
                        <span>{op}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Risks */}
                <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 hover:border-red-500/20 transition-all">
                  <div className="flex items-center space-x-2 text-red-400 mb-3">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="font-display font-bold text-sm text-white">Strategic Risks</span>
                  </div>
                  <ul className="space-y-2">
                    {result.risks.map((rk, idx) => (
                      <li key={idx} className="text-xs text-gray-300 flex items-start space-x-2 leading-relaxed">
                        <span className="text-red-400 text-xs font-mono">■</span>
                        <span>{rk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommended Next Steps */}
              <div className="glass-panel p-5 rounded-xl border border-white/5">
                <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block mb-3">CRITICAL PROGRESS PATH</span>
                <div className="space-y-3">
                  {result.recommendedNextSteps.map((step, idx) => (
                    <div 
                      key={idx}
                      onClick={() => toggleStep(idx)}
                      className="flex items-start space-x-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer select-none"
                    >
                      {checkedSteps[idx] ? (
                        <CheckSquare className="w-4 h-4 text-brand-cyan flex-shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs ${checkedSteps[idx] ? "line-through text-gray-500" : "text-gray-300"}`}>
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="glass-panel p-12 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                <HelpCircle className="w-6 h-6 text-gray-500" />
              </div>
              <span className="font-display font-semibold text-white">No active analytical model found</span>
              <p className="text-xs text-gray-400 max-w-sm mt-1 mb-6">
                Fill out your venture parameters on the left panel to compile structured analysis report from Gemini.
              </p>
              <button 
                onClick={() => onValidate({ name, description, industry, targetAudience, problemStatement, region })}
                className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono hover:bg-white/10 transition-colors cursor-pointer"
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
