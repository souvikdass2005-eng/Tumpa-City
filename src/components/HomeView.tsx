import { ViewState } from "../types";

interface HomeViewProps {
  onNavigate: (view: ViewState) => void;
  onShowDemo: () => void;
}

export default function HomeView({ onNavigate, onShowDemo }: HomeViewProps) {
  const selectedRegion = typeof window !== "undefined" ? (localStorage.getItem("tumpa_selected_region") || "Bengaluru Tech Grid") : "Bengaluru Tech Grid";
  const selectedCoord = typeof window !== "undefined" ? (localStorage.getItem("tumpa_selected_coord") || "12.9716° N, 77.5946° E") : "12.9716° N, 77.5946° E";

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-16 animate-fade-in text-[#0D0D0D]">
      {/* Editorial Press Topline Header Strip */}
      <div className="border-b border-[#0D0D0D]/15 pb-4 flex flex-col md:flex-row justify-between gap-2 text-[10px] md:text-[11px] tracking-[0.15em] uppercase font-serif font-bold text-[#0D0D0D]/60">
        <div>Active Region: {selectedRegion}</div>
        <div>Urban Autonomy Archive</div>
        <div>Coordinates: {selectedCoord}</div>
      </div>

      {/* Hero Display Header */}
      <section className="relative min-h-[50vh] flex flex-col items-start justify-between pt-6 md:pt-12 pb-6 border-b border-[#0D0D0D]/15">
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 border border-[#0D0D0D] px-3.5 py-1 text-[9px] tracking-widest uppercase font-serif font-bold bg-[#D9363E]/5 text-[#D9363E]">
            <span className="w-1.5 h-1.5 bg-[#D9363E] rounded-full animate-pulse"></span>
            <span>SYSTEM ON • RESILIENT MATRIX v4.2</span>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-5xl md:text-8xl font-serif font-black tracking-tighter text-[#0D0D0D] leading-[0.9] uppercase">
              TUMPA <br />
              <span className="text-serif font-light italic text-[#D9363E] lowercase">city.</span>
            </h1>
            <h2 className="text-2xl md:text-4xl font-serif font-light italic text-[#0D0D0D]/90 mt-4">
              Building Smarter, Greener Urban Spheres through Al.
            </h2>
          </div>
          
          <p className="text-sm md:text-base text-[#0D0D0D]/75 max-w-2xl leading-relaxed font-serif">
            A real-time structural ledger optimizing decentralized waste logistics, smart power routing, emissions tracking, and microgrid composition. Orchestrating a symphony of concrete and spirit.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <button
              onClick={() => onNavigate("waste")}
              className="w-full sm:w-auto px-8 py-4 bg-[#0D0D0D] hover:bg-[#D9363E] text-[#F5F2ED] font-serif uppercase tracking-wider text-[11px] font-bold rounded-none transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">analytics</span>
              Start Monitoring
            </button>
            <button
              onClick={onShowDemo}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-[#0D0D0D] text-[#0D0D0D] hover:bg-[#0D0D0D]/5 font-serif uppercase tracking-wider text-[11px] font-bold rounded-none transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">play_circle</span>
              Simulate Core Scenarios
            </button>
          </div>
        </div>
      </section>

      {/* Hero Stats Layout */}
      <section className="grid grid-cols-1 md:grid-cols-3 border border-[#0D0D0D] bg-white/40 backdrop-blur-sm">
        {/* Stat Card 1: Sustainability Score */}
        <div className="p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#0D0D0D] hover:bg-[#0D0D0D]/5 transition-colors duration-300">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#0D0D0D]/60 font-bold">Sustainability Index</span>
            <span className="material-symbols-outlined text-[#D9363E] text-xl animate-pulse">eco</span>
          </div>
          <div className="my-6">
            <div className="flex items-baseline gap-1">
              <span className="text-6xl font-serif font-black text-[#0D0D0D]">94</span>
              <span className="text-sm text-[#0D0D0D]/60 font-serif italic">/ 100 max</span>
            </div>
            <div className="w-full h-1 bg-[#0D0D0D]/15 mt-3">
              <div className="h-full bg-[#D9363E] w-[94%]" />
            </div>
          </div>
          <p className="text-[10px] text-[#D9363E] font-serif font-bold uppercase tracking-wider flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">trending_up</span>
            +4.2% carbon offset this term
          </p>
        </div>

        {/* Stat Card 2: Energy Metrics */}
        <div className="p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#0D0D0D] hover:bg-[#0D0D0D]/5 transition-colors duration-300">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#0D0D0D]/60 font-bold">Real-Time Grid Draw</span>
            <div className="flex items-center gap-1 border border-[#D9363E]/30 bg-[#D9363E]/10 px-2.5 py-0.5 text-[9px] font-mono text-[#D9363E] font-bold uppercase">
              <span className="w-1.5 h-1.5 bg-[#D9363E] rounded-full animate-ping" />
              Live
            </div>
          </div>
          <div className="my-5 space-y-2.5">
            <div className="flex justify-between items-center py-1 border-b border-[#0D0D0D]/10">
              <span className="text-xs font-serif text-[#0D0D0D]/80">Municipal Load Draw</span>
              <span className="font-mono text-xs text-[#0D0D0D] font-bold">12.4 GW</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[#0D0D0D]/10">
              <span className="text-xs font-serif text-[#0D0D0D]/80">Renewables Profile</span>
              <span className="font-mono text-xs text-[#D9363E] font-bold">68%</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-xs font-serif text-[#0D0D0D]/80">CO2 Mitigated Today</span>
              <span className="font-mono text-xs text-[#0D0D0D] font-bold">1.2k Tons</span>
            </div>
          </div>
          <p className="text-[10px] text-[#0D0D0D]/50 font-serif">Grid frequencies stable across major districts.</p>
        </div>

        {/* Stat Card 3: Traffic Insight */}
        <div className="p-6 md:p-8 flex flex-col justify-between hover:bg-[#0D0D0D]/5 transition-colors duration-300">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#0D0D0D]/60 font-bold">Transit Flow Load</span>
            <span className="material-symbols-outlined text-[#0D0D0D] text-lg">traffic</span>
          </div>
          <div className="my-5 relative h-16 bg-transparent border border-[#0D0D0D]/15 rounded-none overflow-hidden flex flex-col justify-center px-4 space-y-2">
            <div className="h-[2px] w-full bg-[#0D0D0D]/10 relative overflow-hidden">
              <div className="absolute h-full w-[40%] bg-[#D9363E] rounded-none animate-marquee-move" style={{ animationDuration: "3s" }} />
            </div>
            <div className="h-[2px] w-full bg-[#0D0D0D]/10 relative overflow-hidden">
              <div className="absolute h-full w-[50%] bg-[#0D0D0D] rounded-none animate-marquee-move" style={{ animationDuration: "5s", animationDelay: "1s" }} />
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-serif text-[#0D0D0D]/60 uppercase tracking-wider">Calibrated velocity flow</span>
            <span className="text-sm font-mono font-bold text-[#D9363E]">88% optimal</span>
          </div>
        </div>
      </section>

      {/* Holistic View Section */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div className="max-w-xl space-y-3">
            <h2 className="text-3xl font-serif font-black tracking-tight uppercase text-[#0D0D0D]">
              A Holistic Registry of Urban Health
            </h2>
            <p className="text-sm md:text-base font-serif text-[#0D0D0D]/75 leading-relaxed">
              Synthesizing millions of live telemetry variables to balance residential load demands, route utility vehicles, and achieve carbon neutral indices.
            </p>
          </div>
          <button
            onClick={() => onNavigate("portal")}
            className="flex items-center gap-2 bg-transparent border border-[#0D0D0D] px-5 py-2.5 hover:bg-[#0D0D0D] hover:text-[#F5F2ED] text-[10px] font-serif uppercase tracking-wider font-bold transition-all cursor-pointer rounded-none"
          >
            <span className="material-symbols-outlined text-xs">sensors</span>
            Explore Portal Sensors
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Editorial Profile Section */}
          <div className="md:col-span-8 border border-[#0D0D0D] rounded-none p-6 md:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group">
            <div className="space-y-6 max-w-lg relative z-10">
              <span className="text-[10px] font-mono text-[#D9363E] uppercase tracking-widest font-bold block">
                Tumpa Neural Core Matrix
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-black text-[#0D0D0D] leading-tight uppercase">
                Dynamic Operations Scheduler
              </h3>
              <p className="text-[#0D0D0D]/80 text-xs md:text-sm leading-relaxed font-serif">
                Configured with real-time feedback thresholds. The system coordinates municipal waste collection paths, forecasts regional load spikes, and deploys electric utility vehicles immediately as sensor queues are reached.
              </p>
            </div>
            <div className="mt-8 relative z-10 bg-transparent border-t border-[#0D0D0D]/15 pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-[#0D0D0D]/50 uppercase font-bold">Connected Nodes</span>
                  <p className="text-xl font-serif text-[#0D0D0D] font-black">2,481</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-[#0D0D0D]/50 uppercase font-bold">Edge Latency</span>
                  <p className="text-xl font-serif text-[#D9363E] font-black">14ms</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-[#0D0D0D]/50 uppercase font-bold">Telemetry Points</span>
                  <p className="text-xl font-serif text-[#0D0D0D] font-black">8.2M pts</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-[#0D0D0D]/50 uppercase font-bold">Carbon Mitigated</span>
                  <p className="text-xl font-serif text-[#D9363E] font-black">$2.4M</p>
                </div>
              </div>
            </div>
          </div>

          {/* Side Editorial Teaser Links */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <div
              onClick={() => onNavigate("energy")}
              className="flex-1 border border-[#0D0D0D] hover:border-[#D9363E] bg-transparent rounded-none p-6 flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full border border-[#0D0D0D] flex items-center justify-center mb-3 group-hover:bg-[#D9363E] group-hover:border-[#D9363E] group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined text-lg">bolt</span>
              </div>
              <h4 className="font-serif font-bold text-[#0D0D0D] group-hover:text-[#D9363E] uppercase tracking-wide text-xs transition-colors duration-300">Energy & Feeder Balancers</h4>
              <p className="text-[10px] text-[#0D0D0D]/60 mt-1 font-serif italic">Real-time wind solar grids and microgrid composability</p>
            </div>

            <div
              onClick={() => onNavigate("waste")}
              className="flex-1 border border-[#0D0D0D] hover:border-[#D9363E] bg-transparent rounded-none p-6 flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full border border-[#0D0D0D] flex items-center justify-center mb-3 group-hover:bg-[#D9363E] group-hover:border-[#D9363E] group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined text-lg">delete_sweep</span>
              </div>
              <h4 className="font-serif font-bold text-[#0D0D0D] group-hover:text-[#D9363E] uppercase tracking-wide text-xs transition-colors duration-300">Waste & Recycles</h4>
              <p className="text-[10px] text-[#0D0D0D]/60 mt-1 font-serif italic">Clean routing algorithms and fill capacity telemetry</p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Styled Footer Callout */}
      <section className="relative bg-[#D9363E] text-white p-8 md:p-12 text-left rounded-none overflow-hidden border border-[#D9363E]">
        <div className="relative z-10 space-y-6 max-w-2xl">
          <div className="border-b border-white/20 pb-3 text-[9px] md:text-[10px] tracking-widest uppercase font-serif font-bold text-white/80">
            Citizen Engagement Directive
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-black tracking-tight uppercase leading-none">
            Join the Metropolis.
          </h2>
          <p className="text-white/80 text-xs md:text-sm font-serif leading-relaxed">
            Configure automated telemetry reporting for local neighborhoods. Join over 20,000 residents and state planners collaborating to achieve net-zero targets.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate("portal")}
              className="w-full sm:w-auto px-6 py-3 bg-white text-[#D9363E] font-serif uppercase tracking-wider text-[10px] font-bold rounded-none transition-all hover:bg-[#F5F2ED] cursor-pointer"
            >
              Access Resident Portal
            </button>
            <button
              onClick={() => onNavigate("traffic")}
              className="w-full sm:w-auto px-6 py-3 bg-transparent border border-white text-white hover:bg-white/10 font-serif uppercase tracking-wider text-[10px] font-bold rounded-none transition-all cursor-pointer"
            >
              Check Transit flows
            </button>
          </div>
        </div>
      </section>

      {/* Embedded Animations Rule */}
      <style>{`
        @keyframes marqueeMove {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(300%); }
        }
        .animate-marquee-move {
          animation: marqueeMove linear infinite;
        }
      `}</style>
    </div>
  );
}
