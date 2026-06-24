import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  ValidationResult, CompetitorResult, MarketResult, RevenueResult, 
  LeanCanvasResult, BusinessPlanResult, PitchDeckResult, RoadmapResult, 
  InvestorResult, ChatMessage, StartupInput, BrandResult, TaskItem 
} from "../types";
import { AIValidator } from "./AIValidator";
import { CompetitorTab } from "./CompetitorTab";
import { MarketTab } from "./MarketTab";
import { RevenueTab } from "./RevenueTab";
import { LeanCanvasTab } from "./LeanCanvasTab";
import { BusinessPlanTab } from "./BusinessPlanTab";
import { PitchDeckTab } from "./PitchDeckTab";
import { RoadmapTab } from "./RoadmapTab";
import { InvestorTab } from "./InvestorTab";
import { MentorTab } from "./MentorTab";
import { AdvancedTab } from "./AdvancedTab";
import { AIMentorChat } from "./AIMentorChat";
import { GalaxyCenter } from "./GalaxyCenter";
import { 
  DEMO_VALIDATION, DEMO_COMPETITORS, DEMO_MARKET, DEMO_REVENUE, 
  DEMO_BUSINESS_PLAN, DEMO_PITCH_DECK, DEMO_ROADMAP, DEMO_LEAN_CANVAS, DEMO_INVESTOR 
} from "../data";

import { 
  Sparkles, Layers, Target, Compass, DollarSign, FileText, 
  Map, Users, Bot, Settings, LogOut, ChevronRight, Activity, BookOpen, Globe
} from "lucide-react";

interface DashboardProps {
  user: { name: string; email: string; avatar: string };
  onLogout: () => void;
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  // Active Tab
  const [activeTab, setActiveTab] = useState<string>("validator");

  // Core Inputs
  const [startup, setStartup] = useState<StartupInput>({
    name: "AetherOps AI",
    description: "An automated Kubernetes rolling-upgrade and state recovery SRE co-pilot.",
    industry: "AI & Automation",
    targetAudience: "SRE Leaders, Platform Admins",
    problemStatement: "Outage remediation and slow rollout rollbacks cause substantial downtime fatigue.",
    region: "North America"
  });

  // State Results
  const [validatorResult, setValidatorResult] = useState<ValidationResult | null>(DEMO_VALIDATION);
  const [competitorResult, setCompetitorResult] = useState<CompetitorResult | null>(DEMO_COMPETITORS);
  const [marketResult, setMarketResult] = useState<MarketResult | null>(DEMO_MARKET);
  const [revenueResult, setRevenueResult] = useState<RevenueResult | null>(DEMO_REVENUE);
  const [leanCanvasResult, setLeanCanvasResult] = useState<LeanCanvasResult | null>(DEMO_LEAN_CANVAS);
  const [businessPlanResult, setBusinessPlanResult] = useState<BusinessPlanResult | null>(DEMO_BUSINESS_PLAN);
  const [pitchDeckResult, setPitchDeckResult] = useState<PitchDeckResult | null>({ slides: DEMO_PITCH_DECK });
  const [roadmapResult, setRoadmapResult] = useState<RoadmapResult | null>(DEMO_ROADMAP);
  const [investorResult, setInvestorResult] = useState<InvestorResult | null>(DEMO_INVESTOR);
  const [brandResult, setBrandResult] = useState<BrandResult | null>(null);
  const [logoSvg, setLogoSvg] = useState<string | null>(null);

  // Mentor Chat log
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  // Productivity task checklist
  const [tasks, setTasks] = useState<TaskItem[]>([
    { id: "1", title: "Map total addressable market parameters", category: "marketing", status: "done" },
    { id: "2", title: "Formulate seed round convertible ask", category: "funding", status: "todo" },
    { id: "3", title: "Draft executive summary with chapter editor", category: "product", status: "todo" }
  ]);

  // Loading States
  const [loading, setLoading] = useState(false);

