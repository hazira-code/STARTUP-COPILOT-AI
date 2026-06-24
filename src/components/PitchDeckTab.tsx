import React, { useState, useEffect } from "react";
import { PitchDeckResult, PitchSlide } from "../types";
import { Play, Layers, HelpCircle, Edit, Save, ArrowLeft, ArrowRight, Download, Sparkles } from "lucide-react";

interface PitchDeckTabProps {
  result: PitchDeckResult | null;
  onGenerate: () => void;
  loading: boolean;
}

export function PitchDeckTab({ result, onGenerate, loading }: PitchDeckTabProps) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [editableSlides, setEditableSlides] = useState<PitchSlide[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    if (result && result.slides) {
      setEditableSlides(result.slides);
    }
  }, [result]);

  const activeSlide = editableSlides[activeSlideIdx] || (result ? result.slides[activeSlideIdx] : null);

  const handlePrev = () => {
    if (activeSlideIdx > 0) setActiveSlideIdx(prev => prev - 1);
  };

  const handleNext = () => {
    if (result && activeSlideIdx < result.slides.length - 1) setActiveSlideIdx(prev => prev + 1);
  };

  const startEditing = () => {
    if (!activeSlide) return;
    setEditText(activeSlide.points.join("\n"));
    setIsEditing(true);
  };

  const saveEdit = () => {
    if (!activeSlide) return;
    const newPoints = editText.split("\n").filter(line => line.trim() !== "");
    const updated = [...editableSlides];
    updated[activeSlideIdx] = {
      ...activeSlide,
      points: newPoints
    };
    setEditableSlides(updated);
    setIsEditing(false);
  };

  const downloadPPTX = () => {
    // Simulated direct file export download
    if (!editableSlides.length) return;
    const content = editableSlides.map(slide => {
      return `SLIDE ${slide.slideNumber}: ${slide.title}\n${slide.subtitle}\n------------------\n` +
             slide.points.map(p => `• ${p}`).join("\n") +
             `\n\n[Visual Outline: ${slide.visualSuggestion}]\n[Presenter Notes: ${slide.speakerNotes}]\n==================\n`;
    }).join("\n\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "investor_pitch_deck.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-brand-purple/10 rounded-full blur-[40px] pointer-events-none" />
        <h3 className="font-display font-black text-xl text-white flex items-center space-x-2">
          <Layers className="w-5 h-5 text-brand-purple" />
          <span>INVESTOR-READY PITCH DECK STUDIO</span>
        </h3>
        <p className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-widest leading-none">
          Compile and customize seed-round slide narratives live
        </p>
        <p className="text-gray-400 text-sm mt-3 max-w-3xl leading-relaxed">
          The studio generates a complete 12-slide standard investor pitch deck structure. Review presenter guidelines, inspect design recommendations, and edit slide copy live inside the visual stage.
        </p>
      </div>

      {result && activeSlide ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Thumbnails list */}
          <div className="lg:col-span-1 glass-panel p-4 rounded-2xl border border-white/5 h-[480px] overflow-y-auto space-y-2 no-scrollbar">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block px-2 mb-2">Slide Index</span>
            
            {result.slides.map((slide, idx) => (
              <button 
                key={slide.slideNumber}
                onClick={() => { setActiveSlideIdx(idx); setIsEditing(false); }}
                className={`w-full text-left p-3 rounded-xl text-xs flex items-center space-x-3 transition-all ${
                  activeSlideIdx === idx 
                    ? "bg-white/10 border border-brand-purple/40 text-white" 
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <span className="font-mono text-[10px] bg-white/5 w-6 h-6 rounded-lg flex items-center justify-center text-gray-400">{slide.slideNumber}</span>
                <span className="truncate font-display font-bold">{slide.title}</span>
              </button>
            ))}
          </div>

          {/* Visual stage / editor */}
          <div className="lg:col-span-3 space-y-4">
            {/* Slide Stage Container */}
            <div className="aspect-video w-full glass-panel-heavy rounded-2xl relative overflow-hidden flex flex-col justify-between p-8 border border-white/10 shadow-2xl">
              {/* Decorative holographic nodes inside slide */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-brand-purple/5 blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-36 h-36 bg-brand-blue/5 blur-2xl pointer-events-none" />
              
              <div className="flex justify-between items-start">
                <span className="px-2.5 py-1 rounded bg-white/5 text-[9px] font-mono text-brand-cyan uppercase tracking-wider">
                  SLIDE {activeSlide.slideNumber} OF 12
                </span>
                <span className="text-[10px] font-mono text-gray-500">INVESTOR STAGE</span>
              </div>

              {/* Editable Slide Content */}
              <div className="my-auto space-y-4 max-w-2xl">
                <div>
                  <h2 className="font-display font-black text-3xl text-white tracking-tight leading-none">{activeSlide.title}</h2>
                  <span className="text-xs text-brand-purple font-semibold mt-1 block">{activeSlide.subtitle}</span>
                </div>

                {isEditing ? (
                  <textarea 
                    rows={4}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full bg-black/40 border border-brand-purple/40 rounded-xl p-3 text-xs text-gray-300 font-sans focus:outline-none focus:ring-1 focus:ring-brand-purple/20 leading-relaxed resize-none"
                    placeholder="Enter slide points (one per line)..."
                  />
                ) : (
                  <ul className="space-y-2">
                    {activeSlide.points.map((pt, pidx) => (
                      <li key={pidx} className="text-sm text-gray-300 flex items-start space-x-2.5 font-light leading-relaxed">
                        <span className="text-brand-cyan text-xs font-mono mt-0.5">✦</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Slide controls footer */}
              <div className="flex justify-between items-center border-t border-white/5 pt-4">
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={handlePrev}
                    disabled={activeSlideIdx === 0}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-all disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={activeSlideIdx === result.slides.length - 1}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-all disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center space-x-3">
                  {isEditing ? (
                    <button 
                      onClick={saveEdit}
                      className="px-4 py-2 rounded-lg bg-brand-purple hover:bg-brand-purple/95 text-[11px] font-mono font-bold text-white transition-all flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>SAVE CHANGES</span>
                    </button>
                  ) : (
                    <button 
                      onClick={startEditing}
                      className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono font-bold text-gray-300 hover:text-white transition-all flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>EDIT SLIDE COPY</span>
                    </button>
                  )}

                  <button 
                    onClick={downloadPPTX}
                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono font-bold text-gray-300 hover:text-white transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>DOWNLOAD PITCH FILE</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Helper Info & presenter notes below slide stage */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-panel p-5 rounded-xl border border-white/5 text-xs">
                <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-wider block mb-2">SPEAKER PRESENTING NOTES</span>
                <p className="text-gray-400 leading-relaxed font-light">{activeSlide.speakerNotes}</p>
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 text-xs">
                <span className="text-[10px] font-mono text-brand-purple uppercase tracking-wider block mb-2">DESIGN OUTLINE RECOMMENDATIONS</span>
                <p className="text-gray-400 leading-relaxed font-light">{activeSlide.visualSuggestion}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center min-h-[350px]">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
            <HelpCircle className="w-6 h-6 text-gray-500" />
          </div>
          <span className="font-display font-semibold text-white">No active slide presentation found</span>
          <p className="text-xs text-gray-400 max-w-sm mt-1 mb-6">
            Construct professional pitch slide matrices, presenter notes, and visual outline drafts with Gemini.
          </p>
          <button 
            onClick={onGenerate}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono hover:bg-white/10 transition-colors cursor-pointer"
          >
            {loading ? "COMPILE DECK VECTORS..." : "BUILD PITCH DECK"}
          </button>
        </div>
      )}
    </div>
  );
}
