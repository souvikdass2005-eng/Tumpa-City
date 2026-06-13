import { useState } from "react";
import ShaderBackground from "./components/ShaderBackground";
import SplashView from "./components/SplashView";
import HomeView from "./components/HomeView";
import WasteView from "./components/WasteView";
import EnergyView from "./components/EnergyView";
import TrafficView from "./components/TrafficView";
import PortalView from "./components/PortalView";
import LoginView from "./components/LoginView";
import AccountView from "./components/AccountView";
import { ViewState } from "./types";

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>("home");
  const [user, setUser] = useState<{
    email: string;
    name: string;
    ward: string;
    id: string;
    credits: number;
    avatar: string;
  } | null>(() => {
    try {
      const saved = localStorage.getItem("tumpa_citizen_profile");
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    // Default logged in user (Elena Rostova setup) to make the app interactive on fresh load
    return {
      email: "citizen.representative@tumpa.gov",
      name: "Elena Rostova",
      ward: "Ward 4 - Greenhaven",
      id: "REP-904",
      credits: 1250,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaUmyMCjtlWW35BN9vxEjLdYOU9psfIo4yhcOw-lmxTNp8zM_CvTbvYekA617S0QKlOTIB2WjbaS_8aDXyowkXqNYU0Yfpk53xTTMZuGAmt7qtjcau_2-bZzLaLaNdzThdgjGUL2zHAQDqI1ySGAXAKsyDHy2slf77NMvgaxumV_1DjOzf1YCh2T36sKS6-ZRF1OgJEBgA5tHEXV1B3qLhTTgNZ9ZEFAWqxxwB3lulw5GHuk5C7641dM86w5w3u-P3ZrI6V9LsPEil"
    };
  });
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Renewables peak at 68% load capacity", time: "2 min ago", unread: true },
    { id: 2, text: "Bin 402 Critical volume exceeded (Market St)", time: "18 min ago", unread: true },
    { id: 3, text: "Traffic detour calculated for main corridor construction", time: "1h ago", unread: false },
  ]);

  // Demo Simulation Toggles
  const [surgeActive, setSurgeActive] = useState(false);
  const [heatwaveActive, setHeatwaveActive] = useState(false);
  const [fleetCleared, setFleetCleared] = useState(false);

  // Mark all notifications as read
  const handleMarkNotificationsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#0D0D0D] antialiased font-sans relative flex flex-col overflow-x-hidden selection:bg-[#D9363E]/20 selection:text-[#0D0D0D]">
      {/* Animated GLSL Waves & Starfield shader background */}
      <ShaderBackground />

      {/* Header Top Nav bar */}
      <header className="sticky top-0 z-40 bg-[#F5F2ED]/95 backdrop-blur-md border-b border-[#0D0D0D]/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-stretch justify-between">
          <div
            onClick={() => setCurrentView("home")}
            className="flex items-center gap-3 cursor-pointer hover:opacity-95 transition-opacity select-none"
          >
            <div className="w-10 h-10 bg-transparent text-[#0D0D0D] rounded-full flex items-center justify-center border-2 border-[#0D0D0D] hover:rotate-180 transition-all duration-700">
              <span className="material-symbols-outlined text-2xl font-light">language</span>
            </div>
            <div>
              <h1 className="text-xl font-serif font-black tracking-tight text-[#0D0D0D] uppercase flex items-center leading-none">
                TUMPA CITY
              </h1>
              <span className="text-[10px] font-serif italic tracking-wide text-[#D9363E] leading-none block mt-1">
                A Symphony of Concrete & Spirit
              </span>
            </div>
          </div>

          {/* Nav links block (Desktop only) - flush with border-b */}
          <nav className="hidden md:flex items-stretch gap-1">
            {[
              { id: "home", label: "Overview", icon: "home" },
              { id: "splash", label: "Smart Map", icon: "language" },
              { id: "waste", label: "Waste Logistics", icon: "delete_sweep" },
              { id: "energy", label: "Grid Power", icon: "bolt" },
              { id: "traffic", label: "Transit Flow", icon: "traffic" },
              { id: "portal", label: "Citizen Hub", icon: "partner_exchange" },
              user
                ? { id: "account", label: "Passport", icon: "assignment_ind" }
                : { id: "login", label: "Sign In", icon: "login" },
            ].map((tab) => {
              const active = currentView === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentView(tab.id as ViewState)}
                  className={`flex items-center gap-1.5 px-4 h-full text-xs font-serif tracking-wide transition-all cursor-pointer border-b-2 -mb-[1px] ${
                    active
                      ? "text-[#0D0D0D] font-bold border-[#D9363E] bg-[#0D0D0D]/5"
                      : "text-[#0D0D0D]/60 hover:text-[#0D0D0D] border-transparent hover:bg-[#0D0D0D]/2"
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]">{tab.icon}</span>
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Status / Notification section */}
          <div className="flex items-center gap-4 relative z-50">
            {/* Status indicators */}
            <div className="hidden lg:flex items-center gap-1.5 border border-[#D9363E]/30 bg-[#D9363E]/5 px-3 py-1 pointer-events-none select-none">
              <span className="w-1.5 h-1.5 bg-[#D9363E] animate-pulse rounded-full" />
              <span className="text-[10px] font-mono tracking-widest text-[#D9363E] uppercase font-semibold">Sensor Mesh Live</span>
            </div>

            {/* Notification bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotificationDropdown(!showNotificationDropdown);
                  if (!showNotificationDropdown) {
                    handleMarkNotificationsRead();
                  }
                }}
                className={`w-9 h-9 rounded-none border flex items-center justify-center transition-all cursor-pointer relative ${
                  showNotificationDropdown
                    ? "bg-[#0D0D0D] border-[#0D0D0D] text-[#F5F2ED]"
                    : "bg-transparent border-[#0D0D0D]/25 text-[#0D0D0D] hover:border-[#0D0D0D]"
                }`}
              >
                <span className="material-symbols-outlined text-lg">notifications</span>
                {notifications.some(n => n.unread) && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#D9363E] animate-pulse border-2 border-[#F5F2ED]" />
                )}
              </button>

              {/* Floated Dropdown */}
              {showNotificationDropdown && (
                <div className="absolute right-0 mt-3 w-72 bg-[#F5F2ED]/95 backdrop-blur-md border border-[#0D0D0D] rounded-none p-4 shadow-xl z-50 space-y-3 animate-fade-in text-xs text-[#0D0D0D]">
                  <div className="flex justify-between items-center border-b border-[#0D0D0D]/10 pb-2">
                    <span className="font-serif font-bold tracking-tight text-sm">Municipal Alerts</span>
                    <span className="text-[9px] font-mono bg-[#D9363E]/10 text-[#D9363E] px-2 py-0.5 font-bold uppercase">
                      mesh v4
                    </span>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-2 hover:bg-[#0D0D0D]/5 rounded-none transition-colors border-b border-[#0D0D0D]/5 space-y-1">
                        <p className="leading-snug text-[#0D0D0D]">{n.text}</p>
                        <span className="text-[9px] font-mono text-[#0D0D0D]/50 block">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Avatar or Sign In button */}
            {user ? (
              <div 
                onClick={() => setCurrentView("account")}
                className="w-9 h-9 border border-[#0D0D0D]/25 hover:border-[#D9363E] overflow-hidden bg-white flex-shrink-0 cursor-pointer transition-colors"
                title={`${user.name}'s Passport`}
              >
                <img
                  src={user.avatar}
                  className="w-full h-full object-cover filter saturate-50 contrast-125 hover:scale-105 transition-transform"
                  alt={user.name}
                  referrerPolicy="no-referrer"
                />
              </div>
            ) : (
              <button
                onClick={() => setCurrentView("login")}
                className="px-3.5 py-1.5 border border-[#0D0D0D] hover:bg-[#D9363E] hover:border-[#D9363E] hover:text-white text-[10px] font-serif uppercase tracking-wider font-bold transition-all cursor-pointer bg-transparent"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Container screen slots */}
      <main className="flex-1 w-full relative z-10 pb-20 md:pb-8">
        {currentView === "splash" && (
          <SplashView
            onProceed={() => setCurrentView("login")}
            onNavigate={setCurrentView}
          />
        )}
        {currentView === "home" && <HomeView onNavigate={setCurrentView} onShowDemo={() => setShowDemoModal(true)} />}
        {currentView === "waste" && <WasteView />}
        {currentView === "energy" && <EnergyView />}
        {currentView === "traffic" && <TrafficView onNavigate={setCurrentView} />}
        {currentView === "portal" && <PortalView />}
        {currentView === "login" && (
          <LoginView
            onLoginSuccess={(profile) => {
              setUser(profile);
              localStorage.setItem("tumpa_citizen_profile", JSON.stringify(profile));
            }}
            onNavigate={setCurrentView}
          />
        )}
        {currentView === "account" && user && (
          <AccountView
            user={user}
            onUpdateUser={(updatedProfile) => {
              setUser(updatedProfile);
              localStorage.setItem("tumpa_citizen_profile", JSON.stringify(updatedProfile));
            }}
            onSignOut={() => {
              setUser(null);
              localStorage.removeItem("tumpa_citizen_profile");
              setCurrentView("login");
            }}
            onNavigate={setCurrentView}
          />
        )}
      </main>

      {/* Bottom Floating Menu Bar (Mobile-friendly Navigation) */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 bg-[#F5F2ED]/95 backdrop-blur-md border border-[#0D0D0D] rounded-none py-2.5 px-4 z-40 shadow-xl flex items-center justify-around">
        {[
          { id: "home", icon: "home", label: "Home" },
          { id: "splash", icon: "language", label: "Smart Map" },
          { id: "waste", icon: "delete_sweep", label: "Waste" },
          { id: "energy", icon: "bolt", label: "Energy" },
          { id: "traffic", icon: "traffic", label: "Transit" },
          { id: "portal", icon: "partner_exchange", label: "Portal" },
          user 
            ? { id: "account", icon: "assignment_ind", label: "Passport" }
            : { id: "login", icon: "login", label: "Sign In" },
        ].map((tab) => {
          const active = currentView === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id as ViewState)}
              className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
                active ? "text-[#D9363E]" : "text-[#0D0D0D]/60 hover:text-[#0D0D0D]"
              }`}
            >
              <span className={`material-symbols-outlined text-xl ${active ? "font-fill scale-110" : ""}`}>
                {tab.icon}
              </span>
              <span className="text-[9px] font-serif tracking-tight uppercase">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Watch Simulation Modal Playground */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0D0D]/80 backdrop-blur-md animate-fade-in p-4">
          <div className="relative w-full max-w-2xl bg-[#F5F2ED] border-2 border-[#0D0D0D] rounded-none shadow-2xl p-6 md:p-8 space-y-6">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-[#0D0D0D]/15 pb-4">
              <div className="flex items-center gap-3.5">
                <span className="material-symbols-outlined text-[#D9363E] animate-spin" style={{ animationDuration: "10s" }}>settings_suggest</span>
                <div>
                  <h3 className="text-xl font-serif font-black text-[#0D0D0D]">
                    Tumpa Simulation Core
                  </h3>
                  <span className="text-[9px] font-mono uppercase text-[#D9363E] tracking-widest font-bold block mt-0.5">
                    Live Telemetry Playground
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowDemoModal(false)}
                className="w-8 h-8 rounded-none border border-[#0D0D0D]/20 hover:border-[#0D0D0D] text-[#0D0D0D] flex items-center justify-center cursor-pointer transition-transform duration-200 hover:rotate-90"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>

            {/* Simulator content / Interactive telemetry sliders */}
            <p className="text-xs text-[#0D0D0D]/80 font-serif leading-relaxed">
              Interact with the municipal simulation matrices below. Adjust regional load demands to test core routing resilience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Surge */}
              <div className={`p-4 rounded-none border transition-all space-y-3 ${
                surgeActive ? "bg-[#D9363E]/5 border-2 border-[#D9363E] shadow-sm" : "bg-transparent border border-[#0D0D0D]/20 hover:border-[#0D0D0D]"
              }`}>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-serif font-bold text-[#0D0D0D]">Renewables Peak</span>
                  <span className="material-symbols-outlined text-[#D9363E] text-lg">solar_power</span>
                </div>
                <p className="text-[10px] text-[#0D0D0D]/70 font-serif">Force 100% solar/wind into local grids.</p>
                <button
                  type="button"
                  onClick={() => setSurgeActive(!surgeActive)}
                  className={`w-full py-2 rounded-none font-mono text-[9px] font-bold uppercase cursor-pointer border transition-colors ${
                    surgeActive ? "bg-[#D9363E] border-[#D9363E] text-white" : "bg-transparent border-[#0D0D0D] text-[#0D0D0D] hover:bg-[#0D0D0D]/5"
                  }`}
                >
                  {surgeActive ? "ON (100% GREEN)" : "ENGAGE INPUTS"}
                </button>
              </div>

              {/* Heatwave */}
              <div className={`p-4 rounded-none border transition-all space-y-3 ${
                heatwaveActive ? "bg-[#D9363E]/5 border-2 border-[#D9363E] shadow-sm" : "bg-transparent border border-[#0D0D0D]/20 hover:border-[#0D0D0D]"
              }`}>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-serif font-bold text-[#0D0D0D]">Peak Heatwave</span>
                  <span className="material-symbols-outlined text-[#D9363E] text-lg">thermostat</span>
                </div>
                <p className="text-[10px] text-[#0D0D0D]/70 font-serif">Draw maximum HVAC loads towards 6.2 GW.</p>
                <button
                  type="button"
                  onClick={() => setHeatwaveActive(!heatwaveActive)}
                  className={`w-full py-2 rounded-none font-mono text-[9px] font-bold uppercase cursor-pointer border transition-colors ${
                    heatwaveActive ? "bg-[#D9363E] border-[#D9363E] text-white" : "bg-transparent border-[#0D0D0D] text-[#0D0D0D] hover:bg-[#0D0D0D]/5"
                  }`}
                >
                  {heatwaveActive ? "ON (HVAC PEAK)" : "TRIGGER SCENARIO"}
                </button>
              </div>

              {/* Fleet clear */}
              <div className={`p-4 rounded-none border transition-all space-y-3 ${
                fleetCleared ? "bg-[#D9363E]/5 border-2 border-[#D9363E] shadow-sm" : "bg-transparent border border-[#0D0D0D]/20 hover:border-[#0D0D0D]"
              }`}>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-serif font-bold text-[#0D0D0D]">Deploy Fleets</span>
                  <span className="material-symbols-outlined text-[#D9363E] text-lg">electric_rickshaw</span>
                </div>
                <p className="text-[10px] text-[#0D0D0D]/70 font-serif">Force dispatch of autonomous utility sweeps.</p>
                <button
                  type="button"
                  onClick={() => setFleetCleared(!fleetCleared)}
                  className={`w-full py-2 rounded-none font-mono text-[9px] font-bold uppercase cursor-pointer border transition-colors ${
                    fleetCleared ? "bg-[#D9363E] border-[#D9363E] text-white" : "bg-transparent border-[#0D0D0D] text-[#0D0D0D] hover:bg-[#0D0D0D]/5"
                  }`}
                >
                  {fleetCleared ? "ON (DISPATCHED ✓)" : "LAUNCH SHUTTLES"}
                </button>
              </div>
            </div>

            {/* Diagnostics Scroll Feed Console */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono text-[#0D0D0D]/60 uppercase tracking-widest block font-bold">
                Command Terminal Logs
              </span>
              <div className="bg-[#0D0D0D] font-mono text-[10px] p-4 rounded-none h-32 overflow-y-auto space-y-1.5 text-slate-300 custom-scrollbar select-text selection:bg-[#D9363E]/40">
                <p className="text-[#D9363E] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-[#D9363E] rounded-full animate-ping" />
                  <span>[CONNECTED] Core municipal engine online at 200 codes</span>
                </p>
                {surgeActive && (
                  <p className="text-[#D9363E] font-semibold">
                    [SIMULATE] Clean offset active: Wind turbine feeds balancing industrial demand.
                  </p>
                )}
                {heatwaveActive && (
                  <p className="text-[#D9363E] font-semibold animate-pulse">
                    [CRITICAL] Thermal spike: Core HVAC running high-throughput loops. Air Quality index updated.
                  </p>
                )}
                {fleetCleared && (
                  <p className="text-slate-200">
                    [DISPATCH] Fleet dispatched across district collectors. Paths calibrated with urban AI.
                  </p>
                )}
                <p className="text-slate-400">[INFO] Live telemetry stream calibrated to Georgia & Playfair Display.</p>
                <p className="text-slate-500">[STATUS] All services online.</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSurgeActive(false);
                  setHeatwaveActive(false);
                  setFleetCleared(false);
                }}
                className="px-5 py-2.5 bg-transparent border border-[#0D0D0D]/30 text-[#0D0D0D] hover:bg-[#0D0D0D]/5 font-serif text-[10px] font-bold uppercase transition-colors rounded-none cursor-pointer"
              >
                Reset Scenarios
              </button>
              <button
                type="button"
                onClick={() => setShowDemoModal(false)}
                className="px-6 py-2.5 bg-[#D9363E] hover:bg-[#c22d34] text-white font-serif text-[10px] font-bold uppercase transition-colors rounded-none cursor-pointer"
              >
                Acknowledge simulation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
