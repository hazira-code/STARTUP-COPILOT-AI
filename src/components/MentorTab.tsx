import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, StartupInput } from "../types";
import { Send, Volume2, Sparkles, RefreshCw, Mic, HelpCircle, Bot, User } from "lucide-react";

interface MentorTabProps {
  startup: StartupInput;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onClearHistory: () => void;
  loading: boolean;
}

export function MentorTab({ startup, messages, onSendMessage, onClearHistory, loading }: MentorTabProps) {
  const [inputText, setInputText] = useState("");
  const [isPlayingVoice, setIsPlayingVoice] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;
    onSendMessage(inputText);
    setInputText("");
  };

  const starterPrompts = [
    "How should I price my initial seed contract?",
    "What is the most effective PLG viral channel?",
    "How can I structure my pitch funding Ask?",
    "Tell me an on-call SRE marketing campaign idea."
  ];

  // Browser-native Voice Readout (TTS)
  const speakResponse = (text: string, msgId: string) => {
    if ("speechSynthesis" in window) {
      if (isPlayingVoice === msgId) {
        window.speechSynthesis.cancel();
        setIsPlayingVoice(null);
        return;
      }
      
      window.speechSynthesis.cancel();
      // Simple clean parsing of markdown characters before vocalizing
      const cleanText = text.replace(/[*#_`~]/g, "");
      const utterance = new SpeechSynthesisUtterance(cleanText);
      
      // Attempt to pick a premium male/professional voice
      const voices = window.speechSynthesis.getVoices();
      const idealVoice = voices.find(v => v.name.includes("Google US English") || v.name.includes("Natural") || v.lang === "en-US");
      if (idealVoice) {
        utterance.voice = idealVoice;
      }

      utterance.onend = () => {
        setIsPlayingVoice(null);
      };

      utterance.onerror = () => {
        setIsPlayingVoice(null);
      };

      setIsPlayingVoice(msgId);
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn("SpeechSynthesis not supported on this browser.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Introduction Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-brand-purple/10 rounded-full blur-[40px] pointer-events-none" />
        <h3 className="font-display font-black text-xl text-white flex items-center space-x-2">
          <Bot className="w-5 h-5 text-brand-purple" />
          <span>COPILOT PRIME — AI STARTUP MENTOR</span>
        </h3>
        <p className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-widest leading-none">
          Holographic advisory console with persistent memory parameters
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[550px]">
        {/* Helper suggestions sidebar */}
        <div className="lg:col-span-1 glass-panel p-4 rounded-2xl border border-white/5 flex flex-col justify-between h-full">
          <div>
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block px-2 mb-3">Starter Prompts</span>
            <div className="space-y-2">
              {starterPrompts.map((prompt, idx) => (
                <button 
                  key={idx}
                  onClick={() => !loading && onSendMessage(prompt)}
                  className="w-full text-left p-3 rounded-xl bg-white/2 border border-white/5 hover:bg-white/5 text-xs text-gray-300 hover:text-white transition-all font-light leading-relaxed cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 mt-4">
            <button 
              onClick={onClearHistory}
              className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              Reset Session Memory
            </button>
          </div>
        </div>

        {/* Core chat window */}
        <div className="lg:col-span-3 glass-panel rounded-2xl border border-white/5 flex flex-col justify-between h-full overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-purple to-brand-blue" />
          
          {/* Messages Log area */}
          <div className="flex-grow p-6 overflow-y-auto space-y-4 no-scrollbar">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-xs text-gray-500 font-mono">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-3">
                  <Sparkles className="w-5 h-5 text-brand-purple animate-pulse" />
                </div>
                <span>Hologram Primed. Initializing SRE domain telemetry...</span>
                <p className="text-[10px] text-gray-600 mt-1 max-w-sm font-light leading-relaxed">
                  Ask me questions regarding pricing, go-to-market channels, venture investment structuring, or organizational goals.
                </p>
              </div>
            ) : (
              messages.map((msg, idx) => {
                const isCopilot = msg.sender === "copilot";
                const msgId = `msg-${idx}`;
                
                return (
                  <div 
                    key={idx}
                    className={`flex items-start space-x-3 max-w-[85%] ${isCopilot ? "" : "ml-auto flex-row-reverse space-x-reverse"}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${
                      isCopilot ? "bg-brand-purple/10 border-brand-purple/20" : "bg-white/5 border-white/10"
                    }`}>
                      {isCopilot ? <Bot className="w-4 h-4 text-brand-purple" /> : <User className="w-4 h-4 text-brand-blue" />}
                    </div>

                    <div className={`p-4 rounded-2xl relative text-xs leading-relaxed font-light ${
                      isCopilot 
                        ? "bg-white/5 border border-white/5 text-gray-200" 
                        : "bg-gradient-to-br from-brand-purple/15 to-brand-blue/15 border border-brand-purple/20 text-white"
                    }`}>
                      {/* Simple custom formatting */}
                      {msg.text.split("\n").map((line, lidx) => {
                        if (line.startsWith("**")) {
                          return <span key={lidx} className="font-bold block mt-1">{line.replace(/\*\*/g, "")}</span>;
                        }
                        return <p key={lidx} className="mb-1">{line}</p>;
                      })}

                      {/* TTS readout toggle for Copilot responses */}
                      {isCopilot && (
                        <button 
                          onClick={() => speakResponse(msg.text, msgId)}
                          className={`mt-3 px-2 py-1 rounded bg-white/5 hover:bg-white/10 border border-white/5 text-[9px] font-mono tracking-wider flex items-center space-x-1 uppercase transition-colors cursor-pointer ${
                            isPlayingVoice === msgId ? "text-brand-cyan border-brand-cyan/30" : "text-gray-400 hover:text-white"
                          }`}
                        >
                          <Volume2 className={`w-3 h-3 ${isPlayingVoice === msgId ? "animate-bounce" : ""}`} />
                          <span>{isPlayingVoice === msgId ? "Hologram Reading..." : "Play Voice"}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}

            {loading && (
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center animate-pulse">
                  <Bot className="w-4 h-4 text-brand-purple" />
                </div>
                <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex items-center space-x-3">
                  <div className="flex space-x-1.5">
                    <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-none">Formulating responses...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form input section */}
          <form onSubmit={handleSend} className="p-4 border-t border-white/5 bg-gray-950/20 flex items-center space-x-3">
            <input 
              type="text"
              required
              disabled={loading}
              placeholder={loading ? "Copilot Prime is reasoning..." : "Ask Copilot Prime regarding your startup operational goals..."}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-grow bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-purple transition-all"
            />
            <button 
              type="submit"
              disabled={loading || !inputText.trim()}
              className="w-11 h-11 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue flex items-center justify-center hover:opacity-90 active:scale-95 transition-all disabled:opacity-40 cursor-pointer"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
