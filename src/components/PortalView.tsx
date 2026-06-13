import React, { useState, useRef, useEffect } from "react";
import { Message } from "../types";

export default function PortalView() {
  const [credits, setCredits] = useState(1250);
  const [userRank, setUserRank] = useState(4);
  const [issuesResolved, setIssuesResolved] = useState(12);
  const [bSubmitted, setBSubmitted] = useState(false);
  const [bCelebration, setBCelebration] = useState(false);

  // Form states
  const [category, setCategory] = useState("Waste Management");
  const [description, setDescription] = useState("");
  const [imageSample, setImageSample] = useState<string | null>(null);

  // Chat states
  const chatBottomRef = useRef<HTMLDivElement | null>(null);
  const [chatVal, setChatVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Welcome back, citizen. I am Tumpa—your AI Sustainability Registry Assistant. Query any local carbon bylaws, microgrid load statuses, or request carrier redirection.",
      timestamp: "12:15 PM"
    },
    {
      role: "user",
      text: "How do I recycle glass containers here in the city center?",
      timestamp: "12:16 PM"
    },
    {
      role: "model",
      text: "Within the city center coordinates, glass bottles and jars should be routed directly to the municipal green drop stations. Guidelines require:\n\n* ✓ **Wash all containers** to remove organic residue.\n* ✓ **Unscrew metal caps** for raw salvage.\n* ✗ **Exclude general mirrors** or glassware mixes.\n\n*Nearest optimal drop node:* Maple Avenue Green Depot.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkKTCdd4tOQiz5z3Au7lrJscEI48DsWQTow8iS5igKKftQCdLb01_Fpd95gCKfeIX3iH1CWiJjij2bkMDHDQOlaAZf33mtNz82PRFtwG3kfV1D316f1TEMgzQDo3BQ73GMiCUEwDGP4oqufTYA_lafm5OCIzOupReJcSbvK-1e_Smng5bTUjhMztmwG-wl0Te2J0npYvYbOA7Qh8xIeSw-4OmkDguzU3PG78GiO6Yyc5O-0OInGYVVo9qOsR_DIOQ0CaO4iYe8nhnI",
      timestamp: "12:16 PM"
    }
  ]);

  const handleAttachMockPhoto = () => {
    setImageSample("https://lh3.googleusercontent.com/aida-public/AB6AXuAkKTCdd4tOQiz5z3Au7lrJscEI48DsWQTow8iS5igKKftQCdLb01_Fpd95gCKfeIX3iH1CWiJjij2bkMDHDQOlaAZf33mtNz82PRFtwG3kfV1D316f1TEMgzQDo3BQ73GMiCUEwDGP4oqufTYA_lafm5OCIzOupReJcSbvK-1e_Smng5bTUjhMztmwG-wl0Te2J0npYvYbOA7Qh8xIeSw-4OmkDguzU3PG78GiO6Yyc5O-0OInGYVVo9qOsR_DIOQ0CaO4iYe8nhnI");
  };

  const handleIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description) return;

    setBCelebration(true);
    setBSubmitted(true);
    setCredits((prev) => prev + 20);
    setIssuesResolved((prev) => prev + 1);

    setTimeout(() => {
      setUserRank(3);
    }, 2000);

    setTimeout(() => {
      setBCelebration(false);
    }, 4500);

    setDescription("");
    setImageSample(null);
  };

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const triggerChatCall = async (userInput: string) => {
    if (!userInput.trim()) return;

    const userMsg: Message = {
      role: "user",
      text: userInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            text: m.text
          }))
        })
      });
      const data = await res.json();
      
      const modelResponseText = data.text || "Your query has been logged. Can you specify your location coordinates?";
      
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: modelResponseText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      console.error("Gemini Assistant Chat request failed, using local model backup.", err);
      // Fallback
      setTimeout(() => {
        let reply = "I am currently syncing with local grid sensors. ";
        if (userInput.toLowerCase().includes("energy")) {
          reply = "The current SOMA residential grid logs **68% Clean Feed**. Standard recommendation: schedule major household appliance draws between 2:00 PM and 4:00 PM to align with raw solar peaks.";
        } else if (userInput.toLowerCase().includes("glass") || userInput.toLowerCase().includes("recycle")) {
          reply = "Rerouting to municipal ordinance **BIN #42**. Cleaned containers earn +20 Green Credits upon verified dropoff at Maple Depot.";
        } else if (userInput.toLowerCase().includes("traffic")) {
          reply = "Expressways average 14 minutes today. Diverting heavy commuter freight loads to secondary Bypass rings.";
        } else {
          reply = `Tumpa City Sustainability Engine has routed query trace: "${userInput}" to local district dispatch managers.`;
        }
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            text: reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 1000);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendChat = () => {
    if (!chatVal) return;
    const txt = chatVal;
    setChatVal("");
    triggerChatCall(txt);
  };

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12 animate-fade-in text-[#0D0D0D]">
      {/* Celebration overlay: High fashion certificate style rather than cheap alert */}
      {bCelebration && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F2ED]/95 backdrop-blur-sm animate-fade-in p-6">
          <div className="text-center space-y-6 max-w-md bg-[#F5F2ED] p-10 border border-[#0D0D0D] shadow-2xl rounded-none relative">
            <div className="absolute top-2 left-2 right-2 bottom-2 border border-[#0D0D0D]/10 pointer-events-none" />
            <span className="material-symbols-outlined text-5xl text-[#D9363E] animate-bounce">verified</span>
            <span className="text-[10px] font-mono tracking-widest text-[#0D0D0D]/50 uppercase font-bold block">
              OFFICIAL CERTIFICATE OF ACTION
            </span>
            <h2 className="text-2xl font-serif font-black uppercase text-[#0D0D0D] leading-none">Sustainability Logged</h2>
            <p className="text-xs font-serif text-[#0D0D0D]/80 leading-relaxed">
              Your civic observation has been authorized. <br />
              You have been granted <strong className="text-[#D9363E] font-mono">+20 Green Points</strong> on the city registry.
            </p>
            <div className="py-2.5 bg-[#D9363E]/5 text-[#D9363E] font-mono text-[10px] uppercase tracking-widest font-black border border-[#D9363E]/20">
              Climbed to Leaderboard Rank #3!
            </div>
            <button
              onClick={() => setBCelebration(false)}
              className="mt-2 w-full py-3 bg-[#0D0D0D] hover:bg-[#D9363E] text-white font-serif uppercase tracking-wider text-[11px] font-bold rounded-none transition-all cursor-pointer"
            >
              Continue Monitoring
            </button>
          </div>
        </div>
      )}

      {/* Page Title Header */}
      <div className="border-b border-[#0D0D0D]/15 pb-6">
        <span className="text-[10px] font-mono tracking-widest text-[#D9363E] uppercase font-bold block mb-1">
          PASSPORT & FEEDBACK
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-black uppercase text-[#0D0D0D]">
          CITIZEN SUSTAINABILITY PORTAL
        </h1>
        <p className="text-xs md:text-sm font-serif italic text-[#0D0D0D]/70 mt-2">
          Track neighborhood green credits, report local anomalies, and chat with the Tumpa Intelligent Assistant.
        </p>
      </div>

      {/* Hero passport row with flat structured boxes */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-2 border border-[#0D0D0D] p-6 flex flex-col justify-between min-h-[160px] bg-transparent shadow-sm rounded-none">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[9px] font-mono uppercase text-[#0D0D0D]/60 tracking-wider font-bold">Passport Balance ledger</span>
              <h2 className="text-4xl font-serif font-black text-[#D9363E]">{credits.toLocaleString()} Points</h2>
            </div>
            <span className="material-symbols-outlined text-[#D9363E] text-3xl">eco</span>
          </div>

          <div className="space-y-1.5 mt-4">
            <div className="w-full bg-[#0D0D0D]/10 h-1">
              <div
                className="bg-[#D9363E] h-full"
                style={{ width: `${(credits / 1500) * 100}%` }}
              />
            </div>
            <p className="text-[9px] text-[#0D0D0D]/50 font-mono uppercase tracking-widest font-bold">
              Next rank: {1500 - credits} points to Bronze Master Status
            </p>
          </div>
        </div>

        {/* Rank */}
        <div className="border border-[#0D0D0D] p-6 flex flex-col justify-between bg-transparent shadow-sm rounded-none">
          <span className="text-[9px] font-mono uppercase text-[#0D0D0D]/60 tracking-wider font-bold">Neighborhood Rank</span>
          <div className="flex items-baseline gap-1.5 my-2">
            <span className="text-5xl font-serif font-black text-[#D9363E]">#{userRank}</span>
            <span className="text-[10px] text-emerald-800 font-serif italic font-bold flex items-center">
              ▲ 2 ranks this term
            </span>
          </div>
          <p className="text-[9px] text-[#0D0D0D]/50 font-mono uppercase tracking-wider font-bold">Top 5% in Greenhaven Sector</p>
        </div>

        {/* Resolved */}
        <div className="border border-[#0D0D0D] p-6 flex flex-col justify-between bg-transparent shadow-sm rounded-none">
          <span className="text-[9px] font-mono uppercase text-[#0D0D0D]/60 tracking-wider font-bold">Issues Resolved</span>
          <div className="my-2">
            <span className="text-5xl font-serif font-black text-[#0D0D0D]">{issuesResolved}</span>
          </div>
          <p className="text-[9px] text-[#0D0D0D]/50 font-mono uppercase tracking-wider font-bold">3 reports currently pending audit</p>
        </div>
      </section>

      {/* Split layout block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Citizen tools & reports */}
        <div className="lg:col-span-7 space-y-6">
          {/* Issue Reporting Form */}
          <section className="bg-[#D9363E]/5 border-l-4 border-l-[#D9363E] border border-[#0D0D0D]/15 p-6 rounded-none space-y-4 shadow-sm text-[#0D0D0D]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#D9363E] text-2xl">add_a_photo</span>
              <h3 className="text-base font-serif font-black uppercase tracking-wide text-[#0D0D0D]">Report Urban Anomaly</h3>
            </div>
            <p className="text-xs font-serif text-[#0D0D0D]/80 leading-relaxed">
              Spotted overfilled collector bins, solar tracker alignment failure, or grid line degradation? Upload a coordinates photo trace. Tumpa optimization sweeps dispatch automatic cleaners.
            </p>

            <form onSubmit={handleIssueSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-[#0D0D0D]/60 uppercase tracking-wider font-bold block">Telemetry Photo</span>
                {imageSample ? (
                  <div className="relative border-2 border-dashed border-[#0D0D0D]/30 rounded-none h-32 overflow-hidden flex flex-col items-center justify-center bg-transparent">
                    <img src={imageSample} className="w-full h-full object-cover filter brightness-90 saturate-50" alt="Attachment" />
                    <button
                      type="button"
                      onClick={() => setImageSample(null)}
                      className="absolute top-1.5 right-1.5 px-2 py-1 bg-black text-[#F5F2ED] text-[9px] font-mono uppercase tracking-wider rounded-none cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={handleAttachMockPhoto}
                    className="border border-dashed border-[#0D0D0D]/40 rounded-none h-32 flex flex-col items-center justify-center cursor-pointer hover:bg-[#0D0D0D]/5 transition-all"
                  >
                    <span className="material-symbols-outlined text-[#0D0D0D]/60 mb-1">cloud_upload</span>
                    <span className="text-[9px] font-mono text-[#0D0D0D]/60 uppercase tracking-widest font-bold">Attach Sample Photo</span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono text-[#0D0D0D]/60 uppercase tracking-wider font-bold block">Anomaly Class</span>
                  <select
                    className="w-full bg-[#F5F2ED] border border-[#0D0D0D] rounded-none p-2.5 text-xs text-[#0D0D0D] outline-none font-serif"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option>Waste Management Heap</option>
                    <option>Energy Grid Leak / Spark</option>
                    <option>Blockage / Traffic Hazard</option>
                    <option>Green Space Damage</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono text-[#0D0D0D]/60 uppercase tracking-wider font-bold block">Details / Address</span>
                  <input
                    type="text"
                    className="w-full bg-[#F5F2ED] border border-[#0D0D0D] rounded-none p-2.5 text-xs text-[#0D0D0D] outline-none font-serif"
                    placeholder="e.g., Blockage at SOMA 5th corridor"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="md:col-span-2 py-3.5 bg-[#0D0D0D] hover:bg-[#D9363E] text-white font-serif text-[10px] font-bold tracking-wider rounded-none uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                SUBMIT CIVIC DISPATCH <span className="opacity-80 font-mono text-[9px]">(+20 POINTS)</span>
              </button>
            </form>
          </section>

          {/* Leaders & Rewards row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Leaderboard */}
            <section className="border border-[#0D0D0D] rounded-none p-5 space-y-4 shadow-sm bg-transparent">
              <h3 className="text-xs font-serif font-bold uppercase tracking-wider text-[#0D0D0D]">Neighborhood Leaderboard</h3>
              <div className="space-y-2">
                {[
                  { rank: 1, name: "Elena R.", score: 2410, cursor: false, col: "bg-stone-400" },
                  { rank: 2, name: "Marcus K.", score: 1380, cursor: false, col: "bg-orange-300" },
                  { rank: 3, name: "You", score: credits, cursor: true, col: "bg-[#D9363E]" },
                  { rank: 4, name: "Sasha L.", score: 1120, cursor: false, col: "bg-neutral-400" },
                ].map((user, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-2.5 rounded-none border transition-all ${
                      user.cursor
                        ? "bg-[#D9363E]/5 border-[#D9363E]"
                        : "bg-transparent border-[#0D0D0D]/10"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs font-bold leading-none ${user.cursor ? "text-[#D9363E]" : "text-[#0D0D0D]/60"}`}>
                        {user.rank}
                      </span>
                      <div className={`w-6 h-6 rounded-none ${user.col} flex items-center justify-center font-mono text-[8px] text-white font-black`}>
                        {user.name === "You" ? "ME" : user.name.slice(0, 2).toUpperCase()}
                      </div>
                      <span className={`text-xs font-serif font-bold ${user.cursor ? "text-[#D9363E]" : "text-[#0D0D0D]"}`}>
                        {user.name}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#0D0D0D] font-bold">{user.score.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Badges / Rewards */}
            <section className="border border-[#0D0D0D] rounded-none p-5 space-y-4 shadow-sm flex flex-col justify-between bg-transparent">
              <h3 className="text-xs font-serif font-bold uppercase tracking-wider text-[#0D0D0D]">Honorary Badge Badges</h3>
              <div className="flex gap-4 items-center justify-around py-1">
                <div className="flex flex-col items-center gap-1.5 group select-none">
                  <div className="w-12 h-12 bg-[#D9363E]/10 border border-[#D9363E]/40 rounded-full flex items-center justify-center text-[#D9363E]">
                    <span className="material-symbols-outlined text-xl">delete_sweep</span>
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-tight text-[#0D0D0D]">Recycle Pro</span>
                </div>

                <div className="flex flex-col items-center gap-1.5 group select-none">
                  <div className="w-12 h-12 bg-[#0D0D0D]/10 border border-[#0D0D0D]/40 rounded-full flex items-center justify-center text-[#0D0D0D]">
                    <span className="material-symbols-outlined text-xl">bolt</span>
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-tight text-[#0D0D0D]">Solar Saver</span>
                </div>

                <div className="flex flex-col items-center gap-1.5 opacity-35 select-none">
                  <div className="w-12 h-12 bg-transparent border border-[#0D0D0D]/20 rounded-full flex items-center justify-center text-[#0D0D0D]/40">
                    <span className="material-symbols-outlined text-xl">directions_bike</span>
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-tight text-[#0D0D0D]/50">Rider</span>
                </div>
              </div>

              {/* Reward unlocked preview */}
              <div className="border border-[#D9363E]/30 bg-[#D9363E]/5 p-3 rounded-none flex items-center gap-3">
                <span className="material-symbols-outlined text-lg text-[#D9363E]">confirmation_number</span>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-serif font-bold text-[#0D0D0D] truncate leading-tight uppercase">Transit Pass (1 Month)</h4>
                  <span className="text-[9px] font-mono text-[#0D0D0D]/60 uppercase tracking-wide">Cost: 1,000 Points (Unlocked!)</span>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Right Side: Chat System */}
        <div className="lg:col-span-5 border border-[#0D0D0D] rounded-none h-[610px] flex flex-col justify-between shadow-sm relative overflow-hidden bg-transparent">
          <div className="px-5 py-4 border-b border-[#0D0D0D]/15 bg-[#0D0D0D]/5 flex justify-between items-center z-10 relative">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-none bg-[#D9363E] flex items-center justify-center text-white font-bold border border-[#D9363E]">
                <span className="material-symbols-outlined text-base">eco</span>
              </div>
              <div>
                <h3 className="text-xs font-serif font-black uppercase text-[#0D0D0D] leading-none">Sustainability Assistant</h3>
                <span className="text-[8px] font-mono text-[#D9363E] inline-block mt-0.5 uppercase tracking-widest font-black">
                  Core Neural Sync On
                </span>
              </div>
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#D9363E] animate-pulse" />
          </div>

          {/* Messages block */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 relative z-10 font-serif">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex gap-3 max-w-[85%] ${m.role === "user" ? "ml-auto flex-row-reverse" : ""}`}>
                <div className={`w-7 h-7 rounded-none flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  m.role === "user"
                    ? "bg-[#0D0D0D] text-white border border-[#0D0D0D]"
                    : "bg-[#D9363E] text-white border border-[#D9363E]"
                }`}>
                  <span className="material-symbols-outlined text-xs">
                    {m.role === "user" ? "person" : "eco"}
                  </span>
                </div>
                <div className={`px-4 py-3 rounded-none text-xs leading-relaxed space-y-3 border ${
                  m.role === "user"
                    ? "bg-[#0D0D0D]/5 border-[#0D0D0D]/30 text-[#0D0D0D]"
                    : "bg-[#F5F2ED] border-[#0D0D0D]/20 text-[#0D0D0D]"
                }`}>
                  <p className="whitespace-pre-line" dangerouslySetInnerHTML={{ __html: m.text.replace(/\*\?(.*?)\*\?/g, "<strong>$1</strong>") }} />
                  {m.image && (
                    <div className="rounded-none overflow-hidden h-28 relative border border-[#0D0D0D]/25">
                      <img src={m.image} className="w-full h-full object-cover filter sepia saturate-50 contrast-125" alt="Map traces" />
                      <div className="absolute inset-x-0 bottom-0 bg-[#0D0D0D]/90 px-3 py-1.5 font-mono text-[9px] text-[#F5F2ED] flex items-center gap-1 uppercase tracking-wider">
                        <span className="material-symbols-outlined text-xs text-[#D9363E]">location_on</span>
                        <span>Maple Avenue Hub</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 max-w-[80%] animate-pulse">
                <div className="w-7 h-7 rounded-none bg-[#D9363E] text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-xs">eco</span>
                </div>
                <div className="bg-[#F5F2ED] border border-[#0D0D0D]/10 rounded-none px-4 py-3 text-xs text-[#0D0D0D]/70 italic font-mono uppercase tracking-widest text-[9px]">
                  Typing system response...
                </div>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Quick Recommendations Tags */}
          <div className="px-4 py-2 border-t border-[#0D0D0D]/15 z-10 relative bg-[#0D0D0D]/5">
            <div className="flex gap-2 overflow-x-auto pb-1">
              <button
                onClick={() => triggerChatCall("Energy report for today")}
                className="flex-shrink-0 px-3 py-1.5 rounded-none border border-[#D9363E] bg-white hover:bg-[#D9363E] hover:text-white text-[#D9363E] text-[9px] font-mono font-medium transition-all cursor-pointer uppercase tracking-wider"
              >
                Grid Load
              </button>
              <button
                onClick={() => triggerChatCall("How to recycle clear glass bottles")}
                className="flex-shrink-0 px-3 py-1.5 rounded-none border border-[#0D0D0D]/40 bg-white hover:bg-[#0D0D0D] hover:text-white text-[#0D0D0D] text-[9px] font-mono font-medium transition-all cursor-pointer uppercase tracking-wider"
              >
                Recycle Bin #42
              </button>
              <button
                onClick={() => triggerChatCall("Traffic congestion updates on route 101")}
                className="flex-shrink-0 px-3 py-1.5 rounded-none border border-[#0D0D0D]/40 bg-white hover:bg-[#0D0D0D] hover:text-white text-[#0D0D0D] text-[9px] font-mono font-medium transition-all cursor-pointer uppercase tracking-wider"
              >
                101 Bypass
              </button>
            </div>
          </div>

          {/* Text Input Row */}
          <div className="p-4 border-t border-[#0D0D0D]/15 flex gap-2 items-center bg-transparent z-10 relative">
            <input
              type="text"
              className="flex-1 bg-transparent border border-[#0D0D0D] rounded-none py-3 px-4 text-xs text-[#0D0D0D] placeholder:text-[#0D0D0D]/30 outline-none font-serif"
              placeholder="Ask about sustainability, carbon offsets, or recycles..."
              value={chatVal}
              onChange={(e) => setChatVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSendChat();
              }}
            />
            <button
              onClick={handleSendChat}
              className="bg-[#0D0D0D] hover:bg-[#D9363E] text-white w-10 h-10 rounded-none flex items-center justify-center transition-all cursor-pointer flex-shrink-0 shadow-sm"
            >
              <span className="material-symbols-outlined text-sm font-bold">send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
