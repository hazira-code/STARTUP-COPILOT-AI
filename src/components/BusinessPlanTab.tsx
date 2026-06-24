import React, { useState } from "react";
import { BusinessPlanResult } from "../types";
import { FileText, Copy, Download, HelpCircle, Check, BookOpen } from "lucide-react";

interface BusinessPlanTabProps {
  result: BusinessPlanResult | null;
  onGenerate: () => void;
  loading: boolean;
}

export function BusinessPlanTab({ result, onGenerate, loading }: BusinessPlanTabProps) {
  const [activeChapter, setActiveChapter] = useState<keyof BusinessPlanResult>("executiveSummary");
  const [copied, setCopied] = useState(false);

  const chapters: { id: keyof BusinessPlanResult; label: string }[] = [
    { id: "executiveSummary", label: "1. Executive Summary" },
    { id: "companyOverview", label: "2. Company Overview" },
    { id: "missionVision", label: "3. Mission & Vision" },
    { id: "marketAnalysis", label: "4. Market Analysis" },
    { id: "marketingSalesStrategy", label: "5. Go-To-Market Strategy" },
    { id: "operationalPlan", label: "6. Operational Strategy" },
    { id: "financialPlan", label: "7. Financial Objectives" },
    { id: "growthRiskAnalysis", label: "8. Growth & Contingency" }
  ];

  const handleCopy = () => {
    if (!result) return;
    const fullPlanText = Object.values(result).join("\n\n");
    navigator.clipboard.writeText(fullPlanText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result) return;
    const fullPlanText = Object.values(result).join("\n\n");
    const blob = new Blob([fullPlanText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "startup_business_plan.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-brand-blue/10 rounded-full blur-[40px] pointer-events-none" />
        <h3 className="font-display font-black text-xl text-white flex items-center space-x-2">
          <FileText className="w-5 h-5 text-brand-blue" />
          <span>BUSINESS PLAN ARCHITECT</span>
        </h3>
        <p className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-widest leading-none">
          Formulate elite venture documentation and operational structures
        </p>
        <p className="text-gray-400 text-sm mt-3 max-w-3xl leading-relaxed">
          The architect generates high-end, institutional-grade business plans divided into standard corporate chapters, providing professional narratives tailored to prospective seed funds.
        </p>
      </div>

      {result ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Chapter selector */}
          <div className="lg:col-span-1 glass-panel p-4 rounded-2xl border border-white/5 h-fit space-y-1.5">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block px-2.5 mb-3">Chapters List</span>
            
            {chapters.map((chap) => (
              <button 
                key={chap.id}
                onClick={() => setActiveChapter(chap.id)}
                className={`w-full text-left py-2.5 px-3.5 rounded-xl text-xs font-medium transition-all ${
                  activeChapter === chap.id 
                    ? "bg-brand-blue text-white shadow-lg shadow-brand-blue/10" 
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {chap.label}
              </button>
            ))}

            <div className="pt-4 border-t border-white/5 mt-4 flex flex-col gap-2">
              <button 
                onClick={handleCopy}
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono font-bold uppercase tracking-wider text-white transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-brand-cyan" />}
                <span>{copied ? "COPIED TO SYSTEM" : "COPY FULL BRIEF"}</span>
              </button>
              
              <button 
                onClick={handleDownload}
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono font-bold uppercase tracking-wider text-white transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-brand-purple" />
                <span>EXPORT PLAINTEXT</span>
              </button>
            </div>
          </div>

          {/* Chapter Content display */}
          <div className="lg:col-span-3 glass-panel p-8 rounded-2xl border border-white/5 relative flex flex-col justify-between min-h-[450px]">
            <div className="absolute top-0 left-0 w-full h-[2.5px] bg-gradient-to-r from-brand-blue to-brand-cyan" />
            
            <div className="markdown-body prose prose-invert max-w-none text-sm text-gray-300 leading-relaxed font-light">
              {/* Dynamic render of active section with simple custom parsing of lines */}
              {result[activeChapter] ? (
                result[activeChapter].split("\n").map((line, idx) => {
                  if (line.startsWith("###")) {
                    return <h3 key={idx} className="font-display font-black text-xl text-white mt-6 mb-3">{line.replace("###", "")}</h3>;
                  }
                  if (line.startsWith("**")) {
                    return <p key={idx} className="font-bold text-gray-200 mt-2">{line.replace(/\*\*/g, "")}</p>;
                  }
                  if (line.startsWith("*")) {
                    return (
                      <li key={idx} className="ml-4 list-disc text-gray-300 py-0.5 font-light">
                        {line.replace("*", "").trim()}
                      </li>
                    );
                  }
                  return <p key={idx} className="mb-3 font-light text-gray-300">{line}</p>;
                })
              ) : (
                <p className="text-gray-500 font-mono text-xs">Section unavailable.</p>
              )}
            </div>

            <div className="pt-8 border-t border-white/5 mt-8 flex justify-between items-center text-[10px] font-mono text-gray-500">
              <span className="flex items-center space-x-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>CHAPTER {chapters.findIndex(c => c.id === activeChapter) + 1} OF 8</span>
              </span>
              <span>VERIFIED VENTURE READY</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center min-h-[350px]">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
            <HelpCircle className="w-6 h-6 text-gray-500" />
          </div>
          <span className="font-display font-semibold text-white">No active business plans compiled</span>
          <p className="text-xs text-gray-400 max-w-sm mt-1 mb-6">
            Construct standard corporate documents, executive summaries, and growth strategy profiles using Gemini.
          </p>
          <button 
            onClick={onGenerate}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono hover:bg-white/10 transition-colors cursor-pointer"
          >
            {loading ? "ARCHITECTING PLANS..." : "BUILD BUSINESS PLAN"}
          </button>
        </div>
      )}
    </div>
  );
}