  // API Call helper
  const handleApiRequest = async (endpoint: string, body: any) => {
    try {
      setLoading(true);
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!res.ok) {
        throw new Error(`API returned error code ${res.status}`);
      }
      const data = await res.json();
      return data;
    } catch (err) {
      console.error(`Request to ${endpoint} failed:`, err);
      alert("System sync is delayed due to network parameters. Compiling localized backup parameters...");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Triggers
  const triggerValidation = async (input: StartupInput) => {
    setStartup(input);
    const data = await handleApiRequest("/api/validate-idea", { startup: input });
    if (data && data.success) {
      setValidatorResult(data.data);
    }
  };

  const triggerCompetitorAnalysis = async () => {
    const data = await handleApiRequest("/api/analyze-competitors", { startup });
    if (data && data.success) {
      setCompetitorResult(data.data);
    }
  };

  const triggerMarketResearch = async () => {
    const data = await handleApiRequest("/api/explore-market", { startup });
    if (data && data.success) {
      setMarketResult(data.data);
    }
  };

  const triggerRevenueModel = async () => {
    const data = await handleApiRequest("/api/generate-revenue", { startup });
    if (data && data.success) {
      setRevenueResult(data.data);
    }
  };

  const triggerLeanCanvas = async () => {
    const data = await handleApiRequest("/api/generate-canvas", { startup });
    if (data && data.success) {
      setLeanCanvasResult(data.data);
    }
  };

  const triggerBusinessPlan = async () => {
    const data = await handleApiRequest("/api/generate-plan", { startup });
    if (data && data.success) {
      setBusinessPlanResult(data.data);
    }
  };

  const triggerPitchDeck = async () => {
    const data = await handleApiRequest("/api/generate-pitch", { startup });
    if (data && data.success) {
      setPitchDeckResult(data.data);
    }
  };

  const triggerRoadmap = async () => {
    const data = await handleApiRequest("/api/generate-roadmap", { startup });
    if (data && data.success) {
      setRoadmapResult(data.data);
    }
  };

  const triggerInvestorDiscovery = async () => {
    const data = await handleApiRequest("/api/discover-investors", { startup });
    if (data && data.success) {
      setInvestorResult(data.data);
    }
  };

  const triggerMentorChat = async (text: string) => {
    const updatedMessages = [...chatMessages, { sender: "user" as const, text }];
    setChatMessages(updatedMessages);

    setLoading(true);
    const data = await handleApiRequest("/api/mentor-chat", { startup, messages: updatedMessages });
    if (data && data.success) {
      setChatMessages(prev => [...prev, { sender: "copilot", text: data.data }]);
    }
  };

  const triggerBrandNames = async (keywords: string) => {
    const data = await handleApiRequest("/api/generate-names", { keywords });
    if (data && data.success) {
      setBrandResult(data.data);
    }
  };

  const triggerBrandLogo = async (name: string, theme: string) => {
    const data = await handleApiRequest("/api/generate-logo", { name, theme });
    if (data && data.success) {
      setLogoSvg(data.data);
    }
  };

  // Productivity center helpers
  const handleAddTask = (title: string, category: "product" | "marketing" | "funding" | "legal") => {
    const newTask: TaskItem = {
      id: Date.now().toString(),
      title,
      category,
      status: "todo"
    };
    setTasks(prev => [...prev, newTask]);
  };

  const handleToggleTaskStatus = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, status: t.status === "todo" ? "done" : "todo" };
      }
      return t;
    }));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const navItems = [
    { id: "validator", label: "Idea Validator", icon: Sparkles },
    { id: "galaxy", label: "Galaxy Center", icon: Globe },
    { id: "competitors", label: "Competitor Radar", icon: Target },
    { id: "market", label: "Market Sizing", icon: Users },
    { id: "revenue", label: "Revenue Model", icon: DollarSign },
    { id: "canvas", label: "Lean Canvas", icon: Layers },
    { id: "plan", label: "Business Plan", icon: FileText },
    { id: "pitch", label: "Pitch Deck Studio", icon: BookOpen },
    { id: "roadmap", label: "Milestone Roadmap", icon: Map },
    { id: "investors", label: "Investor Finder", icon: Compass },
    { id: "mentor", label: "Mentor Chat", icon: Bot },
    { id: "brand", label: "Brand Tools", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#FAFBFC] text-slate-800 relative">
      {/* Aurora Sky Moving Background */}
      <div className="aurora-bg">
        <div className="aurora-orb w-[600px] h-[600px] bg-indigo-100/20 top-[-200px] left-[-100px]" />
        <div className="aurora-orb w-[500px] h-[500px] bg-rose-100/15 bottom-[-100px] right-[-100px] [animation-delay:4s]" />
        <div className="aurora-orb w-[400px] h-[400px] bg-cyan-100/20 top-[40%] left-[50%] [animation-delay:8s]" />
      </div>

      {/* Main Grid Wrapper */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        
        {/* Left Side Navigation bar */}
        <aside className="w-full lg:w-72 bg-white/45 border-r border-slate-200/60 p-6 flex flex-col justify-between backdrop-blur-md relative z-10 shadow-sm">
          <div className="space-y-8">
            {/* Logo area */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-md">
                <Compass className="w-5 h-5 text-white animate-spin" style={{ animationDuration: "12s" }} />
              </div>
              <div>
                <span className="font-display font-black text-sm tracking-tight text-slate-950 block">COPILOT AI</span>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest leading-none block mt-0.5 font-bold">STARTUP OS</span>
              </div>
            </div>
 
            {/* Navigation links */}
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                      isActive 
                        ? "bg-slate-950 text-white border-transparent font-bold shadow-md shadow-slate-950/5" 
                        : "text-slate-500 hover:text-slate-900 hover:bg-slate-100/60 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-4 h-4 ${isActive ? "text-brand-cyan" : "text-slate-400"}`} />
                      <span>{item.label}</span>
                    </div>
                    {isActive && <ChevronRight className="w-3.5 h-3.5 text-brand-cyan" />}
                  </button>
                );
              })}
            </nav>
          </div>
 
          {/* User profile footer controls */}
          <div className="pt-6 border-t border-slate-200/60 mt-8 flex items-center justify-between">
            <div className="flex items-center space-x-3 min-w-0">
              <img 
                src={user.avatar} 
                alt="user avatar" 
                className="w-8 h-8 rounded-lg object-cover border border-slate-200" 
              />
              <div className="min-w-0">
                <span className="text-xs font-semibold text-slate-900 block truncate">{user.name}</span>
                <span className="text-[9px] font-mono text-slate-400 block truncate">{user.email}</span>
              </div>
            </div>
 
            <button 
              onClick={onLogout}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-400 hover:text-slate-950 transition-colors cursor-pointer"
              title="Terminate Sync"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </aside>
 
        {/* Right main workspace content block */}
        <main className="flex-grow p-6 lg:p-10 overflow-y-auto relative z-10 max-w-7xl mx-auto w-full">
          {/* Header area */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-slate-200/60">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest leading-none block mb-1">Active Space</span>
              <h2 className="font-display font-black text-2xl text-slate-950 tracking-tight leading-none uppercase">
                {startup.name}
              </h2>
            </div>
 
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">HOLOGRAPHICS SECURED</span>
            </div>
          </header>

          {/* Dynamic sub-tab viewport */}
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="focus:outline-none"
          >
            {activeTab === "validator" && (
              <AIValidator 
                startup={startup} 
                result={validatorResult} 
                onValidate={triggerValidation} 
                loading={loading} 
              />
            )}
            {activeTab === "galaxy" && (
              <GalaxyCenter 
                startup={startup}
              />
            )}
            {activeTab === "competitors" && (
              <CompetitorTab 
                startup={startup} 
                result={competitorResult} 
                onAnalyze={triggerCompetitorAnalysis} 
                loading={loading} 
              />
            )}
            {activeTab === "market" && (
              <MarketTab 
                result={marketResult} 
                onExplore={triggerMarketResearch} 
                loading={loading} 
              />
            )}
            {activeTab === "revenue" && (
              <RevenueTab 
                result={revenueResult} 
                onGenerate={triggerRevenueModel} 
                loading={loading} 
              />
            )}
            {activeTab === "canvas" && (
              <LeanCanvasTab 
                result={leanCanvasResult} 
                onGenerate={triggerLeanCanvas} 
                loading={loading} 
              />
            )}
            {activeTab === "plan" && (
              <BusinessPlanTab 
                result={businessPlanResult} 
                onGenerate={triggerBusinessPlan} 
                loading={loading} 
              />
            )}
            {activeTab === "pitch" && (
              <PitchDeckTab 
                result={pitchDeckResult} 
                onGenerate={triggerPitchDeck} 
                loading={loading} 
              />
            )}
            {activeTab === "roadmap" && (
              <RoadmapTab 
                result={roadmapResult} 
                onGenerate={triggerRoadmap} 
                loading={loading} 
              />
            )}
            {activeTab === "investors" && (
              <InvestorTab 
                result={investorResult} 
                onExplore={triggerInvestorDiscovery} 
                loading={loading} 
              />
            )}
            {activeTab === "mentor" && (
              <MentorTab 
                startup={startup} 
                messages={chatMessages} 
                onSendMessage={triggerMentorChat} 
                onClearHistory={() => setChatMessages([])} 
                loading={loading} 
              />
            )}
            {activeTab === "brand" && (
              <AdvancedTab 
                brandResult={brandResult} 
                onGenerateNames={triggerBrandNames} 
                logoSvg={logoSvg} 
                onGenerateLogo={triggerBrandLogo} 
                tasks={tasks} 
                onAddTask={handleAddTask} 
                onToggleTaskStatus={handleToggleTaskStatus} 
                onDeleteTask={handleDeleteTask} 
                loading={loading} 
              />
            )}
          </motion.div>
        </main>

      </div>
      <AIMentorChat startup={startup} />
    </div>
  );
}
