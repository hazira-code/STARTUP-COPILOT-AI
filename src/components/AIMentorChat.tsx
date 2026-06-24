import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { StartupInput, ChatMessage } from "../types";
import { 
  Bot, X, Send, Sparkles, AlertCircle, RefreshCw, 
  ChevronDown, HelpCircle, BarChart3, TrendingUp, Lightbulb 
} from "lucide-react";

interface AIMentorChatProps {
  startup: StartupInput;
}

export function AIMentorChat({ startup }: AIMentorChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "copilot",
      text: `Greetings founder! I am **Copilot Prime**, your holographic startup advisor. 

I've loaded the active parameters for **${startup.name}** (${startup.industry}). How can I help co-pilot your venture today?`
    }
  ]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new messages
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Alert bubble if closed and got new message
  useEffect(() => {
    if (messages.length > 1 && !isOpen) {
      setHasNewMessage(true);
    }
  }, [messages, isOpen]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasNewMessage(false);
    }
  };

  const handleSend = async (text: string) => {
    if (!text.trim() || isStreaming) return;

    // 1. Add user message
    const userMsg: ChatMessage = { sender: "user", text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputText("");
    setIsStreaming(true);

    // 2. Add placeholder message for copilot response
    const botPlaceholderIndex = updatedMessages.length;
    setMessages(prev => [...prev, { sender: "copilot", text: "" }]);

    try {
      // 3. Request streaming from server
      const response = await fetch("/api/copilot/mentor-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages.map(m => ({
            role: m.sender === "user" ? "user" : "model",
            text: m.text
          })),
          startupContext: startup
        })
      });

      if (!response.ok) {
        throw new Error(`Streaming API status: ${response.status}`);
      }

      if (!response.body) {
        throw new Error("No response stream body available");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        
        // SSE formatting chunks split by double-newlines
        const lines = chunk.split("\n\n");
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const dataStr = line.substring(6).trim();
            if (dataStr === "[DONE]") {
              break;
            }
            try {
              const dataObj = JSON.parse(dataStr);
              if (dataObj.text) {
                accumulatedText += dataObj.text;
                // Incremental message updater
                setMessages(prev => {
                  const copy = [...prev];
                  if (copy[botPlaceholderIndex]) {
                    copy[botPlaceholderIndex] = {
                      sender: "copilot",
                      text: accumulatedText
                    };
                  }
                  return copy;
                });
              }
            } catch (e) {
              // Ignore partial JSON parse errors of split stream packets
            }
          }
        }
      }
    } catch (err) {
      console.error("Mentor streaming chat error:", err);
      // Fail gracefully and show an intuitive error backup statement
      setMessages(prev => {
        const copy = [...prev];
        if (copy[botPlaceholderIndex]) {
          copy[botPlaceholderIndex] = {
            sender: "copilot",
            text: `System connection is slightly delayed. Here are backup recommendation parameters for **${startup.name}**:

• **Analyze Competitors**: Look closely at how legacy competitors fail to support automated self-healing.
• **Review Revenue**: Model high margins early by pricing for the value added ($29/mo Starter, $89/mo Growth).

Please check your environment variables or try again in a moment!`
          };
        }
        return copy;
      });
    } finally {
      setIsStreaming(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputText);
  };

  const handleQuickAction = (action: string) => {
    handleSend(action);
  };

  // Custom visual markdown formatting parser
  const renderMessageContent = (text: string) => {
    if (!text) return null;
    
    // Split into paragraphs/lists
    const paragraphs = text.split("\n");
    return (
      <div className="space-y-2 text-xs leading-relaxed text-gray-200">
        {paragraphs.map((para, pIdx) => {
          let trimmed = para.trim();
          if (!trimmed) return <div key={pIdx} className="h-1" />;

          // Check for headers (e.g. ### Header or **Header**)
          if (trimmed.startsWith("###")) {
            return (
              <h4 key={pIdx} className="font-display font-bold text-sm text-white mt-3 mb-1 uppercase tracking-wider text-brand-cyan">
                {trimmed.replace(/^###\s*/, "")}
              </h4>
            );
          }

          // Check for list items
          if (trimmed.startsWith("•") || trimmed.startsWith("*") || trimmed.startsWith("-")) {
            const cleanLi = trimmed.replace(/^[•*\-]\s*/, "");
            return (
              <ul key={pIdx} className="list-disc pl-4 space-y-1 text-gray-300">
                <li>{renderInlineStyles(cleanLi)}</li>
              </ul>
            );
          }

          // Default paragraph
          return <p key={pIdx}>{renderInlineStyles(trimmed)}</p>;
        })}
      </div>
    );
  };

  const renderInlineStyles = (line: string) => {
    // Regex for bold text (**text**)
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index} className="font-semibold text-white">{part.replace(/\*\*/g, "")}</strong>;
      }
      return part;
    });
  };

  const quickActions = [
    { label: "Analyze My Competitors", icon: BarChart3, text: "Analyze my competitors and list how AetherOps AI differentiates from Sentry.io and AWS CloudWatch." },
    { label: "Review My Revenue Model", icon: TrendingUp, text: "Review my revenue model and help me structure a high-performance SaaS + Usage pricing tier roadmap." },
    { label: "Validate My Growth Pitch", icon: Lightbulb, text: "Critique my startup validation and give me Steve Jobs level advice on accelerating our speed-to-market." }
  ];

  return (
    <div id="ai-mentor-chat-wrapper" className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-mentor-chat-panel"
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-96 md:w-[410px] h-[550px] rounded-2xl glass-panel-heavy shadow-2xl flex flex-col overflow-hidden border border-white/10 glow-purple mb-4"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 border-b border-white/10 flex items-center justify-between relative">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-brand-purple to-brand-blue" />
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-purple/20 to-brand-blue/20 border border-brand-purple/30 flex items-center justify-center relative">
                  <Bot className="w-4 h-4 text-brand-cyan animate-pulse" />
                  <span className="absolute bottom-[-1px] right-[-1px] w-2.5 h-2.5 rounded-full bg-emerald-500 border border-gray-950" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-brand-cyan uppercase tracking-wider block">COPILOT PRIME</span>
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-none">Holographic Advisor</span>
                </div>
              </div>
              <button
                onClick={handleToggle}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 no-scrollbar bg-gray-950/20">
              {messages.map((msg, idx) => {
                const isCopilot = msg.sender === "copilot";
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-start gap-2.5 max-w-[85%] ${
                      isCopilot ? "" : "ml-auto flex-row-reverse"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 border text-xs ${
                        isCopilot 
                          ? "bg-brand-purple/10 border-brand-purple/20 text-brand-purple" 
                          : "bg-white/5 border-white/10 text-brand-blue"
                      }`}
                    >
                      {isCopilot ? <Bot className="w-3.5 h-3.5" /> : "U"}
                    </div>
                    <div
                      className={`p-3.5 rounded-2xl text-xs ${
                        isCopilot
                          ? "bg-white/5 border border-white/5 text-gray-200"
                          : "bg-gradient-to-br from-brand-purple/15 to-brand-blue/15 border border-brand-purple/20 text-white shadow-md"
                      }`}
                    >
                      {renderMessageContent(msg.text)}
                    </div>
                  </motion.div>
                );
              })}

              {/* Streaming Indicator */}
              {isStreaming && messages[messages.length - 1]?.text === "" && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-3.5 h-3.5 text-brand-purple animate-pulse" />
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3 rounded-2xl flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-none">STREAMING PARAMS...</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Suggested Quick Action Buttons */}
            <div className="p-3 border-t border-white/5 bg-gray-950/40 space-y-1.5">
              <span className="text-[8px] font-mono font-bold text-gray-500 uppercase tracking-widest block px-1">Suggested Quick Actions</span>
              <div className="grid grid-cols-1 gap-1.5">
                {quickActions.map((act, index) => {
                  const Icon = act.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(act.text)}
                      disabled={isStreaming}
                      className="w-full text-left px-3 py-2 rounded-xl bg-white/2 border border-white/5 hover:border-brand-purple/20 hover:bg-white/5 text-[10px] text-gray-400 hover:text-white transition-all flex items-center space-x-2 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                    >
                      <Icon className="w-3.5 h-3.5 text-brand-cyan flex-shrink-0" />
                      <span className="truncate">{act.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleFormSubmit} className="p-3 bg-gray-950 border-t border-white/10 flex items-center space-x-2">
              <input
                type="text"
                required
                disabled={isStreaming}
                placeholder={isStreaming ? "Copilot Prime is reasoning..." : "Ask standard question parameters..."}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-grow bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-purple transition-all"
              />
              <button
                type="submit"
                disabled={isStreaming || !inputText.trim()}
                className="w-9 h-9 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue flex items-center justify-center hover:opacity-95 active:scale-95 transition-all disabled:opacity-40 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-white" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        id="ai-mentor-chat-toggle"
        onClick={handleToggle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-purple to-brand-blue border border-white/10 text-white flex items-center justify-center cursor-pointer shadow-lg relative glow-purple group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <ChevronDown className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <Bot className="w-6 h-6 group-hover:scale-110 transition-transform" />
              {hasNewMessage && (
                <span className="absolute top-[-3px] right-[-3px] w-3.5 h-3.5 bg-brand-cyan rounded-full border-2 border-gray-950 animate-pulse" />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ambient Ring */}
        <span className="absolute inset-[-4px] rounded-full border border-brand-purple/20 animate-ping pointer-events-none" style={{ animationDuration: "3s" }} />
      </motion.button>
    </div>
  );
}
