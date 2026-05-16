import React from "react";
import { motion } from "motion/react";
import { 
  Users, 
  Droplets, 
  Search, 
  AlertCircle,
  Bell,
  Clock,
  CheckCircle2,
  MoreVertical,
  Brain,
  Heart,
  MessageSquareHeart,
  ShieldAlert
} from "lucide-react";
import { cn } from "@/src/lib/utils";

const activeRequests = [
  { id: "1", patient: "Aarya Sharma", type: "B+", units: 2, status: "Matching", urgency: "Critical", time: "14m ago" },
  { id: "2", patient: "Rahul Verma", type: "O-", units: 1, status: "Donor Found", urgency: "Emergency", time: "32m ago" },
  { id: "3", patient: "Sita Devi", type: "AB+", units: 2, status: "Pending", urgency: "High", time: "1h ago" },
];

const primaryDonors = [
  { name: "Ravi Teja", type: "B+", score: 92, lastDonation: "3 months ago", status: "Active" },
  { name: "Kiran Kumar", type: "B+", score: 84, lastDonation: "2 months ago", status: "Active" },
  { name: "Sneha Reddy", type: "B+", score: 78, lastDonation: "4 months ago", status: "Active" },
];

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-10"
    >
      {/* Header Stat Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Active Micro-Communities" value="1,284" icon={Users} color="nexus" />
        <StatCard title="Total Donations" value="48,902" icon={Droplets} color="blood" />
        <StatCard title="AI Accuracy Rate" value="94.2%" icon={Brain} color="slate" />
        <StatCard title="Lives Impacted" value="12,400+" icon={Heart} color="blood" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Active Requests Column */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between border-b border-white/5 pb-6">
            <h2 className="text-3xl font-serif italic text-white flex items-center gap-4">
              <AlertCircle className="text-blood-600 w-8 h-8" />
              Care Coordination Active
            </h2>
            <button className="text-[10px] uppercase font-bold tracking-widest text-slate-500 hover:text-white transition-colors">
              Live Feed
            </button>
          </div>
          
          <div className="space-y-4">
            {activeRequests.map((req) => (
              <RequestCard key={req.id} request={req} />
            ))}
          </div>

          {/* AI Burnout Monitor */}
          <div className="p-10 rounded-[2.5rem] bg-indigo-950/20 border border-indigo-500/20 text-white overflow-hidden relative group">
            <div className="relative z-10 space-y-8">
              <div className="flex items-center gap-3 text-indigo-400 font-mono text-[10px] uppercase tracking-[0.3em] font-bold">
                <ShieldAlert size={14} />
                Burnout Prevention Engine
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-serif italic text-white">System Resilience Hub</h3>
                <p className="text-slate-400 text-base max-w-md font-light leading-relaxed">
                  Our AI has automatically rotated 4 reliable donors from active rotation to prevent fatigue this week. 
                  Shifting priority to Secondary Circle.
                </p>
              </div>
              <div className="flex gap-12 pt-4">
                <div>
                  <div className="text-4xl font-serif italic text-nexus-400">12%</div>
                  <div className="text-[9px] uppercase font-bold text-slate-500 tracking-[0.2em] mt-1">Avg Fatigue Score</div>
                </div>
                <div>
                  <div className="text-4xl font-serif italic text-blood-400">140</div>
                  <div className="text-[9px] uppercase font-bold text-slate-500 tracking-[0.2em] mt-1">Donors Resting</div>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-80 h-full bg-indigo-600/5 blur-[100px] rounded-full translate-x-1/2 group-hover:scale-110 transition-transform" />
          </div>
        </div>

        {/* Primary Donors / Secondary Column */}
        <div className="lg:col-span-4 space-y-10">
          <div className="space-y-6">
            <h2 className="text-2xl font-serif italic text-white">Primary Circle Nodes</h2>
            <div className="space-y-4">
              {primaryDonors.map((donor) => (
                <DonorCard key={donor.name} donor={donor} />
              ))}
            </div>
          </div>

          {/* Smart Outreach Generator */}
          <div className="p-8 rounded-[2rem] border border-white/5 bg-white/5 space-y-6 relative group overflow-hidden">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600/10 rounded-xl flex items-center justify-center text-red-500">
                <MessageSquareHeart size={20} />
              </div>
              <h3 className="font-serif italic text-xl text-white">
                Compassion Memory
              </h3>
            </div>
            
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
              AI Insight: Personalize Outreach for <span className="text-white">Ravi Teja</span>
            </p>
            
            <blockquote className="relative p-5 bg-black/40 rounded-2xl text-xs leading-relaxed text-slate-300 italic border border-white/5">
              <span className="absolute -top-2 left-4 text-4xl text-white/5 font-serif select-none">“</span>
              "3 months ago, your donation helped Aarya recover. She needs your help again. Estimated time: 2 hours. We remember your impact, Ravi."
            </blockquote>

            <button className="w-full py-4 bg-white text-black rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-slate-200 transition-all">
              Commit & Send Message
            </button>
            
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-red-600/5 blur-3xl rounded-full" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  const colorMap: any = {
    blood: "text-blood-500 bg-blood-600/5 border-blood-500/10",
    nexus: "text-nexus-500 bg-nexus-600/5 border-nexus-500/10",
    slate: "text-slate-400 bg-white/5 border-white/10",
  };
  return (
    <div className={cn("p-8 rounded-[2rem] border flex flex-col gap-4 bg-white/5 relative overflow-hidden group hover:bg-white/10 transition-all", colorMap[color])}>
      <Icon size={24} className="relative z-10 transition-transform group-hover:scale-110" />
      <div className="relative z-10">
        <div className="text-3xl font-serif italic text-white tracking-tight">{value}</div>
        <div className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">{title}</div>
      </div>
      <div className={cn("absolute -bottom-8 -right-8 w-24 h-24 blur-[40px] opacity-20 rounded-full", color === 'blood' ? 'bg-blood-600' : color === 'nexus' ? 'bg-nexus-600' : 'bg-slate-600')} />
    </div>
  );
}

