import React, { useState } from "react";
import { ViewState } from "../types";

interface UserProfile {
  email: string;
  name: string;
  ward: string;
  id: string;
  credits: number;
  avatar: string;
}

interface AccountViewProps {
  user: UserProfile;
  onUpdateUser: (newUser: UserProfile) => void;
  onSignOut: () => void;
  onNavigate: (view: ViewState) => void;
}

export default function AccountView({ user, onUpdateUser, onSignOut, onNavigate }: AccountViewProps) {
  const [name, setName] = useState(user.name);
  const [ward, setWard] = useState(user.ward);
  const [email, setEmail] = useState(user.email);
  const [notifyMethod, setNotifyMethod] = useState("Push Registry System");
  
  // Settings
  const [maxGridLimit, setMaxGridLimit] = useState(5.4); // In kW
  const [bAlertOnPeaks, setBAlertOnPeaks] = useState(true);
  const [bAutoDischargeBattery, setBAutoDischargeBattery] = useState(false);

  // States for save feedback
  const [isSaving, setIsSaving] = useState(false);
  const [saveBanner, setSaveBanner] = useState(false);

  // Historic ledger records based on user balance
  const [ledgerEntries, setLedgerEntries] = useState([
    { event: "Anomalous Heap Observation Confirmed", detail: "Mission St. Route Shift Node", change: "+20 Points", color: "text-[#D9363E]", date: "Today 11:24 AM" },
    { event: "Recycle Glass Deposit #2389", detail: "Maple Depot Clear Salvage", change: "+45 Points", color: "text-[#D9363E]", date: "Yesterday 4:50 PM" },
    { event: "Household Heating Co-efficiency Align", detail: "Sector 7 Automated Peak Offset", change: "+15 Points", color: "text-[#D9363E]", date: "June 10, 2026" },
    { event: "Micro-solar Surplus Grid Donation", detail: "District 4 Sub-Battery Accumulator", change: "+150 Points", color: "text-[#D9363E]", date: "June 08, 2026" },
    { event: "Municipal Thermal Draw Penalty", detail: "HVAC usage spike above 7.0 kW", change: "-10 Points", color: "text-[#0D0D0D]/50", date: "June 05, 2026" }
  ]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      onUpdateUser({
        ...user,
        name: name,
        ward: ward,
        email: email
      });
      setSaveBanner(true);
      setTimeout(() => setSaveBanner(false), 3500);

      // Add a ledger entry representing config calibration change!
      setLedgerEntries(prev => [
        {
          event: "Grid Calibration Settings Adjusted",
          detail: `Grid limit updated to ${maxGridLimit} kW`,
          change: "Calibrated",
          color: "text-amber-800",
          date: "Just Now"
        },
        ...prev
      ]);
    }, 1000);
  };

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12 animate-fade-in text-[#0D0D0D]">
      
      {/* Editorial Press Topline Header Strip */}
      <div className="border-b border-[#0D0D0D]/15 pb-4 flex flex-col md:flex-row justify-between gap-2 text-[10px] md:text-[11px] tracking-[0.15em] uppercase font-serif font-bold text-[#0D0D0D]/60">
        <div>Registry Section / Settings</div>
        <div>Urban Autonomy Archive</div>
        <div>Resident Passport: {user.id}</div>
      </div>

      {/* Header Title Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#0D0D0D]/15">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#D9363E] uppercase font-bold block mb-1">
            MUNICIPAL RECORDS PANEL
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-black uppercase text-[#0D0D0D]">
            CITIZEN PASSPORT & SETTINGS
          </h1>
          <p className="text-xs md:text-sm font-serif italic text-[#0D0D0D]/70 mt-2">
            Calibrate grid targets, track historical credits, and keep your communication nodes verified.
          </p>
        </div>
        
        {/* Sign Out Button */}
        <button
          onClick={onSignOut}
          className="border border-[#0D0D0D] px-6 py-3.5 hover:bg-[#D9363E] hover:border-[#D9363E] hover:text-[#F5F2ED] text-[10px] font-serif uppercase tracking-wider font-bold transition-all cursor-pointer rounded-none self-start md:self-auto"
        >
          Revoke Session (Sign Out)
        </button>
      </div>

      {saveBanner && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 font-serif text-xs rounded-none flex items-center justify-between animate-fade-in shadow-sm">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[15px]">verified_user</span>
            <span>Passport details successfully saved & synced to local municipal registry.</span>
          </div>
          <button onClick={() => setSaveBanner(false)} className="text-[9px] font-mono uppercase underline hover:no-underline cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Editorial ID Passport Card & Historic Ledger entries */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Tumpa Citizen ID Card */}
          <div className="border-2 border-[#0D0D0D] bg-white/50 p-6 rounded-none relative overflow-hidden space-y-6 shadow-md">
            {/* Holographic style lines overlay */}
            <div className="absolute inset-0 bg-holo-texture opacity-[0.03] pointer-events-none" />
            <div className="absolute top-2 right-2 border-2 border-[#D9363E] bg-[#D9363E]/5 px-2.5 py-0.5 text-[8px] font-mono text-[#D9363E] font-black uppercase tracking-wider">
              VALIDATED CIVIC IDENTITY
            </div>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 border-2 border-[#0D0D0D] bg-white overflow-hidden flex-shrink-0">
                <img
                  src={user.avatar}
                  className="w-full h-full object-cover filter saturate-50 contrast-125"
                  alt={user.name}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-[8px] font-mono text-[#0D0D0D]/50 uppercase block font-semibold">TUMPA CITY PORTAL</span>
                <h3 className="text-xl font-serif font-black uppercase text-[#0D0D0D] leading-tight truncate max-w-[180px]">
                  {user.name}
                </h3>
                <span className="text-[10px] font-serif text-[#D9363E] italic mt-0.5 block">{user.ward}</span>
              </div>
            </div>

            {/* Passport stats listing */}
            <div className="border-t border-[#0D0D0D]/15 pt-4 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[8px] font-mono text-[#0D0D0D]/50 uppercase tracking-wider block font-bold">MUNICIPAL DEPUTY ID</span>
                <p className="font-serif text-sm font-bold text-[#0D0D0D]">{user.id}</p>
              </div>
              <div>
                <span className="text-[8px] font-mono text-[#0D0D0D]/50 uppercase tracking-wider block font-bold">CREDIT STATUS</span>
                <p className="font-serif text-sm font-bold text-[#D9363E]">{user.credits.toLocaleString()} Points</p>
              </div>
            </div>

            <div className="border-t border-[#0D0D0D]/15 pt-4 space-y-2">
              <span className="text-[8px] font-mono text-[#0D0D0D]/50 uppercase tracking-wider block font-bold">REGISTRY LEVEL ACCREDIT</span>
              <div className="flex justify-between items-center text-xs font-serif">
                <span className="text-[#0D0D0D]">Bronze Master Contributor</span>
                <span className="font-mono text-[10px] bg-[#0D0D0D]/10 text-[#0D0D0D] px-2 py-0.5 uppercase tracking-wide">Rank #3</span>
              </div>
            </div>
          </div>

          {/* Environmental Target Parameters Info */}
          <div className="border border-[#0D0D0D] p-5 space-y-4 bg-transparent shadow-sm">
            <h4 className="text-xs font-serif font-bold uppercase tracking-wider text-[#0D0D0D] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#D9363E] text-base">eco</span>
              District Ward Averages
            </h4>
            <div className="space-y-3 font-serif text-xs">
              <div className="flex justify-between items-center py-1.5 border-b border-[#0D0D0D]/5">
                <span className="text-[#0D0D0D]/75">Ward Recycling Target</span>
                <span className="font-mono text-[#0D0D0D] font-bold">75% median</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-[#0D0D0D]/5">
                <span className="text-[#0D0D0D]/75">Clean Energy Fraction</span>
                <span className="font-mono text-[#D9363E] font-bold">68% peak</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-[#0D0D0D]/75">Current Ward Carbon Rank</span>
                <span className="font-mono text-emerald-800 font-bold">Master Class A</span>
              </div>
            </div>
            
            <p className="text-[10px] text-[#0D0D0D]/50 font-serif italic text-center">
              Settings directly impact microgrid distribution weights.
            </p>
          </div>

        </div>

        {/* Center/Right: Profile Editor and Target Calibration Sliders */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Profile Details (First Column) */}
          <section className="bg-transparent border border-[#0D0D0D] p-6 md:p-8 space-y-6 shadow-sm">
            <div className="border-b border-[#0D0D0D]/15 pb-3">
              <h3 className="text-base font-serif font-black uppercase text-[#0D0D0D]">Passport Details</h3>
              <p className="text-[11px] font-serif italic text-[#0D0D0D]/75">Secure communication coordinate vectors</p>
            </div>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] font-mono tracking-widest text-[#0D0D0D]/60 uppercase font-bold block">
                  Resident Ident Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F5F2ED] border border-[#0D0D0D]/20 focus:border-[#D9363E] outline-none rounded-none py-2.5 px-3 text-xs text-[#0D0D0D] font-serif transition-colors"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono tracking-widest text-[#0D0D0D]/60 uppercase font-bold block">
                  Resident Security Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F5F2ED] border border-[#0D0D0D]/20 focus:border-[#D9363E] outline-none rounded-none py-2.5 px-3 text-xs text-[#0D0D0D] font-serif transition-colors"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono tracking-widest text-[#0D0D0D]/60 uppercase font-bold block">
                  District Ward Sector
                </label>
                <select
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  className="w-full bg-[#F5F2ED] border border-[#0D0D0D]/20 focus:border-[#D9363E] outline-none rounded-none py-2.5 px-2 text-xs text-[#0D0D0D] font-serif cursor-pointer"
                >
                  <option>Ward 4 - Greenhaven</option>
                  <option>Ward 7 - Tech District</option>
                  <option>Ward 3 - SOMA</option>
                  <option>Ward 11 - Port Terminals</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono tracking-widest text-[#0D0D0D]/60 uppercase font-bold block">
                  Notification Alert Method
                </label>
                <select
                  value={notifyMethod}
                  onChange={(e) => setNotifyMethod(e.target.value)}
                  className="w-full bg-[#F5F2ED] border border-[#0D0D0D]/20 focus:border-[#D9363E] outline-none rounded-none py-2.5 px-2 text-xs text-[#0D0D0D] font-serif cursor-pointer"
                >
                  <option>SMS Mobile Network</option>
                  <option>Registry App Notification</option>
                  <option>Push Registry System</option>
                  <option>Do Not Dispatch Alerts</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-3.5 bg-[#0D0D0D] hover:bg-[#D9363E] text-white font-serif text-[11px] font-black uppercase tracking-wider rounded-none transition-all duration-300 flex justify-center items-center gap-1.5 cursor-pointer shadow-sm"
              >
                {isSaving ? "Saving details..." : "Sync Profile Changes"}
              </button>
            </form>
          </section>

          {/* Grid target calibrations (Second Column) */}
          <section className="bg-transparent border border-[#0D0D0D] p-6 md:p-8 space-y-6 shadow-sm">
            <div className="border-b border-[#0D0D0D]/15 pb-3">
              <h3 className="text-base font-serif font-black uppercase text-[#0D0D0D]">Grid Core Calibration</h3>
              <p className="text-[11px] font-serif italic text-[#0D0D0D]/75">Set residential energy conservation goals</p>
            </div>

            <div className="space-y-6">
              
              {/* Range limit */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-serif">
                  <span className="font-bold text-[#0D0D0D]">Peak Grid Draw Target</span>
                  <span className="font-mono text-[#D9363E] font-black">{maxGridLimit} kW</span>
                </div>
                <input
                  type="range"
                  min="2.0"
                  max="10.0"
                  step="0.2"
                  value={maxGridLimit}
                  onChange={(e) => setMaxGridLimit(parseFloat(e.target.value))}
                  className="w-full accent-[#D9363E] cursor-pointer"
                />
                <p className="text-[10px] text-[#0D0D0D]/50 font-serif leading-snug">
                  Calibrates peak capacity draw thresholds. Dropping limit scales household subgrid preferences high on AI dispatch.
                </p>
              </div>

              {/* Toggles */}
              <div className="space-y-4 pt-2 border-t border-[#0D0D0D]/10">
                
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1 space-y-1">
                    <span className="text-xs font-serif font-bold text-[#0D0D0D]">Smart-Heatwave Detour Alerts</span>
                    <p className="text-[10px] text-[#0D0D0D]/60 font-serif">
                      Receive rapid indicators when general grid loads trend over 6.0 GW coordinates.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={bAlertOnPeaks}
                    onChange={(e) => setBAlertOnPeaks(e.target.checked)}
                    className="mt-1 accent-[#D9363E] cursor-pointer"
                  />
                </div>

                <div className="flex justify-between items-start gap-4 pt-1">
                  <div className="flex-1 space-y-1">
                    <span className="text-xs font-serif font-bold text-[#0D0D0D]">Auto-Discharge Battery Unit</span>
                    <p className="text-[10px] text-[#0D0D0D]/60 font-serif">
                      Permit local household accumulator battery storage grid backfeed contribution during spikes.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={bAutoDischargeBattery}
                    onChange={(e) => setBAutoDischargeBattery(e.target.checked)}
                    className="mt-1 accent-[#D9363E] cursor-pointer"
                  />
                </div>

              </div>

              <div className="border border-[#D9363E]/30 bg-[#D9363E]/5 p-3.5 rounded-none text-[11px] text-[#0D0D0D] space-y-1">
                <span className="font-serif font-bold uppercase tracking-wider text-[#D9363E]">Carbon Mitigation Bonus:</span>
                <p className="leading-relaxed font-serif text-[#0D0D0D]/80">
                  By enabling microgrid target backfeed, you qualify for automated <strong className="text-[#D9363E]">+10 points/day</strong> accumulation cycles.
                </p>
              </div>

            </div>
          </section>

          {/* Historic Ledger Entries (Full Width Across columns) */}
          <section className="bg-transparent border border-[#0D0D0D] p-6 md:p-8 space-y-4 shadow-sm md:col-span-2">
            <div className="border-b border-[#0D0D0D]/15 pb-2">
              <h3 className="text-base font-serif font-black uppercase text-[#0D0D0D]">Environmental Registry Audit Ledger</h3>
              <p className="text-[11px] font-serif italic text-[#0D0D0D]/70">Historical points ledger trace from municipal node databases</p>
            </div>

            <div className="divide-y divide-[#0D0D0D]/10 text-xs font-serif">
              {ledgerEntries.map((log, idx) => (
                <div key={idx} className="flex justify-between items-center py-3 hover:bg-[#0D0D0D]/2 transition-colors duration-150">
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-[#0D0D0D]">{log.event}</h4>
                    <p className="text-[10px] text-[#0D0D0D]/55 font-mono uppercase tracking-wide">{log.detail} • <span className="opacity-70">{log.date}</span></p>
                  </div>
                  <span className={`font-mono font-bold text-sm ${log.color}`}>{log.change}</span>
                </div>
              ))}
            </div>
          </section>

        </div>

      </div>

      <style>{`
        .bg-holo-texture {
          background-image: repeating-linear-gradient(0deg, #D9363E, #D9363E 1px, transparent 1px, transparent 12px);
        }
      `}</style>

    </div>
  );
}
