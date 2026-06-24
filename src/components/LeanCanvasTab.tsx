import React, { useState } from "react";
import { LeanCanvasResult } from "../types";
import { Layers, HelpCircle, Download, FileSpreadsheet, Sparkles, AlertCircle } from "lucide-react";

interface LeanCanvasTabProps {
  result: LeanCanvasResult | null;
  onGenerate: () => void;
  loading: boolean;
}

export function LeanCanvasTab({ result, onGenerate, loading }: LeanCanvasTabProps) {
  const [hoveredBlock, setHoveredBlock] = useState<string | null>(null);

  const downloadCanvas = () => {
    if (!result) return;
    const content = `LEAN BUSINESS CANVAS\n====================\n\n` +
      `1. PROBLEM: ${result.problem}\n\n` +
      `2. SOLUTION: ${result.solution}\n\n` +
      `3. KEY METRICS: ${result.keyMetrics}\n\n` +
      `4. UNIQUE VALUE PROPOSITION: ${result.uniqueValueProposition}\n\n` +
      `5. UNFAIR ADVANTAGE: ${result.unfairAdvantage}\n\n` +
      `6. CHANNELS: ${result.channels}\n\n` +
      `7. CUSTOMER SEGMENTS: ${result.customerSegments}\n\n` +
      `8. COST STRUCTURE: ${result.costStructure}\n\n` +
      `9. REVENUE STREAMS: ${result.revenueStreams}\n`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "lean_business_canvas.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-brand-cyan/10 rounded-full blur-[40px] pointer-events-none" />
        <h3 className="font-display font-black text-xl text-white flex items-center space-x-2">
          <FileSpreadsheet className="w-5 h-5 text-brand-cyan" />
          <span>LEAN BUSINESS CANVAS COMPILER</span>
        </h3>
        <p className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-widest leading-none">
          Formulate complete multi-dimensional business grids on a single canvas
        </p>
        <p className="text-gray-400 text-sm mt-3 max-w-3xl leading-relaxed">
          The canvas provides an accelerated, single-page representation of your venture's business mechanics. Edit, download, and review standard strategic blocks calculated by Gemini.
        </p>
      </div>

      {result ? (
        <div className="space-y-6">
          {/* Action header bar */}
          <div className="flex justify-between items-center bg-white/2 border border-white/5 rounded-xl p-4">
            <span className="text-xs font-mono text-gray-400 uppercase">9-Block Business Formula</span>
            <button 
              onClick={downloadCanvas}
              className="py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono text-white flex items-center space-x-2 border border-white/10 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-brand-cyan" />
              <span>EXPORT TEXT DATA</span>
            </button>
          </div>

          {/* Ash Maurya 9-Block Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            
            {/* Col 1: Problem & Key Metrics */}
            <div className="md:col-span-1 space-y-4">
              <div className="glass-panel p-5 rounded-xl border border-white/5 min-h-[220px]">
                <span className="text-[10px] font-mono text-brand-purple uppercase tracking-widest block mb-2">1. Problem</span>
                <p className="text-xs text-gray-300 font-light leading-relaxed">{result.problem}</p>
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 min-h-[160px]">
                <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest block mb-2">8. Key Metrics</span>
                <p className="text-xs text-gray-300 font-light leading-relaxed">{result.keyMetrics}</p>
              </div>
            </div>

            {/* Col 2: Solution & Channels */}
            <div className="md:col-span-1 space-y-4">
              <div className="glass-panel p-5 rounded-xl border border-white/5 min-h-[220px]">
                <span className="text-[10px] font-mono text-brand-blue uppercase tracking-widest block mb-2">2. Solution</span>
                <p className="text-xs text-gray-300 font-light leading-relaxed">{result.solution}</p>
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 min-h-[160px]">
                <span className="text-[10px] font-mono text-brand-purple uppercase tracking-widest block mb-2">5. Channels</span>
                <p className="text-xs text-gray-300 font-light leading-relaxed">{result.channels}</p>
              </div>
            </div>

            {/* Col 3: Unique Value Prop (UVP) */}
            <div className="md:col-span-1 glass-panel p-5 rounded-xl border border-brand-purple/20 min-h-[400px] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-brand-purple uppercase tracking-widest block mb-3">3. Unique Value Prop</span>
                <p className="text-xs text-gray-200 font-bold leading-relaxed mb-4">{result.uniqueValueProposition}</p>
              </div>
              <div className="p-3 bg-brand-purple/5 border border-brand-purple/10 rounded-lg text-[10px] text-gray-400 font-light leading-relaxed">
                <AlertCircle className="w-3.5 h-3.5 text-brand-purple inline mr-1 -mt-0.5" />
                This is the primary message that turns landing page traffic into active seed prospects.
              </div>
            </div>

            {/* Col 4: Unfair Advantage */}
            <div className="md:col-span-1 space-y-4">
              <div className="glass-panel p-5 rounded-xl border border-white/5 min-h-[400px] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest block mb-2">4. Unfair Advantage</span>
                  <p className="text-xs text-gray-300 font-light leading-relaxed">{result.unfairAdvantage}</p>
                </div>
              </div>
            </div>

            {/* Col 5: Customer Segments */}
            <div className="md:col-span-1 space-y-4">
              <div className="glass-panel p-5 rounded-xl border border-white/5 min-h-[400px]">
                <span className="text-[10px] font-mono text-brand-blue uppercase tracking-widest block mb-2">6. Customer Segments</span>
                <p className="text-xs text-gray-300 font-light leading-relaxed">{result.customerSegments}</p>
              </div>
            </div>

          </div>

          {/* Symmetrical Lower row: Cost Structure & Revenue Streams */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-panel p-5 rounded-xl border border-white/5">
              <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest block mb-2">7. Cost Structure</span>
              <p className="text-xs text-gray-300 font-light leading-relaxed">{result.costStructure}</p>
            </div>
            <div className="glass-panel p-5 rounded-xl border border-white/5">
              <span className="text-[10px] font-mono text-brand-purple uppercase tracking-widest block mb-2">9. Revenue Streams</span>
              <p className="text-xs text-gray-300 font-light leading-relaxed">{result.revenueStreams}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center min-h-[350px]">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
            <HelpCircle className="w-6 h-6 text-gray-500" />
          </div>
          <span className="font-display font-semibold text-white">No active Lean Canvas compiled</span>
          <p className="text-xs text-gray-400 max-w-sm mt-1 mb-6">
            Structure your startup idea instantly into standard Ash Maurya canvas structures compiled via Gemini.
          </p>
          <button 
            onClick={onGenerate}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono hover:bg-white/10 transition-colors cursor-pointer"
          >
            {loading ? "STRUCTURING BLOCKS..." : "BUILD LEAN CANVAS"}
          </button>
        </div>
      )}
    </div>
  );
}
