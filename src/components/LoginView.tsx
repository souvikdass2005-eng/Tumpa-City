import React, { useState } from "react";
import { ViewState } from "../types";

interface LoginViewProps {
  onLoginSuccess: (userData: {
    email: string;
    name: string;
    ward: string;
    id: string;
    credits: number;
    avatar: string;
  }) => void;
  onNavigate: (view: ViewState) => void;
}

export default function LoginView({ onLoginSuccess, onNavigate }: LoginViewProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [ward, setWard] = useState("Ward 4 - Greenhaven");
  const [hasAcceptedBylaws, setHasAcceptedBylaws] = useState(false);
  
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Quick Demo Auto-fill Helper
  const handleQuickFill = () => {
    setEmail("citizen.representative@tumpa.gov");
    setPassword("matrix4.2");
    setName("Elena Rostova");
    setWard("Ward 4 - Greenhaven");
    setHasAcceptedBylaws(true);
    setErrorMsg("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Simple validation
    if (!email) {
      setErrorMsg("Please specify a valid municipal email address.");
      return;
    }
    if (!password) {
      setErrorMsg("Password credentials cannot be blank.");
      return;
    }
    if (isRegistering && !name) {
      setErrorMsg("Please specify your resident identifier name.");
      return;
    }
    if (!hasAcceptedBylaws) {
      setErrorMsg("You must acknowledge the Tumpa Municipal Bylaws.");
      return;
    }

    setIsSubmitting(true);

    // Simulate verified latency response
    setTimeout(() => {
      setIsSubmitting(false);
      
      // Seed user profile
      onLoginSuccess({
        email: email,
        name: isRegistering ? name : (email === "citizen.representative@tumpa.gov" ? "Elena Rostova" : email.split("@")[0]),
        ward: ward,
        id: isRegistering ? "REP-" + Math.floor(100 + Math.random() * 900) : "REP-904",
        credits: email === "citizen.representative@tumpa.gov" ? 1250 : 250,
        avatar: email === "citizen.representative@tumpa.gov" 
          ? "https://lh3.googleusercontent.com/aida-public/AB6AXuCaUmyMCjtlWW35BN9vxEjLdYOU9psfIo4yhcOw-lmxTNp8zM_CvTbvYekA617S0QKlOTIB2WjbaS_8aDXyowkXqNYU0Yfpk53xTTMZuGAmt7qtjcau_2-bZzLaLaNdzThdgjGUL2zHAQDqI1ySGAXAKsyDHy2slf77NMvgaxumV_1DjOzf1YCh2T36sKS6-ZRF1OgJEBgA5tHEXV1B3qLhTTgNZ9ZEFAWqxxwB3lulw5GHuk5C7641dM86w5w3u-P3ZrI6V9LsPEil" 
          : "https://lh3.googleusercontent.com/aida-public/AB6AXuCaUmyMCjtlWW35BN9vxEjLdYOU9psfIo4yhcOw-lmxTNp8zM_CvTbvYekA617S0QKlOTIB2WjbaS_8aDXyowkXqNYU0Yfpk53xTTMZuGAmt7qtjcau_2-bZzLaLaNdzThdgjGUL2zHAQDqI1ySGAXAKsyDHy2slf77NMvgaxumV_1DjOzf1YCh2T36sKS6-ZRF1OgJEBgA5tHEXV1B3qLhTTgNZ9ZEFAWqxxwB3lulw5GHuk5C7641dM86w5w3u-P3ZrI6V9LsPEil"
      });
      onNavigate("account");
    }, 1200);
  };

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 animate-fade-in text-[#0D0D0D]">
      {/* Topline header strip matching home style */}
      <div className="border-b border-[#0D0D0D]/15 pb-4 flex flex-col md:flex-row justify-between gap-2 text-[10px] md:text-[11px] tracking-[0.15em] uppercase font-serif font-bold text-[#0D0D0D]/60 mb-12">
        <div>Registry Gate / Port 3000</div>
        <div>Tumpa Authentication Grid</div>
        <div>Security Protocol: AES-256</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white/40 backdrop-blur-md border border-[#0D0D0D] overflow-hidden rounded-none shadow-xl max-w-5xl mx-auto">
        
        {/* Left column: High-Fashion Editorial Promo Panel */}
        <div className="lg:col-span-5 bg-[#0D0D0D] text-[#F5F2ED] p-8 md:p-12 flex flex-col justify-between relative min-h-[400px]">
          {/* Subtle background element */}
          <div className="absolute inset-0 bg-radial-vibe opacity-20 pointer-events-none" />
          
          <div className="space-y-6 relative z-10">
            <span className="inline-block border border-white/35 px-3 py-1 text-[9px] tracking-widest uppercase font-mono font-bold text-[#D9363E]">
              SECURE SYNC v4.2
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-black tracking-tight uppercase leading-none text-[#F5F2ED]">
              RECLAIM <br />
              YOUR <br />
              <span className="text-[#D9363E] italic font-light lowercase">impact.</span>
            </h2>
          </div>

          <div className="space-y-6 relative z-10 pt-12">
            <blockquote className="text-xs md:text-sm font-serif italic text-white/70 leading-relaxed border-l-2 border-l-[#D9363E] pl-4">
              "A city is not just steel and stone. It is a shared covenant of resource, telemetry, and civic resolve."
            </blockquote>
            
            <div className="flex items-center gap-3 border-t border-white/10 pt-4">
              <span className="material-symbols-outlined text-[#D9363E] text-2xl">verified_user</span>
              <div>
                <span className="text-[8px] font-mono uppercase text-white/50 block font-bold">Authorized Network</span>
                <p className="text-[10px] text-white/80 font-serif">Encrypted ledger validation protocol active</p>
              </div>
            </div>
          </div>

          <style>{`
            .bg-radial-vibe {
              background: radial-gradient(circle at top left, #D9363E 0%, transparent 80%);
            }
          `}</style>
        </div>

        {/* Right column: Interactive login form */}
        <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between space-y-8">
          
          {/* Tab Selection */}
          <div className="space-y-4">
            <div className="flex border-b border-[#0D0D0D]/15 pb-2">
              <button
                onClick={() => {
                  setIsRegistering(false);
                  setErrorMsg("");
                }}
                className={`flex-1 pb-2.5 text-xs font-serif uppercase tracking-wider font-bold transition-all border-b-2 -mb-[10px] ${
                  !isRegistering
                    ? "text-[#D9363E] border-[#D9363E] font-black"
                    : "text-[#0D0D0D]/45 border-transparent hover:text-[#0D0D0D]"
                }`}
              >
                Sign In to Registry
              </button>
              <button
                onClick={() => {
                  setIsRegistering(true);
                  setErrorMsg("");
                }}
                className={`flex-1 pb-2.5 text-xs font-serif uppercase tracking-wider font-bold transition-all border-b-2 -mb-[10px] ${
                  isRegistering
                    ? "text-[#D9363E] border-[#D9363E] font-black"
                    : "text-[#0D0D0D]/45 border-transparent hover:text-[#0D0D0D]"
                }`}
              >
                Create Resident ID
              </button>
            </div>
            
            <p className="text-[11px] font-serif italic text-[#0D0D0D]/70">
              {isRegistering 
                ? "Establish coordinates link and join 20,000+ residents logging daily power saves & recyclings."
                : "Enter credentials to load municipal passport, live green credits balances, and message historical traces."}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {errorMsg && (
              <div className="p-3.5 bg-red-500/10 border border-red-500/20 text-red-700 font-serif text-xs rounded-none flex items-center gap-2 animate-shake">
                <span className="material-symbols-outlined text-[15px]">warning</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {isRegistering && (
              <div className="space-y-1">
                <label className="text-[10px] font-mono tracking-widest text-[#0D0D0D]/60 uppercase font-bold block">
                  Full Resident Ident Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Elena Rostova"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F5F2ED]/60 focus:bg-[#F5F2ED] border border-[#0D0D0D] rounded-none py-3 px-4 text-xs text-[#0D0D0D] outline-none font-serif transition-colors"
                  required={isRegistering}
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-mono tracking-widest text-[#0D0D0D]/60 uppercase font-bold block">
                Official Municipal Email
              </label>
              <input
                type="email"
                placeholder="representative@tumpa.gov"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#F5F2ED]/60 focus:bg-[#F5F2ED] border border-[#0D0D0D] rounded-none py-3 px-4 text-xs text-[#0D0D0D] outline-none font-serif transition-colors"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono tracking-widest text-[#0D0D0D]/60 uppercase font-bold block">
                  Covenant Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#F5F2ED]/60 focus:bg-[#F5F2ED] border border-[#0D0D0D] rounded-none py-3 px-4 text-xs text-[#0D0D0D] outline-none font-serif transition-colors"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono tracking-widest text-[#0D0D0D]/60 uppercase font-bold block">
                  District Ward Sector
                </label>
                <select
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  className="w-full bg-[#F5F2ED] border border-[#0D0D0D] rounded-none py-3 px-3 text-xs text-[#0D0D0D] outline-none font-serif"
                >
                  <option>Ward 4 - Greenhaven</option>
                  <option>Ward 7 - Tech District</option>
                  <option>Ward 3 - SOMA</option>
                  <option>Ward 11 - Port Terminals</option>
                </select>
              </div>
            </div>

            {/* Checkbox */}
            <div className="flex items-start gap-2.5 pt-2 select-none">
              <input
                type="checkbox"
                id="bylaws"
                checked={hasAcceptedBylaws}
                onChange={(e) => setHasAcceptedBylaws(e.target.checked)}
                className="mt-0.5 accent-[#D9363E] cursor-pointer"
              />
              <label htmlFor="bylaws" className="text-[11px] font-serif text-[#0D0D0D]/75 leading-tight cursor-pointer">
                I acknowledge the <strong className="text-[#D9363E] border-b border-b-[#D9363E]/20">Tumpa Smart Carbon Bylaws v4.2</strong> and authorize live telemetry reporting for local subgrids.
              </label>
            </div>

            {/* Submit Action Block */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-4 bg-[#0D0D0D] hover:bg-[#D9363E] text-white font-serif tracking-wider text-[11px] font-black uppercase rounded-none transition-all duration-300 flex justify-center items-center gap-2 cursor-pointer shadow-md"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping mr-1" />
                    Connecting Matrix...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">lock_open</span>
                    {isRegistering ? "Establish Resident Account" : "Access Personal Portal"}
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Quick Demo Assist */}
          <div className="border border-dashed border-[#0D0D0D]/30 p-4 bg-transparent space-y-2 mt-4 text-left">
            <h4 className="text-[10px] font-mono text-[#D9363E] uppercase tracking-wider font-extrabold flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">tips_and_updates</span>
              System Quick Access Profile
            </h4>
            <p className="text-[11px] font-serif text-[#0D0D0D]/70 leading-relaxed">
              Skip typing and load an authentic pre-registered Representative Profile directly for rapid system test parameters.
            </p>
            <button
              onClick={handleQuickFill}
              type="button"
              className="text-[9px] font-mono bg-[#0D0D0D]/5 border border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white px-3.5 py-2 uppercase tracking-wide rounded-none transition-all cursor-pointer font-bold duration-300"
            >
              Auto-fill Elena Rostova Credential
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
