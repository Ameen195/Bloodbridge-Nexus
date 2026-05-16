import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  Map as MapIcon, 
  Brain, 
  MessageSquareHeart, 
  ShieldAlert, 
  PhoneCall, 
  Activity,
  Heart,
  Droplets,
  Menu,
  X,
  ChevronRight
} from "lucide-react";
import Dashboard from "./components/Dashboard";
import RelationshipMap from "./components/RelationshipMap";
import PredictiveAnalytics from "./components/PredictiveAnalytics";
import VoiceAI from "./components/VoiceAI";
import HeatmapView from "./components/HeatmapView";

type View = "home" | "dashboard" | "graph" | "analytics" | "voice" | "heatmap";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "dashboard", label: "Care Dashboard", icon: Activity },
    { id: "graph", label: "Relationship Map", icon: Users },
    { id: "analytics", label: "Predictive AI", icon: Brain },
    { id: "voice", label: "Voice Coordinator", icon: PhoneCall },
    { id: "heatmap", label: "Shortage Heatmap", icon: MapIcon },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-blood-900 selection:text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blood-900/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-nexus-900/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => setCurrentView("home")}
            >
              <div className="bg-blood-600 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.3)] group-hover:scale-110 transition-transform">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block font-serif italic text-xl tracking-tight text-white leading-none">
                  BloodBridge Nexus
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-blood-500 font-bold">
                  AI Relationship Infrastructure
                </span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id as View)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                      currentView === item.id 
                      ? "bg-white text-black shadow-lg" 
                      : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <item.icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                ))}
              </div>
              
              <div className="flex items-center gap-2 bg-red-950/30 border border-red-500/30 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-bold text-red-400 uppercase tracking-tighter">Emergency Swarm Active</span>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-slate-400 hover:text-white rounded-lg"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-white/10 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-3">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id as View);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left font-bold uppercase text-[10px] tracking-widest transition-all ${
                      currentView === item.id 
                      ? "bg-white text-black" 
                      : "text-slate-400 hover:bg-white/5"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          {currentView === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-32 pb-20"
            >
              {/* Hero Section */}
              <section className="relative overflow-hidden pt-10 min-h-[60vh] flex flex-col justify-center">
                <div className="space-y-10 max-w-5xl">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-4"
                  >
                    <div className="h-[1px] w-12 bg-blood-600"></div>
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-blood-500">
                      Partnering with Blood Warriors Foundation
                    </span>
                  </motion.div>
                  
                  <h1 className="text-7xl md:text-9xl font-serif italic tracking-tighter text-white leading-[0.85]">
                    AI that <span className="text-blood-600">remembers</span> compassion.
                  </h1>
                  
                  <p className="text-xl text-slate-400 max-w-2xl leading-relaxed font-light">
                    Transforming donor engagement into a lifelong emotional bond. 
                    Intelligent infrastructure for Thalassemia care that predicts, nurtures, and coordinates at scale.
                  </p>
                  
                  <div className="flex flex-wrap gap-6 pt-4">
                    <button 
                      onClick={() => setCurrentView("dashboard")}
                      className="px-10 py-5 bg-white text-black rounded-full font-bold uppercase text-xs tracking-widest hover:bg-slate-200 transition-all flex items-center gap-3 shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
                    >
                      Enter Coordination Nexus
                      <ChevronRight size={16} />
                    </button>
                    <div className="flex items-center gap-6 px-4">
                       <div className="text-center">
                          <p className="text-2xl font-serif text-white">100K+</p>
                          <p className="text-[9px] uppercase tracking-tighter text-slate-500 font-bold">Patients</p>
                       </div>
                       <div className="h-8 w-[1px] bg-white/10"></div>
                       <div className="text-center">
                          <p className="text-2xl font-serif text-white">60%</p>
                          <p className="text-[9px] uppercase tracking-tighter text-slate-500 font-bold">Retention</p>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Background */}
                <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-blood-900/10 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute top-0 left-0 w-full h-full data-grid opacity-20 pointer-events-none" />
              </section>

              {/* Innovation Modules Preview */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <FeatureCard 
                  icon={Users}
                  title="Relationship Graph"
                  desc="Mapping donor-patient emotional bonds and reliability patterns beyond simple database rows."
                  color="blood"
                />
                <FeatureCard 
                  icon={Brain}
                  title="Predictive Intelligence"
                  desc="Moving from 'Who CAN donate?' to 'Who WILL donate?' with behavioral scoring systems."
                  color="nexus"
                />
                <FeatureCard 
                  icon={MessageSquareHeart}
                  title="Compassion Memory"
                  desc="AI that remembers every interaction to create powerful, life-saving reinforcement loops."
                  color="slate"
                />
              </section>
            </motion.div>
          )}

          {currentView === "dashboard" && <Dashboard key="dashboard" />}
          {currentView === "graph" && <RelationshipMap key="graph" />}
          {currentView === "analytics" && <PredictiveAnalytics key="analytics" />}
          {currentView === "voice" && <VoiceAI key="voice" />}
          {currentView === "heatmap" && <HeatmapView key="heatmap" />}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50">
             <Droplets className="text-blood-600" />
             <span className="font-serif italic text-lg">BloodBridge Nexus</span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-slate-500">
             <span>Optimal Intelligence Routing</span>
             <span>Relational Intelligence v4.2</span>
             <span className="text-white">© 2026 Nexus Infrastructure</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc, color }: { icon: any, title: string, desc: string, color: string }) {
  const themes: Record<string, string> = {
    blood: "border-red-500/20 hover:bg-red-500/10",
    nexus: "border-nexus-500/20 hover:bg-nexus-500/10",
    slate: "border-white/10 hover:bg-white/5",
  };

  return (
    <div className={`p-10 rounded-[2.5rem] border bg-white/5 transition-all group ${themes[color]}`}>
      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 transition-transform">
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="text-2xl font-serif italic mb-4 text-white">{title}</h3>
      <p className="text-slate-400 leading-relaxed font-light">{desc}</p>
    </div>
  );
}
