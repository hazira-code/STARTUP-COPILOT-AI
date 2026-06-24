import React, { useState } from "react";
import { MarketResult } from "../types";
import { HelpCircle, Layers, Activity, Users, Globe, Play, Sparkles } from "lucide-react";

interface MarketTabProps {
  result: MarketResult | null;
  onExplore: () => void;
  loading: boolean;
}

export function MarketTab({ result, onExplore, loading }: MarketTabProps) {
  const [activeSegment, setActiveSegment] = useState<"tam" | "sam" | "som">("som");

  const formatNumber = (num: number) => {
    if (num >= 1000) return `$${(num / 1000).toFixed(1)}B`;
    return `$${num}M`;
  };

  return (
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-brand-cyan/10 rounded-full blur-[40px] pointer-events-none" />
        <h3 className="font-display font-black text-xl text-white flex items-center space-x-2">
          <Layers className="w-5 h-5 text-brand-cyan" />
          <span>MARKET SIZING & PERSONA EXPLORER</span>
        </h3>
        <p className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-widest leading-none">
          Verify demographic scale and target user specifications
        </p>
        <p className="text-gray-400 text-sm mt-3 max-w-3xl leading-relaxed">
          The engine compiles deep demographic spend data to calculate your TAM, SAM, and SOM targets, matching those sizing profiles with specific high-fidelity customer personas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Concentric Sizing Sizer */}
        <div className="lg:col-span-1 glass-panel p-6 rounded-2xl border border-white/5 h-fit flex flex-col justify-between">
          <div>
            <h4 className="font-display font-bold text-base text-white mb-2 flex items-center space-x-2">
              <Globe className="w-4 h-4 text-brand-cyan" />
              <span>Concentric Market Sizing</span>
            </h4>
            <p className="text-xs text-gray-400 mb-6 font-light leading-relaxed">
              Click on the ring segments below to display the specific methodologies and logic utilized to calculate each market scope.
            </p>

            {result ? (
              <div className="space-y-6">
                <div className="relative aspect-video w-full bg-white/2 rounded-xl border border-white/5 flex items-center justify-center p-2">
                  {/* concentric ring SVG visualizer */}
                  <svg viewBox="0 0 100 60" className="w-full h-full overflow-visible">
                    {/* TAM Circle (Outer) */}
                    <circle 
                      cx="50" 
                      cy="30" 
                      r="26" 
                      fill="none" 
                      stroke="#06B6D4" 
                      strokeWidth={activeSegment === "tam" ? "3.5" : "1.5"} 
                      className="cursor-pointer transition-all"
                      opacity={activeSegment === "tam" ? "1" : "0.35"}
                      onClick={() => setActiveSegment("tam")}
                    />
                    <text x="50" y="7" fontSize="2.5" fontFamily="monospace" fill="#06B6D4" textAnchor="middle" opacity={activeSegment === "tam" ? "1" : "0.5"}>
                      TAM: {formatNumber(result.tam)}
                    </text>

                    {/* SAM Circle (Middle) */}
                    <circle 
                      cx="50" 
                      cy="30" 
                      r="18" 
                      fill="none" 
                      stroke="#3B82F6" 
                      strokeWidth={activeSegment === "sam" ? "3.5" : "1.5"} 
                      className="cursor-pointer transition-all"
                      opacity={activeSegment === "sam" ? "1" : "0.35"}
                      onClick={() => setActiveSegment("sam")}
                    />
                    <text x="50" y="16" fontSize="2.5" fontFamily="monospace" fill="#3B82F6" textAnchor="middle" opacity={activeSegment === "sam" ? "1" : "0.5"}>
                      SAM: {formatNumber(result.sam)}
                    </text>

                    {/* SOM Circle (Inner) */}
                    <circle 
                      cx="50" 
                      cy="30" 
                      r="10" 
                      fill="none" 
                      stroke="#8B5CF6" 
                      strokeWidth={activeSegment === "som" ? "3.5" : "1.5"} 
                      className="cursor-pointer transition-all"
                      opacity={activeSegment === "som" ? "1" : "0.35"}
                      onClick={() => setActiveSegment("som")}
                    />
                    <text x="50" y="32" fontSize="2.5" fontFamily="monospace" fill="#8B5CF6" textAnchor="middle" opacity={activeSegment === "som" ? "1" : "0.5"}>
                      SOM: {formatNumber(result.som)}
                    </text>
                  </svg>
                </div>

                {/* Sizing Details Card */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-xs">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono text-[10px] uppercase font-bold text-gray-400">Selected Scope:</span>
                    <span className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded font-bold ${
                      activeSegment === "tam" ? "bg-cyan-500/10 text-cyan-400" : activeSegment === "sam" ? "bg-blue-500/10 text-blue-400" : "bg-purple-500/10 text-purple-400"
                    }`}>
                      {activeSegment.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-xl font-display font-black text-white mb-2">
                    {activeSegment === "tam" ? formatNumber(result.tam) : activeSegment === "sam" ? formatNumber(result.sam) : formatNumber(result.som)}
                  </div>
                  <p className="text-gray-400 leading-relaxed font-light">
                    {activeSegment === "tam" ? result.tamExplanation : activeSegment === "sam" ? result.samExplanation : result.somExplanation}
                  </p>
                </div>
              </div>
            ) : (
              <div className="aspect-video w-full rounded-xl bg-white/2 border border-white/5 flex items-center justify-center text-center p-6 text-xs text-gray-500 font-mono mb-4">
                No active sizing vectors
              </div>
            )}
          </div>

          <button 
            onClick={onExplore}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono tracking-widest uppercase hover:bg-white/10 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer mt-4"
          >
            {loading ? "PARSING GLOBAL TELEMETRY..." : "REFRESH MARKET DATA"}
          </button>
        </div>

        {/* Detailed trends and Buyer Personas list */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <>
              {/* Trends Card */}
              <div className="glass-panel p-5 rounded-xl border border-white/5">
                <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block mb-3">SECTOR MACRO-TREND LOGS</span>
                <div className="space-y-2.5">
                  {result.industryTrends.map((trend, idx) => (
                    <div key={idx} className="flex items-start space-x-3 text-xs text-gray-300 leading-relaxed">
                      <span className="text-brand-cyan font-semibold">0{idx + 1}.</span>
                      <p className="font-light">{trend}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* User Pain Points Card */}
              <div className="glass-panel p-5 rounded-xl border border-white/5">
                <span className="text-xs font-mono text-brand-purple uppercase tracking-wider block mb-3">DETECTED CUSTOMER COGNITIVE FRICTIONS</span>
                <div className="space-y-2.5">
                  {result.painPoints.map((point, idx) => (
                    <div key={idx} className="flex items-start space-x-3 text-xs text-gray-300 leading-relaxed">
                      <span className="text-brand-purple text-xs font-mono">▲</span>
                      <p className="font-light">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Persona Cards Grid */}
              <div className="space-y-4">
                <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block">TARGET BUYER PERSONAS</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.customerPersonas.map((pers, idx) => (
                    <div key={idx} className="glass-panel p-5 rounded-xl border border-white/5 relative overflow-hidden">
                      <div className="flex items-center space-x-3 border-b border-white/5 pb-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                          <Users className="w-4 h-4 text-brand-blue" />
                        </div>
                        <div>
                          <span className="font-display font-bold text-sm text-white block">{pers.title}</span>
                          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wide">TARGET SEGMENT PROFILE</span>
                        </div>
                      </div>
                      
                      <p className="text-xs text-gray-400 font-light leading-relaxed mb-4">{pers.description}</p>
                      
                      <div className="space-y-3">
                        <div>
                          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block mb-1">Critical Goals</span>
                          <ul className="space-y-1">
                            {pers.goals.map((goal, gidx) => (
                              <li key={gidx} className="text-[11px] text-gray-300 flex items-start space-x-1.5 leading-relaxed font-light">
                                <span className="text-emerald-400">✓</span>
                                <span>{goal}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <span className="text-[10px] font-mono text-red-400 uppercase tracking-wider block mb-1">Primary Frustrations</span>
                          <ul className="space-y-1">
                            {pers.frustrations.map((frust, fidx) => (
                              <li key={fidx} className="text-[11px] text-gray-300 flex items-start space-x-1.5 leading-relaxed font-light">
                                <span className="text-red-400">✕</span>
                                <span>{frust}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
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
              <span className="font-display font-semibold text-white">No active demographic sizing</span>
              <p className="text-xs text-gray-400 max-w-sm mt-1 mb-6">
                Query the demographic registries to compile total size calculations and customer personas.
              </p>
              <button 
                onClick={onExplore}
                className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono hover:bg-white/10 transition-colors cursor-pointer"
              >
                COMPILE SIZING DATA
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
