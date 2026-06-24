import React, { useState } from "react";
import { RoadmapResult, RoadmapPlan } from "../types";
import { HelpCircle, Map, CheckCircle2, Circle, Activity, ChevronRight } from "lucide-react";

interface RoadmapTabProps {
  result: RoadmapResult | null;
  onGenerate: () => void;
  loading: boolean;
}

export function RoadmapTab({ result, onGenerate, loading }: RoadmapTabProps) {
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

  const toggleTask = (phase: string, idx: number) => {
    const key = `${phase}-${idx}`;
    setCheckedTasks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Calculate completion percentage
  const getCompletionStats = () => {
    if (!result) return { completed: 0, total: 0, percentage: 0 };
    const plans: { key: string; data: RoadmapPlan }[] = [
      { key: "30days", data: result.plan30Days },
      { key: "90days", data: result.plan90Days },
      { key: "6months", data: result.plan6Months },
      { key: "1year", data: result.plan1Year }
    ];

    let total = 0;
    let completed = 0;

    plans.forEach(plan => {
      plan.data.tasks.forEach((_, idx) => {
        total++;
        if (checkedTasks[`${plan.key}-${idx}`]) {
          completed++;
        }
      });
    });

    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  };

  const stats = getCompletionStats();

  return (
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-brand-cyan/10 rounded-full blur-[40px] pointer-events-none" />
        <h3 className="font-display font-black text-xl text-white flex items-center space-x-2">
          <Map className="w-5 h-5 text-brand-cyan" />
          <span>STRATEGIC MILESTONE ROADMAP</span>
        </h3>
        <p className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-widest leading-none">
          Track operational objectives from early discovery to scale
        </p>
        <p className="text-gray-400 text-sm mt-3 max-w-3xl leading-relaxed">
          The roadmap outlines the critical path for your startup over 30 days, 90 days, 6 months, and 1 year. Interact with the milestones below to observe overall operational readiness progression.
        </p>
      </div>

      {result ? (
        <div className="space-y-6">
          {/* Progress Overview Bar */}
          <div className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">System Progress Index</span>
              <span className="text-lg font-display font-black text-white mt-1 block">
                {stats.completed} of {stats.total} Milestones Cleared
              </span>
            </div>
            
            <div className="flex items-center space-x-4 w-full md:w-auto md:min-w-[300px]">
              <div className="flex-grow bg-white/5 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-brand-cyan to-brand-purple h-full rounded-full transition-all duration-500" 
                  style={{ width: `${stats.percentage}%` }}
                />
              </div>
              <span className="text-sm font-mono font-bold text-brand-cyan">{stats.percentage}%</span>
            </div>
          </div>

          {/* Chronological Grid Phases */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { id: "30days", title: "PHASE 01: 30-Day Plan", data: result.plan30Days, glow: "border-cyan-500/20" },
              { id: "90days", title: "PHASE 02: 90-Day Plan", data: result.plan90Days, glow: "border-blue-500/20" },
              { id: "6months", title: "PHASE 03: 6-Month Plan", data: result.plan6Months, glow: "border-purple-500/20" },
              { id: "1year", title: "PHASE 04: 1-Year Plan", data: result.plan1Year, glow: "border-indigo-500/20" },
            ].map((phase, pidx) => (
              <div key={phase.id} className={`glass-panel p-6 rounded-2xl border ${phase.glow} flex flex-col justify-between relative overflow-hidden`}>
                <div>
                  <div className="flex justify-between items-start border-b border-white/5 pb-3 mb-4">
                    <span className="font-display font-black text-sm text-white tracking-tight">{phase.title}</span>
                    <span className="text-[9px] font-mono text-brand-cyan uppercase tracking-wider bg-white/5 px-2 py-0.5 rounded">
                      {phase.data.milestone.split(" & ")[0]}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">Target Core Objective</span>
                  <p className="text-xs text-gray-300 font-bold mb-4">{phase.data.milestone}</p>

                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-2">Milestones Execution List</span>
                  <div className="space-y-2 mb-6">
                    {phase.data.tasks.map((task, idx) => {
                      const isDone = checkedTasks[`${phase.id}-${idx}`];
                      return (
                        <div 
                          key={idx}
                          onClick={() => toggleTask(phase.id, idx)}
                          className="flex items-start space-x-2.5 p-2.5 rounded-lg bg-white/2 hover:bg-white/5 transition-colors cursor-pointer select-none"
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-brand-cyan flex-shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                          )}
                          <span className={`text-xs leading-relaxed font-light ${isDone ? "line-through text-gray-500" : "text-gray-300"}`}>
                            {task}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* KPIs Target */}
                <div className="pt-4 border-t border-white/5 bg-white/1 -mx-6 -mb-6 p-6">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-2">Critical Target KPIs</span>
                  <div className="flex flex-wrap gap-1.5">
                    {phase.data.kpis.map((kpi, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded bg-black/40 border border-white/5 text-[9px] font-mono text-gray-400">
                        • {kpi}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center min-h-[350px]">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
            <HelpCircle className="w-6 h-6 text-gray-500" />
          </div>
          <span className="font-display font-semibold text-white">No active execution roadmap found</span>
          <p className="text-xs text-gray-400 max-w-sm mt-1 mb-6">
            Construct standard operational milestone logs, KPI checklists, and strategic growth charts using Gemini.
          </p>
          <button 
            onClick={onGenerate}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono hover:bg-white/10 transition-colors cursor-pointer"
          >
            {loading ? "ARCHITECTING ROADMAPS..." : "BUILD MILESTONES ROADMAP"}
          </button>
        </div>
      )}
    </div>
  );
}
