import React from "react";
import { motion } from "motion/react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from "recharts";
import { Brain, TrendingUp, Zap, Target } from "lucide-react";
import { cn } from "@/src/lib/utils";

const predictionData = [
  { name: "Ravi", prob: 92, speed: 8, history: 100 },
  { name: "Kiran", prob: 84, speed: 15, history: 85 },
  { name: "Sneha", prob: 78, speed: 22, history: 90 },
  { name: "Anand", prob: 71, speed: 45, history: 40 },
  { name: "Vikram", prob: 65, speed: 60, history: 55 },
];

const fatigueData = [
  { name: "Active", value: 65, color: "#14b8a6" },
  { name: "Fatigued", value: 15, color: "#f43f5e" },
  { name: "Recovering", value: 20, color: "#f59e0b" },
];

export default function PredictiveAnalytics() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <h2 className="text-5xl font-serif italic text-white tracking-tight">Predictive Donor Intelligence</h2>
          <p className="text-slate-500 font-light text-lg">From <span className="italic">"Who CAN donate?"</span> to <span className="text-white font-medium italic">"Who WILL donate?"</span></p>
        </div>
        <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10 shadow-xl">
          <div className="px-6 py-3 bg-red-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-3">
            <Zap size={14} className="fill-white" /> AI Engine Active
          </div>
          <div className="px-4 py-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
            Cycle: 142ms
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Probability Chart */}
        <div className="lg:col-span-7 p-10 bg-white/5 rounded-[3rem] border border-white/10 shadow-2xl space-y-10 group relative overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-red-600/10 text-red-500 rounded-2xl border border-red-500/10">
              <TrendingUp size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-serif italic text-white">Engagement Likelihood Index</h3>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Behavioral prediction for current care cycle</p>
            </div>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={predictionData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 11, fontWeight: 700 }}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    borderRadius: '20px', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)' 
                  }}
                />
                <Bar dataKey="prob" radius={[12, 12, 12, 12]} barSize={45}>
                  {predictionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.prob > 80 ? '#e11d48' : '#be123c'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5">
            <InsightItem label="Confidence" value="94.2%" />
            <InsightItem label="Variables" value="84 Unique" />
            <InsightItem label="Data Scale" value="PETA-IO" />
          </div>
          
          <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
            <TrendingUp size={200} className="text-white" />
          </div>
        </div>

        {/* Behavioral Scoring & Fatigue */}
        <div className="lg:col-span-5 space-y-8">
          <div className="p-10 bg-slate-900 border border-white/5 rounded-[3rem] shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white/5 text-white rounded-2xl border border-white/10 backdrop-blur-md">
                  <Brain size={28} />
                </div>
                <h3 className="text-2xl font-serif italic text-white">Intelligence Parameters</h3>
              </div>
              
              <div className="space-y-6">
                <ScoreBar label="Response Velocity" value={88} icon={Zap} color="text-amber-500" />
                <ScoreBar label="Historical Reliability" value={95} icon={Target} color="text-nexus-500" />
                <ScoreBar label="Semantic Sentiment" value={76} icon={TrendingUp} color="text-blue-500" />
              </div>

              <div className="p-5 bg-black/40 border border-white/5 rounded-2xl text-[10px] leading-relaxed text-slate-500 font-mono italic">
                // System Update: Adjusting Ravi's weight due to consistent evening response pattern. 
                // Contextual matching confirmed for A- cases.
              </div>
            </div>
            {/* Background Blob */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-red-600/5 blur-[120px] rounded-full group-hover:scale-125 transition-transform" />
          </div>

          <div className="p-10 bg-white/5 border border-white/10 rounded-[3rem] shadow-xl">
            <h3 className="text-xl font-serif italic text-white mb-8">Ecosystem Health: Donor Fatigue</h3>
            <div className="flex items-center justify-between">
              <div className="h-[180px] w-[180px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={fatigueData}
                        innerRadius={55}
                        outerRadius={75}
                        paddingAngle={8}
                        dataKey="value"
                        stroke="none"
                      >
                        {fatigueData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                 </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-4 pl-10">
                {fatigueData.map(item => (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.1)]" style={{ backgroundColor: item.color }} />
                      <span className="text-slate-400 font-bold uppercase tracking-widest">{item.name}</span>
                    </div>
                    <span className="font-serif italic text-white text-lg">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function InsightItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="text-center">
      <div className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.2em] mb-1">{label}</div>
      <div className="text-xl font-serif italic text-white leading-tight">{value}</div>
    </div>
  );
}

function ScoreBar({ label, value, icon: Icon, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <div className="flex items-center gap-2">
          <Icon size={14} className={color} />
          <span className="font-medium text-slate-300">{label}</span>
        </div>
        <span className="font-bold">{value}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay: 0.5 }}
          className={cn("h-full bg-current", color.replace('text-', 'bg-'))} 
        />
      </div>
    </div>
  );
}
