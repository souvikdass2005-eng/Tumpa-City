import { useState, useEffect } from "react";

export default function EnergyView() {
  const [bIsOptimizing, setBIsOptimizing] = useState(false);
  const [dynamicTip, setDynamicTip] = useState<string>("");
  
  const [activeSegment, setActiveSegment] = useState(() => {
    const raw = typeof window !== "undefined" ? (localStorage.getItem("tumpa_selected_region") || "Bengaluru Tech Grid") : "Bengaluru Tech Grid";
    if (raw.includes("Delhi")) return "TPDDL Loop Sector 2 (Connaught Solar)";
    if (raw.includes("Mumbai")) return "BEST Coastal Loop (Worli)";
    if (raw.includes("Pune")) return "MSEDCL Phase 2 (Hinjewadi)";
    return "BESCOM Sector 7 (ORR Tech Dist.)";
  });
  
  const [segmentLoad, setSegmentLoad] = useState("8.4 MW - Peak Congestion");
  
  const triggerOptAll = async (sectorNum = "7", load = "8.4 MW", status = "Heavy Peak") => {
    setBIsOptimizing(true);
    try {
      const res = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sector: sectorNum, currentLoad: load, currentStatus: status }),
      });
      const data = await res.json();
      if (data.recommendation) {
        setDynamicTip(data.recommendation);
      } else {
        setDynamicTip("Optimize distribution flow on sector grid to drop cumulative peak load by 5.4%.");
      }
    } catch (err) {
      console.error("API error, falling back to cached model recommendation.", err);
      setDynamicTip("Schedule municipal battery arrays for high-efficiency discharges during peak congestion terms.");
    } finally {
      setBIsOptimizing(false);
    }
  };

  useEffect(() => {
    triggerOptAll("7", "8.4 MW", "Trending Up");
  }, []);

  const handleSegmentClick = (name: string, statInfo: string, num: string) => {
    setActiveSegment(name);
    setSegmentLoad(statInfo);
    triggerOptAll(num, statInfo, "Selected Node Update");
  };

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12 animate-fade-in text-[#0D0D0D]">
      {/* Page Title Stamp */}
      <div className="border-b border-[#0D0D0D]/15 pb-6">
        <span className="text-[10px] font-mono tracking-widest text-[#D9363E] uppercase font-bold block mb-1">
          FEEDS & GENERATION
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-black uppercase text-[#0D0D0D]">
          MUNICIPAL GRID BALANCES
        </h1>
        <p className="text-xs md:text-sm font-serif italic text-[#0D0D0D]/70 mt-2">
          Tracking decentralized electricity generation, renewable compositions, and load scaling indicators.
        </p>
      </div>

      {/* KPI Section with Crisp Borders */}
      <section className="grid grid-cols-1 md:grid-cols-3 border border-[#0D0D0D]">
        {/* KPI 1: Energy Saved */}
        <div className="p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#0D0D0D] hover:bg-[#0D0D0D]/5 transition-colors duration-300">
          <p className="font-mono text-[10px] uppercase text-[#0D0D0D]/60 tracking-wider font-bold">GRID LOSS MITIGATION</p>
          <div className="my-4">
            <div className="flex items-baseline gap-1.5">
              <span className="text-5xl font-serif font-black text-[#D9363E]">12%</span>
              <span className="material-symbols-outlined text-[#D9363E] text-sm animate-bounce">trending_up</span>
            </div>
            <p className="text-[11px] font-serif text-[#0D0D0D]/75 italic mt-1">Relative to monthly historical baseline</p>
          </div>
        </div>

        {/* KPI 2: Carbon Reduction */}
        <div className="p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#0D0D0D] hover:bg-[#0D0D0D]/5 transition-colors duration-300">
          <p className="font-mono text-[10px] uppercase text-[#0D0D0D]/60 tracking-wider font-bold">CARBON REDUCTION INDEX</p>
          <div className="my-4">
            <div className="flex items-baseline gap-1.5">
              <span className="text-5xl font-serif font-black text-[#0D0D0D]">18%</span>
              <span className="material-symbols-outlined text-emerald-800 text-sm">eco</span>
            </div>
            <p className="text-[11px] font-serif text-[#0D0D0D]/75 italic mt-1">Equivalent to 450 trees planted weekly</p>
          </div>
        </div>

        {/* KPI 3: Peak Load Status */}
        <div className="p-6 md:p-8 flex flex-col justify-between hover:bg-[#0D0D0D]/5 transition-colors duration-300">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase text-[#0D0D0D]/60 tracking-wider font-bold">PEAK LOAD FREQUENCY</p>
              <div className="flex items-center gap-1 border border-emerald-800/30 bg-emerald-50 px-2 py-0.5 text-[9px] font-mono text-emerald-800 uppercase font-black">
                <span className="w-1.5 h-1.5 bg-emerald-700 rounded-full" />
                <span>Stable</span>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="w-full bg-[#0D0D0D]/10 h-1 rounded-none overflow-hidden">
                <div className="bg-[#D9363E] h-full w-[65%]" />
              </div>
              <p className="text-[10px] font-mono text-[#0D0D0D]/60 tracking-wider">Demand: 4.2 GW / 6.5 GW limit</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Total consumption area chart */}
        <div className="lg:col-span-2 border border-[#0D0D0D] rounded-none p-6 md:p-8 flex flex-col justify-between bg-transparent shadow-sm min-h-[400px]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div>
              <h3 className="text-lg font-serif font-black uppercase text-[#0D0D0D]">Municipal Consumptions (24h)</h3>
              <p className="text-[11px] font-serif italic text-[#0D0D0D]/70">Real-time load frequency balances in Megawatts</p>
            </div>
            <div className="flex border border-[#0D0D0D] p-1 rounded-none text-[9px] font-mono font-bold bg-[#F5F2ED]">
              <button className="px-3.5 py-1.5 bg-[#0D0D0D] text-white">24H LEDGER</button>
              <button className="px-3.5 py-1.5 text-[#0D0D0D]/60 hover:text-[#0D0D0D] transition-colors">7D ARCHIVE</button>
              <button className="px-3.5 py-1.5 text-[#0D0D0D]/60 hover:text-[#0D0D0D] transition-colors">30D ARCHIVE</button>
            </div>
          </div>

          {/* Editorial Area Chart Visualizer using high-contrast black line and sepia fills */}
          <div className="flex-1 w-full relative h-64 flex items-end">
            <svg className="w-full h-full" viewBox="0 0 800 250" preserveAspectRatio="none">
              <defs>
                <linearGradient id="editorial-grad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#D9363E" stopOpacity="0.25"></stop>
                  <stop offset="100%" stopColor="#D9363E" stopOpacity="0.02"></stop>
                </linearGradient>
              </defs>
              <path
                d="M 0,200 Q 100,165 200,185 T 400,98 T 600,140 T 800,75 L 800,250 L 0,250 Z"
                fill="url(#editorial-grad)"
              />
              <path
                d="M 0,200 Q 100,165 200,185 T 400,98 T 600,140 T 800,75"
                fill="none"
                stroke="#D9363E"
                strokeLinecap="round"
                strokeWidth="2.5"
              />
              
              <circle cx="400" cy="98" fill="#D9363E" r="6" />
              <text className="font-mono text-[10px] fill-[#D9363E] font-black" x="415" y="94">
                Peak Load point: 5.2GW
              </text>
            </svg>
          </div>

          {/* Time markers */}
          <div className="flex justify-between items-center border-t border-[#0D0D0D]/15 pt-3 font-mono text-[9px] text-[#0D0D0D]/60 uppercase tracking-widest">
            <span>00:00 (MID)</span>
            <span>06:00 (AM)</span>
            <span>12:00 (NOON)</span>
            <span>18:00 (PM)</span>
            <span>23:59 (NIGHT)</span>
          </div>
        </div>

        {/* AI Optimization insights container */}
        <div className="border border-[#0D0D0D] rounded-none p-6 md:p-8 flex flex-col justify-between bg-transparent shadow-sm gap-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#0D0D0D]/15">
            <span className="material-symbols-outlined text-[#D9363E]" style={{ animationDuration: "15s" }}>
              insights
            </span>
            <h2 className="text-base font-serif font-black uppercase text-[#0D0D0D]">Optimizer Directives</h2>
          </div>

          <div className="space-y-4.5 flex-1 overflow-y-auto pr-1">
            {/* Live Recommendation box */}
            <div className="p-4 border border-[#D9363E] bg-[#D9363E]/5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[9px] text-[#D9363E] uppercase tracking-widest font-black">
                  ACTIVE NETWORK SUGGESTION
                </span>
                <span className="text-[9px] font-mono bg-[#D9363E] text-white px-2 py-0.5 uppercase font-bold">
                  LIVE MODEL
                </span>
              </div>
              {bIsOptimizing ? (
                <div className="space-y-1 py-1">
                  <div className="h-2 w-full bg-[#D9363E]/20 animate-pulse" />
                  <div className="h-2 w-4/5 bg-[#D9363E]/10 animate-pulse" />
                </div>
              ) : (
                <p className="text-xs font-serif leading-relaxed text-[#0D0D0D]/90">
                  {dynamicTip || "Optimal heating cycles and battery dispatch parameters scheduled for Tech Sector limits."}
                </p>
              )}
            </div>

            {/* Recommendation 1 */}
            <div className="p-4 border border-[#0D0D0D]/15 bg-transparent space-y-1.5">
              <div className="flex justify-between items-center text-[9px] font-mono font-bold text-[#D9363E]">
                <span>BATTERY ACCUMULATION SEQ</span>
                <span>READY TO SHIP</span>
              </div>
              <p className="text-xs font-serif text-[#0D0D0D]/75 leading-relaxed">
                Initiate automated sub-unit discharges to buffer localized load demands until late afternoon terms.
              </p>
            </div>

            {/* Recommendation 2 */}
            <div className="p-4 border border-[#0D0D0D]/15 bg-transparent space-y-1.5">
              <div className="flex justify-between items-center text-[9px] font-mono text-[#0D0D0D]/50 font-bold">
                <span>ARRAY 12 RECOVERY</span>
                <span>STANDBY INDICATOR</span>
              </div>
              <p className="text-xs font-serif text-[#0D0D0D]/75 leading-relaxed">
                Dust array panels scheduled within 24 hours. Restores theoretical green energy projections by +2%.
              </p>
            </div>
          </div>

          <button
            onClick={() => triggerOptAll("4", "4.2 GW", "Optimal")}
            disabled={bIsOptimizing}
            className="w-full py-3.5 bg-[#0D0D0D] hover:bg-[#D9363E] text-white font-serif tracking-wider text-[11px] font-black uppercase rounded-none transition-all duration-300 flex justify-center items-center gap-1.5 cursor-pointer shadow-sm"
          >
            {bIsOptimizing ? "Calibrating systems..." : "RUN MUNICIPAL OPTIMIZATION"}
          </button>
        </div>
      </section>

      {/* Energy source distribution details */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-4">
        {/* Composition detail card */}
        <div className="border border-[#0D0D0D] rounded-none p-6 md:p-8 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base font-serif font-black uppercase text-[#0D0D0D]">Source Contributions</h3>
            <p className="text-[11px] font-serif italic text-[#0D0D0D]/70">Proportional source compositions in active microgrids</p>
          </div>

          <div className="h-44 relative w-full flex items-end justify-center">
            <svg className="w-full h-full" viewBox="0 0 600 180" preserveAspectRatio="none">
              {/* Solar layer - warm rosy/sepia */}
              <path
                d="M 0,60 Q 150,45 300,55 T 600,25 L 600,180 L 0,180 Z"
                fill="#D9363E"
                opacity="0.35"
              />
              {/* Wind Layer - clean charcoal/dark */}
              <path
                d="M 0,110 Q 150,123 300,118 T 600,130 L 600,180 L 0,180 Z"
                fill="#0D0D0D"
                opacity="0.25"
              />
              {/* Grid component - clear soft gray */}
              <path
                d="M 0,150 Q 150,158 300,152 T 600,165 L 600,180 L 0,180 Z"
                fill="#0D0D0D"
                opacity="0.1"
              />
            </svg>
          </div>

          {/* Grid legends */}
          <div className="flex justify-center gap-6 font-mono text-[9px] uppercase tracking-wider text-[#0D0D0D] font-bold">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#D9363E]/60 border border-[#D9363E]" />
              <span>Solar arrays</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#0D0D0D]/40 border border-[#0D0D0D]" />
              <span>Wind turbines</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#0D0D0D]/10 border border-[#0D0D0D]/30" />
              <span>Standard Utility</span>
            </div>
          </div>
        </div>

        {/* Satellite Map overview placeholder */}
        <div className="border border-[#0D0D0D] rounded-none overflow-hidden relative shadow-sm min-h-[300px] bg-[#F5F2ED]">
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuQx2QV_B_R084AUWX82uCPDNL1q-rhQFd_pJNI7YbgkaU0l-Y7VTXOPp46eeiaXz9_Fz-0vlzKEpcZF3tzF-gHs8XmbDoY8cX1bl30D04M0xY9fbhPA0p---QRO_2nyy0IJCPtdPTvN6kU5BoMybEeU7s1hJa55afpZ3ccimAYY2wQ_wQgxOrRQvq-cngfPB0_sLv1xO_yqeif6ep-dOP9sLd2M6D0RJOWOHPQIoFlfW1B0bWBP64xTASbVBuy-Rrkda9N9toa_jq"
              className="w-full h-full object-cover opacity-35 filter sepia saturate-50 contrast-125 saturate-125"
              alt="Sector Satellite Map"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#F5F2ED] via-transparent to-transparent z-10" />

          {/* Pulsing visual nodes overlays with Editorial Crimson highlights */}
          <div
            onClick={() => handleSegmentClick("Sector 7 (Tech Dist.)", "8.4 MW - Peak Power Draw", "7")}
            className="absolute top-[35%] left-[45%] z-20 cursor-pointer group/node"
          >
            <div className="w-4 h-4 bg-[#D9363E] rounded-full animate-ping opacity-75 absolute" />
            <div className="w-4 h-4 bg-[#D9363E] rounded-full relative border-2 border-[#F5F2ED] shadow-md group-hover/node:scale-125 transition-transform" />
          </div>

          <div
            onClick={() => handleSegmentClick("Sector 3 (Residential SOMA)", "4.8 MW - Balanced Grid Load", "3")}
            className="absolute top-[60%] left-[72%] z-20 cursor-pointer group/node"
          >
            <div className="w-4 h-4 bg-[#0D0D0D] rounded-full animate-ping opacity-75 absolute" />
            <div className="w-4 h-4 bg-[#0D0D0D] rounded-full relative border-2 border-[#F5F2ED] shadow-md group-hover/node:scale-125 transition-transform" />
          </div>

          {/* Hotspot details overlay float */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end gap-4 bg-[#F5F2ED] border border-[#0D0D0D] p-4 shadow-md text-[#0D0D0D]">
            <div>
              <span className="text-[9px] font-mono text-[#D9363E] uppercase tracking-widest font-bold">
                MUNICIPAL MONITOR HOTSPOT
              </span>
              <h4 className="text-base font-serif font-black uppercase mt-0.5 text-[#0D0D0D]">{activeSegment}</h4>
              <p className="font-mono text-xs text-[#0D0D0D]/75">{segmentLoad}</p>
            </div>
            <span className="material-symbols-outlined text-[#0D0D0D] text-base font-bold">
              fullscreen
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
