import React from "react";
import { motion } from "motion/react";
import { Map as MapIcon, ShieldAlert, Thermometer, Wind, Calendar, Info } from "lucide-react";
import { cn } from "@/src/lib/utils";

const cities = ["Hyderabad", "Vizag", "Vijayawada", "Khammam", "Warangal"];
const types = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];

// Mock shortage data: 0-10 (0=No threat, 10=Critical Shortage)
const shortageData = cities.map(city => 
  types.map(() => Math.floor(Math.random() * 10))
);

export default function HeatmapView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <h2 className="text-5xl font-serif italic text-white tracking-tight">Strategic Forecasting</h2>
          <p className="text-slate-500 font-light text-lg">Predictive shortage mapping for the <span className="text-white italic">Care Ecosystem</span>.</p>
        </div>
        
        <div className="flex gap-4 p-2 bg-white/5 rounded-2xl border border-white/10 shadow-huge">
          <button className="px-6 py-3 bg-white text-black rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-xl transition-all">7-Day Cycle</button>
          <button className="px-6 py-3 text-slate-500 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">30-Day Trend</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* New Spatial Heatmap Grid */}
        <div className="lg:col-span-3 space-y-10">
          <div className="p-10 bg-white/[0.02] rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 flex flex-col gap-8">
              {cities.map((city, cityIdx) => (
                <div key={city} className="flex flex-col gap-4">
                  <div className="flex justify-between items-end px-2">
                    <span className="text-2xl font-serif italic text-white">{city}</span>
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">Regional Density</span>
                  </div>
                  <div className="grid grid-cols-8 gap-3">
                    {types.map((type, typeIdx) => {
                      const level = shortageData[cityIdx][typeIdx];
                      return (
                        <div key={`${city}-${type}`} className="space-y-2 group/cell relative">
                          <motion.div 
                            whileHover={{ scale: 1.1 }}
                            className={cn(
                              "aspect-square rounded-2xl shadow-2xl transition-all cursor-help relative border border-white/5",
                              level > 8 ? "bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.3)] animate-pulse" :
                              level > 6 ? "bg-red-400/60" :
                              level > 4 ? "bg-orange-500/40" :
                              level > 2 ? "bg-nexus-500/20" : "bg-white/5"
                            )}
                          >
                             {/* Small Label inside cell */}
                             <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white/10 select-none group-hover/cell:text-white/40 transition-colors">{type}</span>
                          </motion.div>
                          
                          {/* Tooltip */}
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 p-3 bg-slate-900 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white whitespace-nowrap opacity-0 group-hover/cell:opacity-100 pointer-events-none transition-all z-50 shadow-huge translate-y-2 group-hover/cell:translate-y-0">
                             {city} • {type}: <span className={level > 7 ? "text-red-500" : "text-nexus-400"}>{level}/10 Risk</span>
                          </div>

                          <div className="text-center text-[9px] font-bold text-slate-600 uppercase tracking-tighter">{type}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Strategic Legend */}
            <div className="mt-12 flex items-center gap-10 justify-center border-t border-white/5 pt-10">
              <LegendItem color="bg-white/5" label="Optimal Reserve" />
              <LegendItem color="bg-nexus-500/20" label="Sustained" />
              <LegendItem color="bg-orange-400/40" label="Elevated Monitoring" />
              <LegendItem color="bg-red-400/60" label="High Vulnerability" />
              <LegendItem color="bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.3)]" label="Critical Response" />
            </div>
            
            {/* Background Map Overlay */}
            <div className="absolute top-0 right-0 -z-10 opacity-[0.02] pointer-events-none p-10 group-hover:opacity-[0.04] transition-all duration-1000 scale-110 group-hover:scale-100">
              <MapIcon size={600} className="text-white" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PredictorFactor icon={Calendar} title="Wedding Season" impact="+22%" desc="Increases demand significantly in regional marriage halls" />
            <PredictorFactor icon={Wind} title="Viral Heatwave" impact="+12%" desc="Projected rise in B+ requirements across the plateau" />
            <PredictorFactor icon={Thermometer} title="Donor Holidays" impact="-18%" desc="Upcoming long weekends reduce scheduled donor visits" />
          </div>
        </div>

        {/* Action Column */}
        <div className="space-y-10">
          <div className="p-10 bg-red-600/10 border border-red-500/20 text-white rounded-[3rem] shadow-2xl space-y-8 relative overflow-hidden group">
            <div className="w-16 h-16 bg-red-600/20 rounded-[1.5rem] flex items-center justify-center border border-red-500/30">
              <ShieldAlert size={36} className="text-red-500" />
            </div>
            <h3 className="text-3xl font-serif italic text-white leading-tight">Proactive Response Node</h3>
            <p className="text-base text-slate-400 leading-relaxed font-light italic">
              AI predicts a critical <strong className="text-white">O- Shortage</strong> in Hyderabad starting May 22nd.
            </p>
            <div className="space-y-4 pt-4 relative z-10">
              <button className="w-full py-5 bg-white text-black rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-slate-200 transition-all">
                Activate Swarm
              </button>
              <button className="w-full py-5 bg-black/40 text-white rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] border border-white/10 hover:bg-white/5 transition-colors">
                Alert Dispatch
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-600/10 blur-[80px] rounded-full group-hover:scale-150 transition-transform" />
          </div>

          <div className="p-10 bg-slate-900 border border-white/10 rounded-[3rem] space-y-6">
             <div className="flex items-center gap-3 text-[9px] font-bold text-slate-500 uppercase tracking-[0.3em]">
                <Info size={16} className="text-nexus-500" /> Infrastructure Analysis
             </div>
             <p className="text-xs text-slate-400 leading-relaxed font-light italic">
              Forecasting model aggregates data from 42 hospital logs, movement patterns, and city festival calendars. 
              <br/><br/>
              <span className="text-white font-bold font-sans not-italic">INTEGRITY: 89.4%</span>
             </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PredictorFactor({ icon: Icon, title, impact, desc }: any) {
  return (
    <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 space-y-4 group hover:bg-white/10 transition-all">
      <div className="flex items-center justify-between">
        <Icon size={24} className="text-slate-600 group-hover:text-white transition-colors" />
        <span className={cn(
          "text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest",
          impact.startsWith('+') ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-nexus-500/10 text-nexus-400 border border-nexus-500/20"
        )}>
          {impact}
        </span>
      </div>
      <h4 className="font-serif italic text-xl text-white">{title}</h4>
      <p className="text-[11px] text-slate-500 leading-relaxed font-light italic">{desc}</p>
    </div>
  );
}

function LegendItem({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-3 text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em]">
      <div className={cn("w-3 h-3 rounded-full", color)} />
      {label}
    </div>
  );
}
