import React, { useState } from "react";
import { ViewState } from "../types";

interface SplashViewProps {
  onProceed: (initialRegion: string) => void;
  onNavigate: (view: ViewState) => void;
}

export default function SplashView({ onProceed, onNavigate }: SplashViewProps) {
  const [selectedRegion, setSelectedRegion] = useState("Bengaluru");
  const [isHoveredNode, setIsHoveredNode] = useState<string | null>(null);

  const indianRegions = [
    {
      id: "bengaluru",
      name: "Bengaluru Tech Grid",
      state: "Karnataka Sector",
      coordinates: "12.9716° N, 77.5946° E",
      co2Target: "Net-Zero 2030",
      renewableRatio: "74% Hydro/Solar",
      description: "Outer Ring Road Intelligent Transit System & microgrid energy load balancing coordinates.",
      mapMarkerX: "42%", // Approximate X on container vector mapping
      mapMarkerY: "78%"  // Approximate Y on container vector mapping
    },
    {
      id: "delhi",
      name: "New Delhi Solar Loop",
      state: "Delhi NCR Sector",
      coordinates: "28.6139° N, 77.2090° E",
      co2Target: "Net-Zero 2035",
      renewableRatio: "61% Solar Array",
      description: "Connaught Place Smart Feeder loop coupled with automated EV charging corridor bypasses.",
      mapMarkerX: "38%",
      mapMarkerY: "43%"
    },
    {
      id: "mumbai",
      name: "Mumbai Coastal Flow",
      state: "Maharashtra Sector",
      coordinates: "19.0760° N, 72.8777° E",
      co2Target: "Net-Zero 2032",
      renewableRatio: "68% Wave/Solar",
      description: "Western Coastal Road smart traffic scheduling grids and waste-to-energy salvage plants.",
      mapMarkerX: "28%",
      mapMarkerY: "63%"
    },
    {
      id: "pune",
      name: "Pune Greenhaven Sector",
      state: "Maharashtra Sector",
      coordinates: "18.5204° N, 73.8567° E",
      co2Target: "Net-Zero 2028",
      renewableRatio: "82% Decentral Solar",
      description: "Pashan-Baner residential autonomous grid. Direct carrier dispatching and smart waste loops.",
      mapMarkerX: "31%",
      mapMarkerY: "65%"
    }
  ];

  const currentInfo = indianRegions.find(r => r.id === selectedRegion.toLowerCase()) || indianRegions[0];

  const handleEnterGrid = () => {
    // Save selected initial sector to localStorage to personalize the experience!
    localStorage.setItem("tumpa_selected_region", currentInfo.name);
    localStorage.setItem("tumpa_selected_coord", currentInfo.coordinates);
    // Proceed to login screen
    onNavigate("login");
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center p-4 md:p-8 text-[#0D0D0D] overflow-hidden z-20">
      
      {/* Decorative Editorial Border Accents */}
      <div className="absolute top-4 left-4 right-4 bottom-4 border border-[#0D0D0D]/10 pointer-events-none" />
      <div className="absolute top-6 left-6 right-6 bottom-6 border border-[#0D0D0D]/5 pointer-events-none" />

      {/* Main Grid: Content and Map Split */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#F5F2ED]/65 backdrop-blur-md border border-[#0D0D0D] p-6 md:p-12 shadow-2xl relative">
        
        {/* Absolute Design Lines for Brutalist/Editorial Aesthetic */}
        <div className="absolute top-0 left-12 w-[1px] h-full bg-[#0D0D0D]/5 pointer-events-none hidden md:block" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#0D0D0D]/5 pointer-events-none hidden md:block" />
        
        {/* Left Aspect: Branding & Typography Node */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-10 relative z-10 md:pl-6">
          
          <div className="space-y-4">
            {/* Pulsing Grid Logo Emblem */}
            <div className="inline-flex items-center gap-3">
              <div className="w-12 h-12 bg-transparent border-2 border-[#0D0D0D] flex items-center justify-center relative hover:scale-[1.05] transition-transform duration-300">
                <span className="material-symbols-outlined text-3xl font-light text-[#D9363E] animate-orbit-slow">language</span>
                <span className="absolute inset-0 w-full h-full border border-dashed border-[#D9363E] rounded-full scale-110 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#D9363E] uppercase font-bold block">
                  AI SUSTAINABILITY CONSORTIUM
                </span>
                <h3 className="text-sm font-serif font-bold text-[#0D0D0D] tracking-wide uppercase">
                  INDIA SMART CITIES DIVISION
                </h3>
              </div>
            </div>

            <div className="pt-6 space-y-2">
              <h1 className="text-6xl md:text-8xl font-serif font-black tracking-tighter text-[#0D0D0D] uppercase leading-none select-none">
                TUMPA <br />
                <span className="text-[#D9363E] font-light italic text-serif lowercase">city.</span>
              </h1>
              <p className="text-[10px] font-mono tracking-[0.18em] text-[#0D0D0D]/50 uppercase font-black">
                AUTONOMOUS METROPOLIS LEDGER
              </p>
            </div>

            <p className="text-xs md:text-sm font-serif text-[#0D0D0D]/80 leading-relaxed max-w-md pt-4">
              Welcome to the Tumpa Digital Twin Core. By deploying real-time sensory grids across India's master corridors, we balance high-load grids, dispatch automated cleaner fleets, and track daily carbon mitigations.
            </p>
          </div>

          {/* Region selector widgets */}
          <div className="space-y-4 border-t border-[#0D0D0D]/15 pt-6">
            <span className="text-[10px] font-mono text-[#D9363E] tracking-widest uppercase font-black block">
              1. Select Pilot Smart Territory Node
            </span>
            
            <div className="grid grid-cols-2 gap-2">
              {indianRegions.map((region) => (
                <button
                  key={region.id}
                  onClick={() => setSelectedRegion(region.id)}
                  onMouseEnter={() => setIsHoveredNode(region.id)}
                  onMouseLeave={() => setIsHoveredNode(null)}
                  className={`px-4 py-3 rounded-none text-left border text-xs font-serif transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    selectedRegion.toLowerCase() === region.id
                      ? "bg-[#D9363E] border-[#D9363E] text-[#F5F2ED] shadow-sm"
                      : "bg-transparent border-[#0D0D0D]/20 text-[#0D0D0D] hover:bg-[#0D0D0D]/5"
                  }`}
                >
                  <span className="font-bold uppercase tracking-tight text-[11px] block">{region.name.split(" ")[0]}</span>
                  <span className={`text-[9px] font-mono uppercase opacity-70 ${
                    selectedRegion.toLowerCase() === region.id ? "text-white" : "text-[#D9363E]"
                  }`}>{region.state.split(" ")[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Proceed to Login / Passport Verification */}
          <div className="space-y-3 pt-4">
            <span className="text-[10px] font-mono text-[#0D0D0D]/40 tracking-widest uppercase font-bold block">
              2. Synchronize credentials
            </span>
            <button
              onClick={handleEnterGrid}
              className="w-full py-4 bg-[#0D0D0D] hover:bg-[#D9363E] hover:text-[#F5F2ED] text-white font-serif tracking-widest text-[11.5px] font-black uppercase rounded-none transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span className="material-symbols-outlined text-base">vpn_key</span>
              ENTER MUNICIPAL GRID PORTAL
            </button>
            <p className="text-[10px] text-center font-serif text-[#0D0D0D]/60 italic">
              Encrypted using standard citizen digital signatures (Aadhaar Node Link).
            </p>
          </div>

        </div>

        {/* Right Aspect: Vector Styled Interactive Map of India */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-6 relative min-h-[480px]">
          
          {/* Decorative Stats Ribbon */}
          <div className="border border-[#0D0D0D] p-4 bg-white/50 backdrop-blur-sm flex justify-between items-center text-xs font-serif">
            <div>
              <span className="text-[8px] font-mono text-[#D9363E] uppercase block font-bold leading-none">TARGET VECTOR</span>
              <span className="font-extrabold uppercase mt-0.5 block">{currentInfo.name}</span>
            </div>
            <div className="text-right">
              <span className="text-[8px] font-mono text-[#0D0D0D]/50 uppercase block font-bold leading-none">COORDINATE MAPPING</span>
              <span className="font-mono text-[10px] font-bold mt-0.5 block">{currentInfo.coordinates}</span>
            </div>
          </div>

          {/* Interactive Geographic Map Overlay representing India outline beautifully */}
          <div className="border-2 border-[#0D0D0D] h-[340px] md:h-[400px] bg-[#F5F2ED]/20 relative overflow-hidden flex items-center justify-center p-6 shadow-md">
            
            {/* Subtle Graph paper Background grid lines */}
            <div className="absolute inset-0 bg-graph-grid opacity-10 pointer-events-none" />

            {/* Premium stylistic geographic shape representing India elegantly (custom SVG path fallback + beautifully designed abstract regions) */}
            <div className="absolute inset-0 z-0 flex items-center justify-center">
              {/* High-fidelity abstract representation of India's subcontinent map structure */}
              <svg viewBox="0 0 400 400" className="w-[85%] h-[85%] text-[#0D0D0D]/40 fill-none stroke-[#0D0D0D]/15 stroke-width-[1.5] transition-all duration-500 filter drop-shadow-sm select-none">
                {/* Visual outline representation of Indian subcontinent */}
                <path 
                  d="M 174,38 L 194,22 L 202,15 L 210,18 L 214,28 L 218,29 L 214,44 L 217,54 L 222,62 L 232,71 L 235,82 L 243,92 L 253,91 L 261,98 L 265,110 L 254,124 L 250,136 L 273,136 L 285,130 L 293,126 L 297,118 L 303,126 L 315,123 L 333,116 L 341,115 L 348,124 L 358,124 L 362,130 L 361,142 L 354,148 L 348,154 L 349,165 L 349,178 L 336,183 L 332,175 L 329,171 L 325,171 L 323,176 L 317,175 L 313,168 L 314,148 L 308,142 L 300,147 L 295,158 L 295,168 L 293,180 L 296,189 L 292,197 L 282,196 L 276,199 L 274,204 L 276,211 L 281,216 L 277,222 L 271,228 L 265,232 L 262,242 L 260,248 L 254,250 L 253,259 L 251,269 L 246,276 L 241,288 L 236,303 L 230,318 L 224,334 L 220,344 L 217,356 L 216,368 L 213,378 L 207,383 L 203,375 L 198,368 L 194,354 L 189,338 L 184,318 L 178,302 L 171,288 L 165,278 L 157,268 L 148,258 L 138,248 L 126,242 L 118,236 L 111,224 L 115,214 L 124,213 L 132,213 L 138,206 L 138,198 L 129,193 L 118,193 L 109,183 L 101,173 L 96,158 L 105,151 L 116,151 L 125,141 L 132,129 L 136,117 L 136,103 L 139,91 L 146,80 L 152,70 L 158,58 L 164,48 L 168,43 Z" 
                  fill="#EAE6DF" 
                  stroke="#0D0D0D" 
                  strokeWidth="1.5"
                  className="transition-all duration-300 hover:fill-[#E4DFD6]"
                />
                
                {/* Sri Lanka teardrop */}
                <path 
                  d="M 213,391 C 215,391 218,394 219,398 C 220,402 218,406 215,407 C 212,408 209,404 209,399 C 209,394 211,391 213,391 Z" 
                  fill="#0D0D0D" 
                  fillOpacity="0.08"
                  stroke="#0D0D0D" 
                  strokeWidth="1"
                />

                {/* Exclusive Smart bypass corridors paths inside India */}
                <path d="M 174,38 Q 192,150 168,312" stroke="#D9363E" strokeWidth="1" strokeDasharray="3" className="opacity-40" />
                <path d="M 112,252 C 124,260 168,312 208,381" stroke="#D9363E" strokeWidth="1" strokeDasharray="4" className="opacity-40" />
                <path d="M 285,130 C 230,318 168,312 168,312" stroke="#D9363E" strokeWidth="1.5" strokeDasharray="2" className="opacity-30" />
              </svg>

              {/* Lakshadweep Islands */}
              <div className="absolute w-1.5 h-1.5 rounded-full bg-[#D9363E]" style={{ left: "26%", top: "79%" }} />
              <div className="absolute w-1 h-1 rounded-full bg-[#D9363E]" style={{ left: "25%", top: "82%" }} />
              <div className="absolute w-1 h-1 rounded-full bg-[#D9363E]" style={{ left: "27%", top: "85%" }} />
              <span className="absolute text-[6.5px] font-mono font-bold text-[#0D0D0D]/40 uppercase tracking-widest pointer-events-none select-none" style={{ left: "14%", top: "81%" }}>LAKSHADWEEP</span>

              {/* Andaman and Nicobar Islands */}
              <div className="absolute flex flex-col gap-1" style={{ left: "80%", top: "78%" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D9363E] animate-pulse" />
                <span className="w-1 h-1.5 rounded-full bg-[#D9363E]" />
                <span className="w-1 h-1.5 rounded-full bg-[#D9363E]" />
                <span className="w-1.5 h-1 rounded-full bg-[#D9363E]" />
              </div>
              <span className="absolute text-[6.5px] font-mono font-bold text-[#0D0D0D]/40 uppercase tracking-widest pointer-events-none select-none" style={{ right: "4%", top: "84%" }}>ANDAMAN & NICOBAR</span>
            </div>

            {/* Pulse Markers on the Map corresponding to Bangalore, Delhi, Mumbai, Pune */}
            {indianRegions.map((region) => {
              const active = selectedRegion.toLowerCase() === region.id;
              const hovered = isHoveredNode === region.id;
              return (
                <div
                  key={region.id}
                  onClick={() => setSelectedRegion(region.id)}
                  style={{ left: region.mapMarkerX, top: region.mapMarkerY }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-35 group"
                >
                  {/* Outer Pulsing Aura Ring */}
                  <span className={`absolute inset-full w-8 h-8 rounded-full border transform -translate-x-1/2 -translate-y-1/2 -mt-4 -ml-4 transition-all duration-500 ${
                    active 
                      ? "border-[#D9363E] scale-150 animate-ping opacity-70" 
                      : "border-[#0D0D0D]/40 group-hover:scale-125 opacity-0 group-hover:opacity-100"
                  }`} />
                  
                  {/* Inner pulsing solid point */}
                  <div className={`w-3.5 h-3.5 rounded-full border-2 border-white pointer-events-none transition-transform duration-300 ${
                    active 
                      ? "bg-[#D9363E] scale-125" 
                      : "bg-[#0D0D0D] group-hover:bg-[#D9363E]"
                  }`} />

                  {/* Tiny City Label text */}
                  <div className={`absolute left-5 top-1/2 -translate-y-1/2 px-2 py-1 border transition-all pointer-events-none select-none ${
                    active 
                      ? "bg-[#0D0D0D] text-white border-[#0D0D0D] translate-x-0 opacity-100"
                      : "bg-[#F5F2ED]/90 text-[#0D0D0D] border-[#0D0D0D]/15 translate-x-2 opacity-40 group-hover:opacity-100 group-hover:translate-x-1"
                  }`}>
                    <span className="font-serif text-[9px] font-bold block uppercase tracking-wider">{region.name.split(" ")[0]}</span>
                  </div>
                </div>
              );
            })}

            {/* Compass graphical asset */}
            <div className="absolute bottom-4 right-4 z-20 w-12 h-12 border border-[#0D0D0D]/20 flex items-center justify-center font-mono text-[8px] text-[#0D0D0D]/60 select-none">
              <div className="absolute font-bold text-center -mt-8 text-[7px] text-[#D9363E]">N</div>
              <span className="material-symbols-outlined text-[#0D0D0D]/30 rotate-45 text-lg">explore</span>
            </div>

            {/* Map Telemetry Scale Graphic overlay */}
            <div className="absolute bottom-4 left-4 z-20 p-2 bg-[#F5F2ED]/90 border border-[#0D0D0D]/20 text-[8px] font-mono text-[#0D0D0D]/70 space-y-1 uppercase tracking-wider select-none">
              <div className="flex gap-2 items-center">
                <div className="w-8 h-1 bg-[#D9363E]" />
                <span>Smart Array Sector 1B (Pilot scale: 50km)</span>
              </div>
              <div>Resolving: Aadhaar Telemetry Multi-Feeds</div>
            </div>
          </div>

          {/* District Live Specs Panel */}
          <div className="grid grid-cols-3 gap-2 border border-[#0D0D0D] p-4 bg-transparent">
            <div className="space-y-1 text-[#0D0D0D] text-left border-r border-[#0D0D0D]/15 pr-2">
              <span className="text-[8px] font-mono text-[#D9363E] uppercase block font-bold leading-none">CARBON METRIC</span>
              <p className="text-xs font-serif font-black uppercase mt-1 text-[#0D0D0D]">{currentInfo.co2Target}</p>
            </div>
            <div className="space-y-1 text-[#0D0D0D] text-left border-r border-[#0D0D0D]/15 px-2">
              <span className="text-[8px] font-mono text-[#0D0D0D]/60 uppercase block font-bold leading-none">RENEWABLE DRAW</span>
              <p className="text-xs font-serif font-black uppercase mt-1 text-[#0D0D0D]">{currentInfo.renewableRatio}</p>
            </div>
            <div className="space-y-1 text-[#0D0D0D] text-left pl-2">
              <span className="text-[8px] font-mono text-[#0D0D0D]/60 uppercase block font-bold leading-none">SENSOR LOAD</span>
              <p className="text-xs font-serif font-black uppercase mt-1 text-[#D9363E]">Active & Sync'd</p>
            </div>

            {/* Description box spanning full column on bottom */}
            <div className="col-span-3 pt-2 mt-2 border-t border-[#0D0D0D]/10 text-[10px] text-[#0D0D0D]/70 font-serif leading-snug">
              {currentInfo.description}
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .bg-graph-grid {
          background-size: 20px 20px;
          background-image: 
            linear-gradient(to right, rgba(13, 13, 13, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(13, 13, 13, 0.04) 1px, transparent 1px);
        }
        @keyframes orbitSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-orbit-slow {
          animation: orbitSlow 18s linear infinite;
        }
      `}</style>

    </div>
  );
}
