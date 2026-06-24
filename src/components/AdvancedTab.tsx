import React, { useState } from "react";
import { BrandResult, TaskItem } from "../types";
import { Sliders, RefreshCw, Sparkles, HelpCircle, LayoutGrid, Check, Trash, Plus, Circle, CheckCircle2 } from "lucide-react";

interface AdvancedTabProps {
  brandResult: BrandResult | null;
  onGenerateNames: (keywords: string) => void;
  logoSvg: string | null;
  onGenerateLogo: (name: string, theme: string) => void;
  tasks: TaskItem[];
  onAddTask: (title: string, category: "product" | "marketing" | "funding" | "legal") => void;
  onToggleTaskStatus: (id: string) => void;
  onDeleteTask: (id: string) => void;
  loading: boolean;
}

export function AdvancedTab({ 
  brandResult, 
  onGenerateNames, 
  logoSvg, 
  onGenerateLogo, 
  tasks, 
  onAddTask, 
  onToggleTaskStatus, 
  onDeleteTask,
  loading 
}: AdvancedTabProps) {
  // Brand generator state
  const [keywords, setKeywords] = useState("");
  
  // Logo generator state
  const [logoName, setLogoName] = useState("");
  const [logoTheme, setLogoTheme] = useState("neon");

  // Productivity Task state
  const [taskTitle, setTaskTitle] = useState("");
  const [taskCategory, setTaskCategory] = useState<"product" | "marketing" | "funding" | "legal">("product");

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerateNames(keywords);
  };

  const handleLogoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerateLogo(logoName, logoTheme);
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    onAddTask(taskTitle, taskCategory);
    setTaskTitle("");
  };

  return (
    <div className="space-y-8">
      {/* Name Generator Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-panel p-6 rounded-2xl border border-white/5 h-fit">
          <h4 className="font-display font-bold text-base text-white mb-2 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-brand-purple" />
            <span>AI Name & Brand Generator</span>
          </h4>
          <p className="text-xs text-gray-400 mb-4 font-light leading-relaxed">
            Enter key attributes or core descriptive tags. Gemini will compile 8 highly expressive corporate name ideas, matching domain configurations, and taglines.
          </p>

          <form onSubmit={handleNameSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Startup Keywords / Tags</label>
              <input 
                type="text" 
                required
                placeholder="e.g. cloud rollback Kubernetes SRE automation"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono tracking-wider hover:bg-white/10 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer"
            >
              {loading ? "SEARCHING REGISTRIES..." : "GENERATE COGNITIVE BRANDS"}
            </button>
          </form>
        </div>

        {/* Name Suggestions list output */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-white/5 min-h-[220px]">
          <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block mb-4">RECOMMENDED BRAND ALIASES</span>
          
          {brandResult ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {brandResult.suggestions.map((sug, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/2 border border-white/5 hover:bg-white/5 transition-all">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-display font-extrabold text-sm text-white">{sug.name}</span>
                    <span className="text-[10px] font-mono text-brand-cyan">{sug.domain}</span>
                  </div>
                  <span className="text-[10px] font-semibold text-brand-purple italic block">{sug.tagline}</span>
                  <p className="text-[11px] text-gray-400 mt-2 font-light leading-relaxed">{sug.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full min-h-[150px] flex items-center justify-center text-center text-xs text-gray-500 font-mono">
              Fill out keywords to request custom naming layouts.
            </div>
          )}
        </div>
      </div>

      {/* Dynamic SVG Logo Generator Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-panel p-6 rounded-2xl border border-white/5 h-fit">
          <h4 className="font-display font-bold text-base text-white mb-2 flex items-center space-x-2">
            <LayoutGrid className="w-4 h-4 text-brand-blue" />
            <span>Simulated SVG Logo Engine</span>
          </h4>
          <p className="text-xs text-gray-400 mb-4 font-light leading-relaxed">
            Configure dynamic Vector graphics compiled on-the-fly. Select styling colors and render responsive business launchers.
          </p>

          <form onSubmit={handleLogoSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Venture Name</label>
              <input 
                type="text" 
                required
                placeholder="e.g. AetherOps"
                value={logoName}
                onChange={(e) => setLogoName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Brand Palette Tone</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "neon", label: "Neon", class: "bg-purple-500/10 border-purple-500/30 text-purple-400" },
                  { id: "emerald", label: "Emerald", class: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" },
                  { id: "blue", label: "Blue", class: "bg-blue-500/10 border-blue-500/30 text-blue-400" },
                ].map((palette) => (
                  <button 
                    key={palette.id}
                    type="button"
                    onClick={() => setLogoTheme(palette.id)}
                    className={`py-2 rounded-lg text-xs font-mono font-bold border transition-all ${
                      logoTheme === palette.id 
                        ? palette.class + " ring-1 ring-white/10" 
                        : "bg-white/5 border-white/5 text-gray-400 hover:text-white"
                    }`}
                  >
                    {palette.label}
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue text-xs font-mono font-bold tracking-wider text-white hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
            >
              COMPILE VECTOR LOGO
            </button>
          </form>
        </div>

        {/* Logo preview stage */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center min-h-[220px]">
          {logoSvg ? (
            <div className="flex flex-col items-center justify-center py-4">
              <div className="p-6 rounded-2xl bg-gray-900/50 border border-white/5 shadow-2xl relative" dangerouslySetInnerHTML={{ __html: logoSvg }} />
              <span className="text-[10px] font-mono text-gray-500 mt-4 uppercase tracking-widest block">Live Render Output Stage</span>
            </div>
          ) : (
            <div className="h-full min-h-[150px] flex items-center justify-center text-center text-xs text-gray-500 font-mono">
              Render brand logo files locally.
            </div>
          )}
        </div>
      </div>

      {/* Productivity Task Tracker Center */}
      <div className="glass-panel p-6 rounded-2xl border border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4 mb-6">
          <div>
            <h4 className="font-display font-black text-base text-white flex items-center space-x-2">
              <LayoutGrid className="w-4.5 h-4.5 text-brand-cyan" />
              <span>FOUNDER PRODUCTIVITY CENTER</span>
            </h4>
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-none block mt-1">Operational task checklist pipeline</span>
          </div>

          {/* New Task Inline Form */}
          <form onSubmit={handleTaskSubmit} className="flex flex-wrap md:flex-nowrap items-center gap-3 w-full md:w-auto">
            <input 
              type="text" 
              required
              placeholder="Deploy alpha cluster SRE pipeline..."
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-cyan max-w-sm flex-grow md:flex-grow-0"
            />
            
            <select 
              value={taskCategory}
              onChange={(e) => setTaskCategory(e.target.value as any)}
              className="bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-brand-cyan"
            >
              <option className="bg-gray-900 text-gray-300" value="product">Product</option>
              <option className="bg-gray-900 text-gray-300" value="marketing">Marketing</option>
              <option className="bg-gray-900 text-gray-300" value="funding">Funding</option>
              <option className="bg-gray-900 text-gray-300" value="legal">Legal</option>
            </select>

            <button 
              type="submit"
              className="p-2 rounded-lg bg-brand-cyan hover:opacity-90 transition-opacity text-white flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Kanban category rows represented as clean rows */}
        <div className="space-y-2.5">
          {tasks.length === 0 ? (
            <div className="text-center p-8 text-xs text-gray-500 font-mono">
              Operational checklist is currently empty. Define goals above!
            </div>
          ) : (
            tasks.map((task) => {
              const isDone = task.status === "done";
              return (
                <div 
                  key={task.id}
                  className="p-3.5 rounded-xl bg-white/2 border border-white/5 flex items-center justify-between hover:bg-white/4 transition-colors"
                >
                  <div className="flex items-center space-x-3 flex-grow min-w-0">
                    <button 
                      onClick={() => onToggleTaskStatus(task.id)}
                      className="text-gray-500 hover:text-white transition-colors cursor-pointer flex-shrink-0"
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4.5 h-4.5 text-brand-cyan" />
                      ) : (
                        <Circle className="w-4.5 h-4.5 text-gray-500 hover:text-brand-purple" />
                      )}
                    </button>
                    <span className={`text-xs truncate ${isDone ? "line-through text-gray-500" : "text-gray-200"}`}>
                      {task.title}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 flex-shrink-0">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase font-bold ${
                      task.category === "product" ? "bg-cyan-500/10 text-cyan-400" : task.category === "marketing" ? "bg-purple-500/10 text-purple-400" : task.category === "funding" ? "bg-amber-500/10 text-amber-400" : "bg-red-500/10 text-red-400"
                    }`}>
                      {task.category}
                    </span>
                    
                    <button 
                      onClick={() => onDeleteTask(task.id)}
                      className="text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
