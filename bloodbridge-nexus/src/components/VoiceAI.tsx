import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, Send, MessageSquare, Globe, AlertTriangle, CheckCircle, Info, Brain } from "lucide-react";
import { cn } from "@/src/lib/utils";

const languages = [
  { code: "te", name: "Telugu", flag: "🇮🇳" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "ta", name: "Tamil", flag: "🇮🇳" },
  { code: "bn", name: "Bengali", flag: "🇮🇳" },
];

export default function VoiceAI() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSimulateVoice = (text: string) => {
    setTranscript(text);
    analyzeTranscript(text);
  };

  const analyzeTranscript = async (text: string) => {
    setIsAnalyzing(true);
    try {
      const response = await fetch("/api/analyze-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: text }),
      });
      const data = await response.json();
      setAnalysis(data);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto space-y-12"
    >
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-serif italic text-white tracking-tighter">Multi-Language Intelligence</h2>
        <p className="text-slate-500 font-light text-lg">Accessible blood requests through natural speech and <span className="text-white">Relational Context</span> analysis.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Left: Input & Simulation */}
        <div className="md:col-span-2 space-y-10">
          <div className="p-10 bg-white/5 rounded-[3rem] border border-white/10 shadow-2xl space-y-8 relative overflow-hidden group">
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                {languages.map((l) => (
                  <span key={l.code} className="text-2xl grayscale hover:grayscale-0 cursor-default transition-all hover:scale-125" title={l.name}>{l.flag}</span>
                ))}
              </div>
              <div className="flex items-center gap-3 text-[10px] font-bold text-nexus-500 uppercase tracking-[0.2em]">
                <Globe size={14} /> Neural Translation Active
              </div>
            </div>

            <div className="relative">
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Speak or type a request (e.g. 'Naaku B positive blood urgent ga kavali')..."
                className="w-full h-48 p-8 bg-black/40 rounded-3xl border border-white/5 focus:border-nexus-500/50 focus:ring-1 focus:ring-nexus-500/50 outline-none transition-all resize-none font-serif italic text-xl text-white placeholder:text-slate-700"
              />
              <button 
                onClick={() => setIsRecording(!isRecording)}
                className={cn(
                  "absolute bottom-6 right-6 p-5 rounded-box flex items-center justify-center transition-all active:scale-95 shadow-2xl",
                  isRecording 
                    ? "bg-blood-600 text-white shadow-blood-600/20 animate-pulse" 
                    : "bg-white text-black hover:bg-slate-200"
                )}
              >
                <Mic size={24} />
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] py-1">Neural Simulation:</span>
              <SimulateButton onClick={handleSimulateVoice} text="Naaku B positive blood urgent ga kavali (Telugu)" />
              <SimulateButton onClick={handleSimulateVoice} text="Mujhe O negative blood ki sakht zaroorat hai (Hindi)" />
            </div>

            <button 
              onClick={() => analyzeTranscript(transcript)}
              disabled={!transcript || isAnalyzing}
              className="w-full py-5 bg-white text-black rounded-2xl font-bold uppercase text-xs tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-slate-200 transition-all disabled:opacity-30 shadow-[0_10px_30px_rgba(255,255,255,0.05)]"
            >
              {isAnalyzing ? "Processing Neural Intent..." : "Extract Intent"}
              <Send size={18} />
            </button>
            
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
               <Globe size={180} className="text-white" />
            </div>
          </div>
        </div>

        {/* Right: Analysis Results */}
        <div className="space-y-10">
          <AnimatePresence mode="wait">
            {analysis ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-10 bg-slate-900 border border-white/5 rounded-[3rem] shadow-2xl space-y-8 relative overflow-hidden"
              >
                <div className="flex items-center gap-3 text-blood-500 font-mono text-[9px] uppercase tracking-[0.3em] font-bold">
                  <Brain size={14} /> AI Context Hub
                </div>
                
                <h3 className="text-3xl font-serif italic text-white">Extraction Core</h3>
                
                <div className="space-y-6">
                  <ResultItem label="Target Intent" value={analysis.intent || "Unknown"} />
                  <ResultItem label="Blood Signature" value={analysis.bloodType || "N/A"} highlight />
                  <ResultItem label="Priority Level" value={analysis.urgency || "Standard"} color={analysis.urgency === 'critical' ? 'text-red-400' : 'text-nexus-400'} />
                  <ResultItem label="Geo Location" value={analysis.location || "Detected"} />
                  <ResultItem label="Source Lang" value={analysis.detectedLanguage || "Unknown"} />
                </div>

                <div className="pt-8 border-t border-white/5">
                  <button className="w-full py-4 bg-nexus-600 text-white rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] hover:scale-105 transition-transform flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(20,184,166,0.2)]">
                    <CheckCircle size={16} /> Deploy Coordination
                  </button>
                </div>
                
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-nexus-600/5 blur-[80px] rounded-full" />
              </motion.div>
            ) : (
              <div className="p-10 border-2 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center text-center space-y-6 min-h-[450px] bg-white/5">
                <div className="p-6 bg-white/5 rounded-full text-slate-700 border border-white/5">
                  <MessageSquare size={40} />
                </div>
                <div>
                  <h4 className="font-serif italic text-2xl text-white mb-2">Neural Input Empty</h4>
                  <p className="text-sm text-slate-500 font-light leading-relaxed">Provide a voice transcript to initiate intent extraction and behavioral matching.</p>
                </div>
              </div>
            )}
          </AnimatePresence>

          <div className="p-8 bg-indigo-950/20 border border-indigo-500/20 rounded-[2.5rem] space-y-4">
            <div className="flex items-center gap-3 font-bold text-[10px] uppercase tracking-widest text-indigo-400">
              <Info size={16} /> Infrastructure Note
            </div>
            <p className="text-xs leading-relaxed text-slate-400 font-light italic">
              Our AI Coordinator utilizes multi-language embeddings to bridge regional gaps, ensuring critical care requests are understood in any dialect.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SimulateButton({ text, onClick }: { text: string, onClick: (t: string) => void }) {
  return (
    <button 
      onClick={() => onClick(text)}
      className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[9px] font-bold text-slate-500 uppercase tracking-widest hover:border-nexus-500/50 hover:text-white transition-all"
    >
      {text.split('(')[0]}
    </button>
  );
}

function ResultItem({ label, value, highlight, color }: { label: string, value: string, highlight?: boolean, color?: string }) {
  return (
    <div className="flex justify-between items-center pb-3 border-b border-white/5">
      <span className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-bold">{label}</span>
      <span className={cn(
        "font-serif italic text-lg", 
        highlight ? "px-4 py-1 bg-blood-600 text-white rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.3)] not-italic font-sans text-sm" : color || "text-white"
      )}>
        {value}
      </span>
    </div>
  );
}