function RequestCard({ request }: any) {
  return (
    <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center font-serif italic text-2xl text-white group-hover:scale-110 transition-transform">
            {request.type}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h4 className="font-serif italic text-xl text-white underline decoration-white/10 decoration-2 underline-offset-4">{request.patient}</h4>
              <span className={cn(
                "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border",
                request.urgency === "Critical" ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-orange-500/20 text-orange-400 border-orange-500/30"
              )}>
                {request.urgency}
              </span>
            </div>
            <p className="text-xs text-slate-500 flex items-center gap-2 font-medium">
              <Clock size={12} className="text-slate-600" /> {request.time} • {request.units} units needed
            </p>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="text-right hidden sm:block">
            <div className="text-[9px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-1">Live Status</div>
            <div className="text-sm font-semibold text-nexus-400 italic font-serif h-5 flex items-center justify-end gap-2">
              <span className="w-1.5 h-1.5 bg-nexus-500 rounded-full animate-pulse" />
              {request.status}
            </div>
          </div>
          <button className="p-3 text-slate-500 hover:bg-white/10 rounded-2xl transition-all">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

function DonorCard({ donor }: any) {
  return (
    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500 border border-white/10 group-hover:rotate-12 transition-transform">
            <Users size={24} />
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-nexus-600 rounded-lg border-2 border-[#050505] flex items-center justify-center text-[10px] text-white font-bold">
            {donor.type}
          </div>
        </div>
        <div>
          <h4 className="font-serif italic text-lg text-white leading-none mb-1">{donor.name}</h4>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Memory Index: {donor.score}%</p>
        </div>
      </div>
      <div className="text-right">
        <div className="text-[9px] text-slate-600 font-bold uppercase tracking-widest mb-0.5">Last Cycle</div>
        <div className="text-xs font-semibold text-slate-400 italic font-serif">{donor.lastDonation}</div>
      </div>
    </div>
  );
}
