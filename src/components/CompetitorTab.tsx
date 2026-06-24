import React, { useState } from "react";
import { CompetitorResult, StartupInput } from "../types";
import { Shield, Sparkles, AlertTriangle, Target, Users, HelpCircle, LayoutGrid } from "lucide-react";

interface CompetitorTabProps {
  startup: StartupInput;
  result: CompetitorResult | null;
  onAnalyze: () => void;
  loading: boolean;
}

export function CompetitorTab({ startup, result, onAnalyze, loading }: CompetitorTabProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-brand-blue/10 rounded-full blur-[40px] pointer-events-none" />
        <h3 className="font-display font-black text-xl text-white flex items-center space-x-2">
          <Target className="w-5 h-5 text-brand-blue" />
          <span>COMPETITOR MATRIX & GAP ENGINE</span>
        </h3>
        <p className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-widest leading-none">
          Map structural gaps and position your startup for dominance
        </p>
        <p className="text-gray-400 text-sm mt-3 max-w-3xl leading-relaxed">
          The engine automatically scans digital registries to detect direct, indirect, and newly emerging competitors, generating strategic positioning grids to expose underserved niches.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Positioning Map Card */}
        <div className="lg:col-span-1 glass-panel p-6 rounded-2xl border border-white/5 h-fit flex flex-col justify-between">
          <div>
            <h4 className="font-display font-bold text-base text-white mb-2 flex items-center space-x-2">
              <LayoutGrid className="w-4 h-4 text-brand-cyan" />
              <span>Positioning Radar</span>
            </h4>
            <p className="text-xs text-gray-400 mb-6 font-light leading-relaxed">
              Hover over node coordinates to observe pricing vs feature maturity ratios. Perfect sweet-spots remain lower-cost and high-utility (upper left).
            </p>

            {result ? (
              <div className="relative aspect-square w-full bg-white/2 rounded-xl p-4 border border-white/5 flex flex-col justify-between mb-4">
                {/* 2-Axis Coordinate Chart represented by responsive SVG */}
                <div className="absolute inset-4 border-l border-b border-white/10 z-0">
                  {/* Grid Lines */}
                  <div className="absolute left-[33%] top-0 bottom-0 border-l border-dashed border-white/5" />
                  <div className="absolute left-[66%] top-0 bottom-0 border-l border-dashed border-white/5" />
                  <div className="absolute top-[33%] left-0 right-0 border-b border-dashed border-white/5" />
                  <div className="absolute top-[66%] left-0 right-0 border-b border-dashed border-white/5" />
                </div>

                <svg viewBox="0 0 100 100" className="w-full h-full relative z-10 overflow-visible">
                  {/* Axis Labels */}
                  <text x="50" y="103" fontSize="4.5" fontFamily="monospace" fill="#9CA3AF" textAnchor="middle">PRICING SCALE →</text>
                  <text x="-50" y="-3" fontSize="4.5" fontFamily="monospace" fill="#9CA3AF" textAnchor="middle" transform="rotate(-90)">FEATURE DEPTH →</text>

                  {/* Draw Nodes */}
                  {result.marketPositioningCoordinates.map((coord, idx) => {
                    const isUs = idx === 0;
                    // SVG coordinates map: X = priceScale, Y = 100 - featureScale (since Y is inverted in SVG)
                    const cx = 10 + (coord.priceScale * 0.8);
                    const cy = 90 - (coord.featureScale * 0.8);

                    return (
                      <g 
                        key={idx} 
                        className="cursor-pointer group"
                        onMouseEnter={() => setHoveredNode(coord.name)}
                        onMouseLeave={() => setHoveredNode(null)}
                      >
                        {/* Shimmer glowing pulse for Us */}
                        {isUs && (
                          <circle cx={cx} cy={cy} r="6" fill="none" stroke="#8B5CF6" strokeWidth="0.5" className="animate-ping" style={{ transformOrigin: `${cx}px ${cy}px` }} opacity="0.4" />
                        )}
                        <circle cx={cx} cy={cy} r={isUs ? "3.5" : "2.5"} fill={isUs ? "#8B5CF6" : "#3B82F6"} stroke={isUs ? "#FFFFFF" : "none"} strokeWidth="0.5" />
                        
                        {/* Hover Text Labels */}
                        <text 
                          x={cx} 
                          y={cy - 4} 
                          fontSize="3.5" 
                          fontFamily="sans-serif" 
                          fontWeight={isUs ? "bold" : "normal"} 
                          fill={isUs ? "#C084FC" : hoveredNode === coord.name ? "#FFFFFF" : "#9CA3AF"} 
                          textAnchor="middle"
                        >
                          {coord.name === startup.name ? "US" : coord.name.split(" ")[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Legend Display */}
                <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-2 text-[10px] font-mono text-gray-400">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-purple" />
                    <span>{startup.name} (Us)</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-blue" />
                    <span>Competitors</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="aspect-square w-full rounded-xl bg-white/2 border border-white/5 flex items-center justify-center text-center p-6 text-xs text-gray-500 font-mono mb-4">
                No active radar coordinates
              </div>
            )}
          </div>

          <button 
            onClick={onAnalyze}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono tracking-widest uppercase hover:bg-white/10 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? "SCANNING SECTOR COGNITION..." : "RE-MAP SECTOR MATRIX"}
          </button>
        </div>

        {/* Detailed Competitors Cards List */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <>
              {/* Direct Competitor Cards */}
              <div className="space-y-4">
                <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block">DIRECT RIVALS (IMMEDIATE TARGETS)</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.directCompetitors.map((comp, idx) => (
                    <div key={idx} className="glass-panel p-5 rounded-xl border border-white/5 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-[4px] h-full bg-brand-blue" />
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-display font-bold text-base text-white">{comp.name}</span>
                        <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-mono text-brand-blue">{comp.marketShare} Share</span>
                      </div>
                      
                      <div className="space-y-2 mt-4 text-xs">
                        <div>
                          <span className="text-emerald-400 font-semibold">Strengths:</span>
                          <p className="text-gray-400 font-light mt-0.5">{comp.strengths}</p>
                        </div>
                        <div>
                          <span className="text-red-400 font-semibold">Weaknesses:</span>
                          <p className="text-gray-400 font-light mt-0.5">{comp.weaknesses}</p>
                        </div>
                        <div className="pt-2 border-t border-white/5 text-[10px] font-mono text-gray-500">
                          <span>Pricing model: {comp.pricing}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emerging Threat Indicators */}
              {result.emergingCompetitors && result.emergingCompetitors.length > 0 && (
                <div className="space-y-3">
                  <span className="text-xs font-mono text-brand-purple uppercase tracking-wider block">EMERGING DISRUPTIONS (RADAR SCREEN)</span>
                  {result.emergingCompetitors.map((comp, idx) => (
                    <div key={idx} className="glass-panel p-4 rounded-xl border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center">
                      <div>
                        <span className="font-display font-bold text-sm text-white">{comp.name}</span>
                        <p className="text-xs text-gray-400 mt-1 font-light max-w-xl">
                          <span className="text-brand-purple font-semibold">Edge:</span> {comp.strengths} • <span className="text-gray-500">Weakness:</span> {comp.weaknesses}
                        </p>
                      </div>
                      <span className={`mt-2 md:mt-0 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase border ${
                        comp.threatLevel === "High" ? "bg-red-500/10 border-red-500/30 text-red-400" : "bg-amber-500/10 border-amber-500/30 text-amber-400"
                      }`}>
                        Threat: {comp.threatLevel || "Medium"}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Strategic Position Statement */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-panel p-5 rounded-xl border border-white/5">
                  <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-2">FOUND MARKET GAPS</span>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">{result.gapAnalysis}</p>
                </div>
                <div className="glass-panel p-5 rounded-xl border border-white/5">
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-2">RECOMMENDED STRATEGY</span>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">{result.positioningStrategy}</p>
                </div>
              </div>

              {/* Feature Matrix Table */}
              <div className="glass-panel rounded-xl border border-white/5 overflow-hidden">
                <div className="px-5 py-4 border-b border-white/5 flex justify-between items-center bg-white/2">
                  <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider">Feature Comparison Matrix</span>
                  <span className="text-[10px] text-gray-500 font-mono">AUTONOMOUSLY COMPILED</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-white/5 bg-white/1 font-mono text-gray-400 text-[10px] uppercase">
                        <th className="py-3 px-5 font-semibold">Core Capability</th>
                        <th className="py-3 px-5 font-bold text-brand-purple text-center">Our Startup</th>
                        <th className="py-3 px-5 text-center">Direct Rival 1</th>
                        <th className="py-3 px-5 text-center">Direct Rival 2</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-light text-gray-300">
                      {result.featureMatrix.map((item, idx) => (
                        <tr key={idx} className="hover:bg-white/1 transition-colors">
                          <td className="py-3 px-5 font-medium text-white">{item.featureName}</td>
                          <td className="py-3 px-5 text-center font-bold text-emerald-400">{item.us}</td>
                          <td className="py-3 px-5 text-center text-gray-400">{item.direct1}</td>
                          <td className="py-3 px-5 text-center text-gray-400">{item.direct2}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="glass-panel p-12 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                <HelpCircle className="w-6 h-6 text-gray-500" />
              </div>
              <span className="font-display font-semibold text-white">No active competitive mapping</span>
              <p className="text-xs text-gray-400 max-w-sm mt-1 mb-6">
                Connect your workspace metrics or execute the scanning protocol below to capture competitive intelligence.
              </p>
              <button 
                onClick={onAnalyze}
                className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono hover:bg-white/10 transition-colors cursor-pointer"
              >
                DEPLOY COMPILER
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
