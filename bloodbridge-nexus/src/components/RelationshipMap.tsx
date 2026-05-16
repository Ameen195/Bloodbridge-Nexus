import React, { useEffect, useRef } from "react";
import * as d3 from "d3";
import { motion } from "motion/react";
import { Users } from "lucide-react";
import { cn } from "@/src/lib/utils";

const data = {
  nodes: [
    { id: "Aarya", type: "patient", group: 1 },
    { id: "Ravi", type: "donor", group: 2 },
    { id: "Kiran", type: "donor", group: 2 },
    { id: "Sneha", type: "donor", group: 2 },
    { id: "Anand", type: "donor", group: 2 },
    { id: "Hospital A", type: "hospital", group: 3 },
  ],
  links: [
    { source: "Aarya", target: "Ravi", value: 10 },
    { source: "Aarya", target: "Kiran", value: 8 },
    { source: "Aarya", target: "Sneha", value: 5 },
    { source: "Aarya", target: "Anand", value: 2 },
    { source: "Aarya", target: "Hospital A", value: 1 },
    { source: "Ravi", target: "Hospital A", value: 1 },
    { source: "Kiran", target: "Hospital A", value: 1 },
  ]
};

export default function RelationshipMap() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 500;

    const svg = d3.select(svgRef.current)
      .attr("viewBox", [0, 0, width, height]);

    svg.selectAll("*").remove();

    const simulation = d3.forceSimulation(data.nodes as any)
      .force("link", d3.forceLink(data.links).id((d: any) => d.id))
      .force("charge", d3.forceManyBody().strength(-1000))
      .force("center", d3.forceCenter(width / 2, height / 2));

    const link = svg.append("g")
      .attr("stroke", "#e2e8f0")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(data.links)
      .join("line")
      .attr("stroke-width", d => Math.sqrt(d.value) * 2);

    const node = svg.append("g")
      .selectAll("g")
      .data(data.nodes)
      .join("g")
      .call(d3.drag<any, any>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended));

    node.append("circle")
      .attr("r", d => d.type === 'patient' ? 35 : 22)
      .attr("fill", d => d.type === 'patient' ? "#e11d48" : d.type === 'hospital' ? "#ffffff" : "#14b8a6")
      .attr("stroke", d => d.type === 'hospital' ? "#000" : "rgba(255,255,255,0.1)")
      .attr("stroke-width", 2)
      .attr("filter", d => d.type === 'patient' ? "drop-shadow(0 0 10px rgba(220,38,38,0.5))" : "none");

    node.append("text")
      .text(d => d.id)
      .attr("x", 0)
      .attr("y", d => d.type === 'patient' ? 55 : 40)
      .attr("text-anchor", "middle")
      .attr("font-family", "Playfair Display")
      .attr("font-style", "italic")
      .attr("font-size", "14px")
      .attr("font-weight", "500")
      .attr("fill", "#ffffff");

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y)
        .attr("stroke", "rgba(255,255,255,0.05)");

      node
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <div className="space-y-1">
          <h2 className="text-4xl font-serif italic text-white leading-tight">Relationship Graph Engine</h2>
          <p className="text-slate-500 font-light italic">Mapping the intelligent micro-community around Patient <strong className="text-white">Aarya</strong>.</p>
        </div>
        <div className="flex gap-6">
          <LegendItem color="bg-blood-600" label="Patient" />
          <LegendItem color="bg-nexus-500" label="Donor" />
          <LegendItem color="bg-white border border-white/10" label="Facility" />
        </div>
      </div>

      <div className="bg-white/5 rounded-[3rem] border border-white/5 shadow-2xl overflow-hidden min-h-[600px] relative group">
        <svg ref={svgRef} className="w-full h-full cursor-move" />
        
        {/* Graph Legend Overlay */}
        <div className="absolute bottom-10 left-10 p-8 glass rounded-[2rem] max-w-sm space-y-6">
          <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] text-slate-500">Node Insight Engine</h4>
          <p className="text-sm font-light leading-relaxed text-slate-300 italic">
            <strong className="text-white">Ravi Kumar</strong> represents the strongest relational node. 92% reliability score with recurring monthly donations.
          </p>
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
               <span>Engagement Intensity</span>
               <span className="text-white">92.4%</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-blood-600 w-3/4 shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
            </div>
          </div>
        </div>

        <div className="absolute top-10 right-10 p-4 opacity-5 pointer-events-none">
           <Users size={200} className="text-white" />
        </div>
      </div>
    </motion.div>
  );
}

function LegendItem({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
      <span className={cn("w-3 h-3 rounded-full", color)} /> {label}
    </div>
  );
}
