import { useState, useEffect } from "react";
import { ViewState } from "../types";

interface TrafficViewProps {
  onNavigate: (view: ViewState) => void;
}

interface TransitCity {
  id: string;
  name: string;
  subTitle: string;
  coordinates: string;
  efficiency: string;
  travelTime: string;
  mapBgUrl: string;
  alertTitle: string;
  alertDesc: string;
  hotspotsStr: string;
  svgPaths: { d: string; stroke: string; delay: string; width: string }[];
  defaultRoutes: { name: string; desc: string; icon: string; rating: string; active: boolean }[];
}

export default function TrafficView({ onNavigate }: TrafficViewProps) {
  const [searchVal, setSearchVal] = useState("");
  const [feedback, setFeedback] = useState("");

  const citiesTransitData: TransitCity[] = [
    {
      id: "bengaluru",
      name: "Bengaluru Tech Grid",
      subTitle: "Silk Board - Outer Ring Road - Hebbal corridor optimization",
      coordinates: "12.9716° N, 77.5946° E",
      efficiency: "86%",
      travelTime: "24 min",
      mapBgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSvJMHQM3w6oBnutR7RYyXzNpOFEFmzTuShtXvo2dSvVW2Mu0HimCIELcQdsHYLzKGVPUIHlBeJdhzRyScCXsx936cPKemkkritrhFBt6sU5x3SoITOM4HItcn4io1eUhHZqaWMh2JUtPWlVaOHWZ4Oy9FSyJMLqZepEwfAZ9GhcUkhWQEpwbNPZzkI0bqlDasfWfy_KU5X4tn5j0svD4LM2mWXt0iD_khd_u9NkGh1JhgtsGq5HS_69Saooe7NPoHAP5AjMtBo3ul",
      alertTitle: "Marathahalli Underpass Bottleneck",
      alertDesc: "Heavy water logging near tech park. Re-routing 25% of commercial tempos to Inner Ring lane bypasses.",
      hotspotsStr: "Silk Board, Bellandur, Marathahalli flyover, Hebbal Grid",
      svgPaths: [
        { d: "M 100,280 Q 250,220 500,340 T 700,220", stroke: "#D9363E", delay: "0s", width: "3" },
        { d: "M 200,80 C 350,200 150,300 350,380", stroke: "#0D0D0D", delay: "0.5s", width: "2" },
        { d: "M 600,60 L 450,320", stroke: "#0D0D0D", delay: "1.2s", width: "2.5" }
      ],
      defaultRoutes: [
        { name: "Fastest via Sarjapur Bypass", desc: "ORR Central flow • 14 min", icon: "directions_car", rating: "Optimal Duration", active: true },
        { name: "Eco via Bellandur Loop", desc: "Lowest idle emissions • 19 min", icon: "eco", rating: "Clean Air Route", active: false }
      ]
    },
    {
      id: "delhi",
      name: "New Delhi CP Loop",
      subTitle: "Connaught Place Radial Grid & Delhi-Meerut Expressway",
      coordinates: "28.6139° N, 77.2090° E",
      efficiency: "90%",
      travelTime: "18 min",
      mapBgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuQx2QV_B_R084AUWX82uCPDNL1q-rhQFd_pJNI7YbgkaU0l-Y7VTXOPp46eeiaXz9_Fz-0vlzKEpcZF3tzF-gHs8XmbDoY8cX1bl30D04M0xY9fbhPA0p---QRO_2nyy0IJCPtdPTvN6kU5BoMybEeU7s1hJa55afpZ3ccimAYY2wQ_wQgxOrRQvq-cngfPB0_sLv1xO_yqeif6ep-dOP9sLd2M6D0RJOWOHPQIoFlfW1B0bWBP64xTASbVBuy-Rrkda9N9toa_jq",
      alertTitle: "DND Flyway High Winds Alert",
      alertDesc: "Yamuna wind gusts 36 knots. Advisory: Slowing speed limits to 50 km/h; dynamic toll lane calibration active.",
      hotspotsStr: "Connaught Place, India Gate Circular, Noida Toll Link, Karol Bagh Hub",
      svgPaths: [
        { d: "M 50,200 Q 300,200 750,200", stroke: "#D9363E", delay: "0.2s", width: "3.5" },
        { d: "M 380,50 C 380,200 380,300 380,380", stroke: "#0D0D0D", delay: "0.8s", width: "2" },
        { d: "M 120,80 Q 390,160 620,350", stroke: "#D9363E", delay: "1.6s", width: "2" }
      ],
      defaultRoutes: [
        { name: "Pragati Maidan Central Tunnel", desc: "Direct radial flow • 11 min", icon: "bolt", rating: "Smooth Traffic Pass", active: true },
        { name: "Yamuna Bypass Corridor", desc: "Clean continuous speed • 15 min", icon: "eco", rating: "Lowest IDLE Time", active: false }
      ]
    },
    {
      id: "mumbai",
      name: "Mumbai Coastal Expressway",
      subTitle: "Bandra Worli Sea Link & Western Express Highway Flow",
      coordinates: "19.0760° N, 72.8777° E",
      efficiency: "85%",
      travelTime: "30 min",
      mapBgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuQx2QV_B_R084AUWX82uCPDNL1q-rhQFd_pJNI7YbgkaU0l-Y7VTXOPp46eeiaXz9_Fz-0vlzKEpcZF3tzF-gHs8XmbDoY8cX1bl30D04M0xY9fbhPA0p---QRO_2nyy0IJCPtdPTvN6kU5BoMybEeU7s1hJa55afpZ3ccimAYY2wQ_wQgxOrRQvq-cngfPB0_sLv1xO_yqeif6ep-dOP9sLd2M6D0RJOWOHPQIoFlfW1B0bWBP64xTASbVBuy-Rrkda9N9toa_jq",
      alertTitle: "Worli Seafee Peak Ingress",
      alertDesc: "Auto-calibrating smart RFID boom barriers. Sea link bypass lane recommended for priority smart EVs.",
      hotspotsStr: "Western Express High, Bandra Sea Link, Worli Central, Marine Drive Feed",
      svgPaths: [
        { d: "M 150,60 Q 140,240 210,380", stroke: "#D9363E", delay: "0s", width: "4" },
        { d: "M 140,240 Q 400,260 680,320", stroke: "#0D0D0D", delay: "0.6s", width: "2.5" },
        { d: "M 200,320 L 580,80", stroke: "#0D0D0D", delay: "1.4s", width: "2" }
      ],
      defaultRoutes: [
        { name: "Sealink Smart Sea Bypass", desc: "Non-stop ocean freeway • 13 min", icon: "directions_car", rating: "Optimal Sea Bypass", active: true },
        { name: "S.V. Road Central Arterial", desc: "Inland local sensors • 28 min", icon: "eco", rating: "High-density Grid", active: false }
      ]
    },
    {
      id: "pune",
      name: "Pune Greenhaven Belt",
      subTitle: "Pashan-Baner residential grid & Hinjewadi Tech corridor",
      coordinates: "18.5204° N, 73.8567° E",
      efficiency: "92%",
      travelTime: "15 min",
      mapBgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSvJMHQM3w6oBnutR7RYyXzNpOFEFmzTuShtXvo2dSvVW2Mu0HimCIELcQdsHYLzKGVPUIHlBeJdhzRyScCXsx936cPKemkkritrhFBt6sU5x3SoITOM4HItcn4io1eUhHZqaWMh2JUtPWlVaOHWZ4Oy9FSyJMLqZepEwfAZ9GhcUkhWQEpwbNPZzkI0bqlDasfWfy_KU5X4tn5j0svD4LM2mWXt0iD_khd_u9NkGh1JhgtsGq5HS_69Saooe7NPoHAP5AjMtBo3ul",
      alertTitle: "University Flyover Detour",
      alertDesc: "Narrow bottleneck lane active for flyover construction. AI Dispatching routing transit sweeps around.",
      hotspotsStr: "Baner Highway Connect, Pashan Hills, Hinjewadi Phase 2, Shivaji Nagar Axis",
      svgPaths: [
        { d: "M 100,60 C 250,150 480,180 620,340", stroke: "#D9363E", delay: "0.1s", width: "3" },
        { d: "M 620,80 C 450,190 280,310 120,380", stroke: "#0D0D0D", delay: "0.7s", width: "2" },
        { d: "M 180,240 Q 380,280 520,120", stroke: "#D9363E", delay: "1.5s", width: "2" }
      ],
      defaultRoutes: [
        { name: "Pashan Hill Expressway Bypass", desc: "Zero congestion slope • 12 min", icon: "bolt", rating: "Clean Valley Loop", active: true },
        { name: "Sus Road Central Connector", desc: "Local subgrid • 17 min", icon: "eco", rating: "Automated Traffic flow", active: false }
      ]
    }
  ];

  // Load selected city from splash, or default to Bengaluru
  const [selectedCityId, setSelectedCityId] = useState(() => {
    const raw = localStorage.getItem("tumpa_selected_region") || "Bengaluru Tech Grid";
    if (raw.includes("Delhi")) return "delhi";
    if (raw.includes("Mumbai")) return "mumbai";
    if (raw.includes("Pune")) return "pune";
    return "bengaluru";
  });

  const activeCity = citiesTransitData.find(c => c.id === selectedCityId) || citiesTransitData[0];
  const [plans, setPlans] = useState(activeCity.defaultRoutes);

  // Sync plans whenever active city changes
  useEffect(() => {
    setPlans(activeCity.defaultRoutes);
    setFeedback("");
    setSearchVal("");
  }, [selectedCityId]);

  const handlePlanRoute = () => {
    if (!searchVal) {
      setFeedback("Please enter any target intersection to calculate local sub-lanes.");
      return;
    }
    setFeedback(`Plotting intelligent carbon-offset routing to "${searchVal}" inside ${activeCity.name}... calculated 2 dynamic corridors.`);
    setPlans([
      { name: `AI Express to ${searchVal}`, desc: `via Golden Quadrant Bypass • 11 min`, icon: "bolt", rating: "Optimal Throughput", active: true },
      { name: `Green Corridor via ${searchVal}`, desc: `via Low-Emission Grid Sector • 15 min`, icon: "eco", rating: "Max Trees Saved", active: false }
    ]);
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12 animate-fade-in text-[#0D0D0D]">
      
      {/* Dynamic Header referencing current Indian Metropolitan Coordinates */}
      <div className="border-b border-[#0D0D0D]/15 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#D9363E] uppercase font-bold block mb-1">
            INDIA METROPOLIS ARTERIALS • Coordinates: {activeCity.coordinates}
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-black uppercase text-[#0D0D0D] tracking-tight">
            TRANSIT FLOW LEDGER
          </h1>
          <p className="text-xs md:text-sm font-serif italic text-[#0D0D0D]/70 mt-1">
            Analyzing real-time sensory grids, velocity deviations, and low-emission alternative passages.
          </p>
        </div>

        {/* HUD City Quick Toggles */}
        <div className="flex bg-[#F5F2ED] border border-[#0D0D0D] p-1 rounded-none text-[9.5px] font-mono font-bold shadow-sm">
          {citiesTransitData.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCityId(c.id)}
              className={`px-3.5 py-2 uppercase tracking-tight rounded-none cursor-pointer transition-colors ${
                selectedCityId === c.id 
                  ? "bg-[#D9363E] text-white" 
                  : "text-[#0D0D0D]/60 hover:text-[#0D0D0D]"
              }`}
            >
              {c.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Route Plotting Search Module */}
      <section className="bg-transparent border border-[#0D0D0D] p-5 rounded-none flex flex-col md:flex-row items-center gap-4 justify-between shadow-sm">
        <div className="flex-1 w-full relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/60 text-lg">search</span>
          <input
            type="text"
            className="w-full bg-transparent border border-[#0D0D0D]/20 rounded-none py-3.5 pl-12 pr-4 text-sm text-[#0D0D0D] placeholder:text-[#0D0D0D]/40 focus:border-[#D9363E] outline-none font-serif"
            placeholder={`Enter any destination or crossroads (such as ${activeCity.hotspotsStr.split(",")[0]}, Central Outer bypass)...`}
            value={searchVal}
            onChange={(e) => {
              setSearchVal(e.target.value);
              setFeedback("");
            }}
          />
        </div>
        <button
          onClick={handlePlanRoute}
          className="w-full md:w-auto px-8 py-4 bg-[#0D0D0D] hover:bg-[#D9363E] text-white font-serif text-[11px] font-bold tracking-wider rounded-none transition-all uppercase cursor-pointer"
        >
          PLOT SMART PATHWAYS
        </button>
      </section>

      {feedback && (
        <p className="text-xs font-serif text-[#D9363E] bg-[#D9363E]/5 border border-[#D9363E]/20 p-4 rounded-none animate-pulse">
          {feedback}
        </p>
      )}

      {/* Main Grid: Data & Map */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Aspect: Live KPIs & localized alerts */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Key Performance Indicators */}
          <div className="grid grid-cols-1 gap-4 border border-[#0D0D0D] bg-white/40">
            
            {/* Efficiency */}
            <div className="p-6 flex flex-col justify-between border-b border-[#0D0D0D] hover:bg-[#0D0D0D]/5 transition-colors">
              <span className="text-[10px] font-mono text-[#0D0D0D]/60 tracking-wider uppercase font-bold">Transit Flow Efficiency</span>
              <div className="flex items-baseline gap-2 my-2">
                <span className="text-4xl font-serif font-black text-[#D9363E]">{activeCity.efficiency}</span>
                <span className="material-symbols-outlined text-[#D9363E] text-sm animate-pulse">trending_up</span>
              </div>
              <div className="w-full bg-[#0D0D0D]/10 h-1">
                <div className="bg-[#D9363E] h-full" style={{ width: activeCity.efficiency }} />
              </div>
            </div>

            {/* Travel Time */}
            <div className="p-6 flex flex-col justify-between border-b border-[#0D0D0D] hover:bg-[#0D0D0D]/5 transition-colors">
              <span className="text-[10px] font-mono text-[#0D0D0D]/60 tracking-wider uppercase font-bold">Median Commuter Duration</span>
              <div className="flex items-baseline gap-1 my-2">
                <span className="text-4xl font-serif font-black text-[#0D0D0D]">{activeCity.travelTime.split(" ")[0]}</span>
                <span className="text-xs text-[#0D0D0D]/60 font-serif italic">minutes avg</span>
              </div>
              <p className="text-[10px] text-emerald-800 font-serif">Reduced queue bottlenecks through adaptive lights</p>
            </div>

            {/* Active Monitoring status */}
            <div className="p-6 flex flex-col justify-between hover:bg-[#0D0D0D]/5 transition-colors">
              <span className="text-[10px] font-mono text-[#0D0D0D]/60 tracking-wider uppercase font-bold">CORRIDOR TELEMETRY STATUS</span>
              <div className="flex items-center gap-2 my-2">
                <span className="w-3 h-3 bg-emerald-800 animate-pulse rounded-full" />
                <span className="text-sm font-serif font-bold text-[#0D0D0D]">Live Aadhaar Nodes Reporting</span>
              </div>
              <p className="text-[10px] text-[#0D0D0D]/50 font-serif">GPS & camera mesh feeds verified globally.</p>
            </div>
          </div>

          {/* District Specific active alert card styled beautifully */}
          <div className="bg-transparent border-l-4 border-l-[#D9363E] border border-[#0D0D0D] p-5 rounded-none space-y-4 shadow-sm bg-white/30 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-[#D9363E]">
              <span className="material-symbols-outlined animate-pulse text-lg">warning_amber</span>
              <h3 className="font-serif font-bold uppercase tracking-wider text-xs">Active Corridor Incident</h3>
            </div>
            <div className="space-y-2">
              <p className="font-serif font-bold text-xs text-[#0D0D0D] leading-tight">
                {activeCity.alertTitle}
              </p>
              <p className="text-[11px] text-[#0D0D0D]/80 font-serif leading-relaxed">
                {activeCity.alertDesc}
              </p>
            </div>
          </div>

        </div>

        {/* Center: Real Graphic Maps of India Grid */}
        <div className="lg:col-span-8 border border-[#0D0D0D] rounded-none relative min-h-[460px] overflow-hidden flex flex-col justify-between shadow-xl bg-[#F5F2ED]">
          
          {/* Real satellite map graphics of Indian geography or abstract grids */}
          <div className="absolute inset-0 z-0">
            <div
              className="w-full h-full filter sepia saturate-[0.35] opacity-[0.34] select-none scale-[1.05] transition-transform duration-700 hover:scale-100"
              style={{
                backgroundImage: `url('${activeCity.mapBgUrl}')`,
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            />
          </div>
          <div className="absolute inset-0 bg-radial-blur pointer-events-none z-10" />

          {/* Customized Vector Transit Overlays corresponding to this Indian city */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60 z-20">
            {activeCity.svgPaths.map((path, index) => (
              <path
                key={index}
                className="flow-line"
                d={path.d}
                fill="none"
                stroke={path.stroke}
                strokeWidth={path.width}
                strokeLinecap="round"
                style={{ animationDelay: path.delay }}
              />
            ))}
          </svg>

          {/* Dynamic Geographic Node Labels Pinpoints */}
          <div className="absolute top-1/4 left-1/3 z-25 bg-[#0D0D0D] text-white border border-[#0D0D0D] px-2 py-1 text-[8.5px] font-mono uppercase tracking-wider shadow-md animate-fade-in">
            {activeCity.hotspotsStr.split(",")[0].trim()} [Aadhaar Guard]
          </div>
          <div className="absolute bottom-[35%] right-[25%] z-25 bg-[#F5F2ED] text-[#0D0D0D] border border-[#0D0D0D] px-2 py-1 text-[8.5px] font-mono uppercase tracking-wider shadow-md animate-fade-in">
            {activeCity.hotspotsStr.split(",")[1]?.trim() || "Grid Sector"}
          </div>

          {/* Map Layer Controls Menu HUD */}
          <div className="absolute top-4 left-4 z-20 bg-[#F5F2ED]/95 border border-[#0D0D0D] p-1.5 flex gap-1 shadow-md">
            <span className="p-2 bg-[#D9363E] text-white text-[10px] font-mono tracking-widest font-black uppercase">
              GRID v4
            </span>
            <span className="p-2 border border-[#0D0D0D]/10 text-[#0D0D0D] text-[10px] font-serif italic">
              Interactive System
            </span>
          </div>

          {/* Dynamic map title label */}
          <div className="absolute top-4 right-4 z-20 bg-emerald-800 text-[#F5F2ED] border border-emerald-800 px-3 py-1.5 text-[8.5px] font-mono font-bold uppercase tracking-widest">
            ● FLOW MAPPING VERIFIED: {activeCity.name.toUpperCase()}
          </div>

          <div className="mt-auto p-4 md:p-6 z-20 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-gradient-to-t from-[#F5F2ED] via-[#F5F2ED]/95 to-transparent border-t border-[#0D0D0D]/10">
            
            {/* Dynamic Calculated Routes Section */}
            <div className="flex-1 space-y-3 pr-2 text-[#0D0D0D]">
              <span className="font-mono text-[9px] text-[#D9363E] tracking-widest uppercase font-black block">
                GRID COORDINATE ROUTINGS
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
                {plans.map((pathItem, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#F5F2ED]/90 border border-[#0D0D0D]/20 hover:border-[#D9363E] rounded-none transition-all cursor-pointer space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm text-[#D9363E]">{pathItem.icon}</span>
                      <h4 className="text-xs font-serif font-bold text-[#0D0D0D]">{pathItem.name}</h4>
                    </div>
                    <p className="text-[10px] font-serif text-[#0D0D0D]/70">{pathItem.desc}</p>
                    <span className="inline-block text-[8px] font-mono font-bold bg-[#D9363E]/10 text-[#D9363E] px-2 py-0.5 uppercase tracking-wider mt-1 border border-[#D9363E]/20">
                      {pathItem.rating}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Link to Portal */}
            <div
              onClick={() => onNavigate("portal")}
              className="bg-[#F5F2ED]/95 hover:bg-[#F5F2ED] border border-[#0D0D0D] p-3 flex items-center gap-3 cursor-pointer select-none md:w-56 hover:border-[#D9363E] transition-all self-end"
            >
              <div className="w-10 h-10 rounded-full bg-transparent border-2 border-[#D9363E] flex items-center justify-center text-[#D9363E]">
                <span className="material-symbols-outlined text-xl font-light">language</span>
              </div>
              <div className="flex-1">
                <span className="text-[8px] font-mono text-[#0D0D0D]/60 block font-bold">SMART INFRA</span>
                <h4 className="text-xs font-serif font-black uppercase text-[#0D0D0D] leading-tight">MUNICIPAL HUB</h4>
                <p className="text-[9px] font-serif text-[#D9363E] leading-none mt-0.5 uppercase tracking-wide font-black">Carbon Ledger</p>
              </div>
              <span className="material-symbols-outlined text-[#0D0D0D] text-base">
                chevron_right
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SVG flow animations CSS definitions */}
      <style>{`
        .bg-radial-blur {
          background: radial-gradient(circle at center, transparent 30%, #F5F2ED 100%);
        }
        .flow-line {
          stroke-dasharray: 8;
          animation: routeFlow 2.5s linear infinite;
        }
        @keyframes routeFlow {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}
