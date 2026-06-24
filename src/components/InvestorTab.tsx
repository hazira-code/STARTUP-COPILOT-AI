import React, { useState } from "react";
import { InvestorResult } from "../types";
import { HelpCircle, Target, Shield, Heart, Sparkles, AlertCircle, Send, Check } from "lucide-react";

interface InvestorTabProps {
  result: InvestorResult | null;
  onExplore: () => void;
  loading: boolean;
}

export function InvestorTab({ result, onExplore, loading }: InvestorTabProps) {
  const [submittedPitches, setSubmittedPitches] = useState<Record<number, boolean>>({});
  const [pitchingIdx, setPitchingIdx] = useState<number | null>(null);

  const handleDepositPitch = (idx: number) => {
    setPitchingIdx(idx);
    setTimeout(() => {
      setSubmittedPitches(prev => ({ ...prev, [idx]: true }));
      setPitchingIdx(null);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-brand-purple/10 rounded-full blur-[40px] pointer-events-none" />
        <h3 className="font-display font-black text-xl text-white flex items-center space-x-2">
          <Target className="w-5 h-5 text-brand-purple" />
          <span>INVESTOR MATCHMAKER & DEPOSITIONS</span>
        </h3>
        <p className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-widest leading-none">
          Identify seed targets and parameterize capital investment ask
        </p>
        <p className="text-gray-400 text-sm mt-3 max-w-3xl leading-relaxed">
          The engine analyzes your sector metrics, region, and growth scale to pair your venture with seed funds, angel networks, or institutional investors currently allocating capital.
        </p>
      </div>

      {result ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Capital Ask configuration overview */}
          <div className="lg:col-span-1 glass-panel p-6 rounded-2xl border border-white/5 h-fit space-y-4">
            <h4 className="font-display font-bold text-base text-white mb-2 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-brand-cyan" />
              <span>Investment Ask</span>
            </h4>
            
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/2 border border-white/5">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">Recommended Seed Ask</span>
                <span className="text-2xl font-display font-black text-brand-cyan glow-cyan">{result.fundingAsk}</span>
              </div>

              <div className="space-y-3.5 text-xs text-gray-300">
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">Equity Dilution Play</span>
                  <p className="font-light">{result.equityDilutionExplanation}</p>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">Capital Deployment Strategy</span>
                  <p className="font-light">{result.capitalAllocation}</p>
                </div>
              </div>
            </div>

            <button 
              onClick={onExplore}
              disabled={loading}
              className="w-full py-3 mt-4 rounded-xl bg-white/5 border border-white/10 text-xs font-mono tracking-widest uppercase hover:bg-white/10 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer"
            >
              {loading ? "SEARCHING REGISTRIES..." : "RE-CALCULATE CAPITAL DEALS"}
            </button>
          </div>

          {/* Matched Investors rows list */}
          <div className="lg:col-span-2 space-y-6">
            <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block">ALIGNED VENTURE CAPITAL & ANGEL NETWORKS</span>

            <div className="space-y-4">
              {result.investorList.map((fund, idx) => {
                const isDeposited = submittedPitches[idx];
                const isPitching = pitchingIdx === idx;

                return (
                  <div key={idx} className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden group">
                    <div className="space-y-2 max-w-xl">
                      <div className="flex items-center space-x-2.5">
                        <span className="font-display font-black text-base text-white">{fund.name}</span>
                        <span className="px-2 py-0.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-[9px] font-mono font-bold text-brand-purple">
                          {fund.matchScore}% Alignment
                        </span>
                      </div>

                      <p className="text-xs text-gray-400 font-light leading-relaxed">
                        <span className="text-gray-300 font-semibold">Focus:</span> {fund.thesis}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="px-2 py-0.5 rounded bg-white/2 border border-white/5 text-[9px] font-mono text-gray-500">
                          Average Check: {fund.checkSize}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white/2 border border-white/5 text-[9px] font-mono text-gray-500">
                          Geography: {fund.region}
                        </span>
                      </div>
                    </div>

                    {/* Deposit simulated pitch button */}
                    <button 
                      onClick={() => !isDeposited && !isPitching && handleDepositPitch(idx)}
                      disabled={isDeposited || isPitching}
                      className={`px-4 py-2.5 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer flex-shrink-0 ${
                        isDeposited 
                          ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" 
                          : isPitching 
                            ? "bg-brand-purple/20 text-brand-purple animate-pulse" 
                            : "bg-white/5 hover:bg-white/10 border border-white/10 text-white"
                      }`}
                    >
                      {isDeposited ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>PITCH DEPOSITED</span>
                        </>
                      ) : isPitching ? (
                        <span>TRANSMITTING DATA...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 text-brand-cyan" />
                          <span>TRANSMIT PITCH</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center min-h-[350px]">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
            <HelpCircle className="w-6 h-6 text-gray-500" />
          </div>
          <span className="font-display font-semibold text-white">No active investor targets found</span>
          <p className="text-xs text-gray-400 max-w-sm mt-1 mb-6">
            Analyze venture funding asks, Dilution charts, and seed allocator portfolios using Gemini.
          </p>
          <button 
            onClick={onExplore}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono hover:bg-white/10 transition-colors cursor-pointer"
          >
            {loading ? "MAPPING INVESTORS..." : "MATCH SEED FUNDS"}
          </button>
        </div>
      )}
    </div>
  );
}
