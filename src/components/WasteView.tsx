import { useState } from "react";

export default function WasteView() {
  const [bNoRoute, setBNoRoute] = useState(false);
  const [bLogRows, setBLogRows] = useState([
    { time: "12:45:02 PM", id: "BIN-TX-904", loc: "Mission District St. 14", vol: "94% Fill", status: "CRITICAL", color: "red" },
    { time: "12:42:15 PM", id: "TRK-SF-102", loc: "Market Street Terminal", vol: "3.2 Tons Loaded", status: "IN ROUTE", color: "emerald" },
    { time: "12:38:55 PM", id: "BIN-TX-441", loc: "SOMA - Building 4", vol: "15% Fill", status: "STANDBY", color: "gray" },
  ]);

  const handleUpdateRoute = () => {
    setBNoRoute(true);
    setTimeout(() => {
      setBNoRoute(false);
    }, 4000);

    const newLog = {
      time: new Date().toLocaleTimeString(),
      id: "TRK-SF-102",
      loc: "North District Route shift",
      vol: "Optimizing flow (+12%)",
      status: "DISPATCHED",
      color: "emerald"
    };
    setBLogRows([newLog, ...bLogRows.slice(0, 2)]);
  };

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12 animate-fade-in text-[#0D0D0D]">
      {/* Title Header Section */}
      <div className="border-b border-[#0D0D0D]/15 pb-6">
        <span className="text-[10px] font-mono tracking-widest text-[#D9363E] uppercase font-bold block mb-1">
          RECYCLES & RECOVERY
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-black uppercase text-[#0D0D0D]">
          WASTE LOGISTICS LEDGER
        </h1>
        <p className="text-xs md:text-sm font-serif italic text-[#0D0D0D]/70 mt-2">
          Real-time tracking of decentralized municipal assets, optimization paths, and eco-harvesting ratios.
        </p>
      </div>

      {/* KPI Section with Crisp Borders */}
      <section className="grid grid-cols-1 md:grid-cols-3 border border-[#0D0D0D]">
        {/* KPI 1: BIN FILL AVG */}
        <div className="p-6 md:p-8 flex items-center justify-between border-b md:border-b-0 md:border-r border-[#0D0D0D] hover:bg-[#0D0D0D]/5 transition-colors duration-300">
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#0D0D0D]/60 font-bold">BIN FILL CAPACITY</p>
            <h2 className="text-5xl font-serif font-black text-[#D9363E]">68%</h2>
            <div className="flex items-center gap-1 text-[11px] font-serif italic text-emerald-800">
              <span className="material-symbols-outlined text-[14px]">trending_down</span>
              <span>-4% from municipal median load</span>
            </div>
          </div>
          {/* Radial SVG Progress adapted to Editorial style */}
          <div className="relative w-16 h-16">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-[#0D0D0D]/10" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="4" />
              <circle
                className="text-[#D9363E] transition-all duration-1000"
                cx="32"
                cy="32"
                fill="transparent"
                r="28"
                stroke="currentColor"
                strokeWidth="4"
                strokeDasharray="175.9"
                strokeDashoffset={175.9 * (1 - 0.68)}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-[#0D0D0D] font-bold">
              68%
            </div>
          </div>
        </div>

        {/* KPI 2: COLLECTED TODAY */}
        <div className="p-6 md:p-8 flex items-center justify-between border-b md:border-b-0 md:border-r border-[#0D0D0D] hover:bg-[#0D0D0D]/5 transition-colors duration-300">
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#0D0D0D]/60 font-bold">COLLECTED MATERIALS</p>
            <h2 className="text-5xl font-serif font-black text-[#0D0D0D]">
              4.2 <span className="text-lg font-normal font-sans text-[#0D0D0D]/60 uppercase ml-1">Tons</span>
            </h2>
            <div className="flex items-center gap-1 text-[11px] font-serif italic text-[#0D0D0D]/60">
              <span className="material-symbols-outlined text-[14px]">update</span>
              <span>Next carrier path in 12m</span>
            </div>
          </div>
          <span className="material-symbols-outlined text-[#0D0D0D] text-5xl opacity-20">
            delete_sweep
          </span>
        </div>

        {/* KPI 3: RECYCLING RATE */}
        <div className="p-6 md:p-8 flex items-center justify-between hover:bg-[#0D0D0D]/5 transition-colors duration-300">
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#0D0D0D]/60 font-bold">RECYCLING EFFICIENCY</p>
            <h2 className="text-5xl font-serif font-black text-[#D9363E]">82%</h2>
            <div className="flex items-center gap-1 text-[11px] font-serif italic text-emerald-800">
              <span className="material-symbols-outlined text-[14px]">verified</span>
              <span>Exceeding legal offset target (75%)</span>
            </div>
          </div>
          <div className="w-12 h-12 border border-[#0D0D0D] rounded-full flex items-center justify-center text-[#0D0D0D]">
            <span className="material-symbols-outlined text-xl">eco</span>
          </div>
        </div>
      </section>

      {/* Bento content section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Map visualization box */}
        <div className="lg:col-span-8 border border-[#0D0D0D] rounded-none overflow-hidden relative min-h-[480px] shadow-sm bg-[#F5F2ED]">
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoZ0MuP4MWz_VF9cV51RRM59TfMZC_RG92Q5XUF2YFRhTDqtI7y6S_vLHSl8nELsho6isnR9_VVrHf1RClEQHk_-2Sv1WWgmNkkEvOOrQYBMse9RhVK0d1EPA8_KuzBSTUlRk7why3GEckfagd5MArqq8aXPagZrobDGo-575GEh81Vbwo7CdJ1XGAocEu0FNDtmBrH9YXVntT0hStSlq7sx-oFJiTc5emq51MtWE9pljVxKbCmRsKkwzx_Tm690EEPF-PI-MfayjQ"
              className="w-full h-full object-cover opacity-35 filter sepia saturate-50 contrast-125"
              alt="San Francisco Waste Map"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#F5F2ED] via-transparent to-transparent z-10" />

          {/* Map UI Float: Live Metrics */}
          <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
            <div className="bg-[#F5F2ED] border border-[#0D0D0D] px-3.5 py-2 rounded-none flex items-center gap-2 shadow-sm text-[#0D0D0D]">
              <div className="w-2.5 h-2.5 rounded-full bg-[#D9363E]" />
              <span className="text-[10px] font-mono tracking-widest uppercase font-bold">Active: 18 Trucks</span>
            </div>
            <div className="bg-[#F5F2ED] border border-red-500 px-3.5 py-2 rounded-none flex items-center gap-2 shadow-sm text-red-700">
              <div className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
              <span className="text-[10px] font-mono tracking-widest uppercase font-bold">Alert: Bin 402 critical</span>
            </div>
          </div>

          {/* Map UI Float: Legends Overlay with High Contrast Styling */}
          <div className="absolute top-4 right-4 z-20 bg-[#F5F2ED] border border-[#0D0D0D] p-3 text-[9px] font-mono space-y-2 shadow-md">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-none bg-[#0D0D0D]/40" />
              <span className="text-[#0D0D0D] font-bold">OPTIMAL (&lt;50%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-none bg-amber-500" />
              <span className="text-[#0D0D0D] font-bold">MID-LOAD (50-80%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-none bg-[#D9363E]" />
              <span className="text-[#0D0D0D] font-bold">CRITICAL (&gt;80%)</span>
            </div>
          </div>

          {/* Floating detail optimization box */}
          <div className="absolute bottom-4 left-4 right-4 md:right-auto z-20 bg-[#F5F2ED] border border-[#0D0D0D] p-5 rounded-none max-w-sm shadow-lg space-y-3 text-[#0D0D0D]">
            <h4 className="text-sm font-serif font-bold text-[#0D0D0D] flex items-center gap-2 uppercase tracking-wide">
              <span className="material-symbols-outlined text-[#D9363E] text-sm animate-pulse">tips_and_updates</span>
              Route Calibration Active
            </h4>
            <p className="text-xs font-serif text-[#0D0D0D]/80 leading-relaxed">
              Tumpa AI suggests re-routing **Truck B-04** directly to the North District due to sudden heap accretion rate (+12%).
            </p>
            <button
              onClick={handleUpdateRoute}
              disabled={bNoRoute}
              className={`w-full py-2.5 rounded-none font-serif text-[10px] font-bold tracking-wider transition-all uppercase cursor-pointer border ${
                bNoRoute
                  ? "bg-[#0D0D0D] text-white cursor-not-allowed border-black"
                  : "bg-[#D9363E] hover:bg-[#c22d34] text-white border-[#D9363E]"
              }`}
            >
              {bNoRoute ? "Dispatch Synchronized ✓" : "CONFIRM AI REROUTING"}
            </button>
            {bNoRoute && (
              <p className="text-[10px] text-emerald-800 font-serif italic animate-pulse">
                Optimization sent. Truck B-04 rerouted to Market St corridor.
              </p>
            )}
          </div>
        </div>

        {/* Side data widgets (Right 4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Generation Trends */}
          <div className="border border-[#0D0D0D] rounded-none p-6 space-y-6 flex flex-col justify-between shadow-sm bg-transparent">
            <div>
              <h3 className="text-base font-serif font-black uppercase text-[#0D0D0D]">Generation Trends</h3>
              <p className="text-[11px] font-serif italic text-[#0D0D0D]/70">Weekly volume collection projections</p>
            </div>

            {/* Simulated Bar series adapted to Editorial aesthetic */}
            <div className="flex items-end justify-between h-36 gap-2 px-2 pt-4">
              {[
                { label: "MON", h: "35%", peak: false },
                { label: "TUE", h: "60%", peak: false },
                { label: "WED", h: "90%", peak: true },
                { label: "THU", h: "50%", peak: false },
                { label: "FRI", h: "75%", peak: false },
                { label: "SAT", h: "25%", peak: false },
              ].map((bar, idx) => (
                <div key={idx} className="w-full flex flex-col items-center gap-1.5 h-full justify-end group">
                  <div className="w-full bg-[#0D0D0D]/10 rounded-none h-full relative overflow-hidden flex items-end">
                    <div
                      style={{ height: bar.h }}
                      className={`w-full rounded-none transition-all duration-300 ${
                        bar.peak
                          ? "bg-[#D9363E]"
                          : "bg-[#0D0D0D]/60 group-hover:bg-[#0D0D0D]"
                      }`}
                    />
                  </div>
                  <span className="font-mono text-[9px] text-[#0D0D0D]/70 tracking-tighter">{bar.label}</span>
                </div>
              ))}
            </div>

            <div className="border border-[#D9363E]/30 bg-[#D9363E]/5 p-3.5 rounded-none text-[11px] text-[#0D0D0D] space-y-1">
              <span className="font-serif font-bold uppercase tracking-wider text-[#D9363E]">Forecaster Indicator:</span>
              <p className="leading-relaxed font-serif text-[#0D0D0D]/80">
                Peak volume congestion expected Wednesday at <strong className="text-[#D9363E]">9:00 PM</strong>. Automating secondary route shift buffers.
              </p>
            </div>
          </div>

          {/* Recycling Analytics / Impact Stats */}
          <div className="border border-[#0D0D0D] rounded-none p-6 relative overflow-hidden shadow-sm bg-transparent space-y-6">
            <div>
              <h3 className="text-base font-serif font-black uppercase text-[#0D0D0D]">Environmental Impact</h3>
              <p className="text-[11px] font-serif italic text-[#0D0D0D]/70">Eco-Savings analysis ledger</p>
            </div>

            <div className="flex items-center gap-4 z-10 relative">
              <div className="space-y-4 flex-1">
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px] text-[#0D0D0D]/70 font-bold">
                    <span>PLASTIC HARVEST</span>
                    <span className="text-[#D9363E] font-bold">42%</span>
                  </div>
                  <div className="h-1 w-full bg-[#0D0D0D]/10 rounded-none overflow-hidden">
                    <div className="h-full bg-[#D9363E] w-[42%]" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px] text-[#0D0D0D]/70 font-bold">
                    <span>GLASS CONVERSION</span>
                    <span className="text-[#0D0D0D] font-bold">28%</span>
                  </div>
                  <div className="h-1 w-full bg-[#0D0D0D]/10 rounded-none overflow-hidden">
                    <div className="h-full bg-[#0D0D0D] w-[28%]" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px] text-[#0D0D0D]/70 font-bold">
                    <span>METAL SALVAGE</span>
                    <span className="text-[#0D0D0D] font-bold">12%</span>
                  </div>
                  <div className="h-1 w-full bg-[#0D0D0D]/10 rounded-none overflow-hidden">
                    <div className="h-full bg-[#0D0D0D]/60 w-[12%]" />
                  </div>
                </div>
              </div>

              {/* Spin recycle icon decoration */}
              <div className="w-14 h-14 rounded-full border border-[#0D0D0D]/20 flex items-center justify-center text-[#D9363E] flex-shrink-0 relative">
                <span className="material-symbols-outlined text-2xl animate-[spin_10s_linear_infinite]">
                  autorenew
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Streams Log Table */}
      <section className="border border-[#0D0D0D] rounded-none overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-[#0D0D0D]/15 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 bg-[#0D0D0D]/5">
          <div>
            <h3 className="text-base font-serif font-black uppercase text-[#0D0D0D]">Live Ledger: Collection Events</h3>
            <p className="text-[11px] font-serif italic text-[#0D0D0D]/70">Real-time telemetry reports directly from logistics nodes</p>
          </div>
          <span className="border border-[#D9363E] bg-[#D9363E]/5 text-[#D9363E] text-[10px] font-mono font-bold px-3 py-1 uppercase tracking-wider animate-pulse flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9363E]" /> Receiving live signals
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#0D0D0D] font-mono text-[10px] text-white tracking-widest uppercase">
              <tr>
                <th className="px-6 py-4">TIMESTAMP</th>
                <th className="px-6 py-4">ASSET ID</th>
                <th className="px-6 py-4">MUNICIPAL UNIT LOCATION</th>
                <th className="px-6 py-4">CAPACTIY STATUS</th>
                <th className="px-6 py-4">DISPATCH STATUS</th>
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-[#0D0D0D]/10 font-mono text-[#0D0D0D]">
              {bLogRows.map((row, index) => (
                <tr key={index} className="hover:bg-[#0D0D0D]/5 transition-colors duration-150">
                  <td className="px-6 py-4 text-[#0D0D0D]/65">{row.time}</td>
                  <td className="px-6 py-4 font-bold text-[#D9363E]">{row.id}</td>
                  <td className="px-6 py-4 text-[#0D0D0D]/80">{row.loc}</td>
                  <td className="px-6 py-4 text-[#0D0D0D]/80 font-bold">{row.vol}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-2.5 py-1 text-[9px] font-mono tracking-wider font-bold uppercase rounded-none border ${
                        row.status === "CRITICAL"
                          ? "bg-red-500/10 text-red-700 border-red-500/20 animate-pulse"
                          : row.status === "STANDBY"
                          ? "bg-transparent text-[#0D0D0D]/55 border-[#0D0D0D]/20"
                          : "bg-[#D9363E] text-white border-[#D9363E]"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
