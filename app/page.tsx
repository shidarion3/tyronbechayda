"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  // --- STATE MANAGEMENT ---
  const [isBooting, setIsBooting] = useState(true);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeVideoUrl, setActiveVideoUrl] = useState("");
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [activeImageUrl, setActiveImageUrl] = useState("");
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [terminalInput, setTerminalInput] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isVaultOpen, setIsVaultOpen] = useState(false);
  const [skillIndex, setSkillIndex] = useState(0);
  const [themeMode, setThemeMode] = useState(0);
  const [time, setTime] = useState("");
  const [isAtBottom, setIsAtBottom] = useState(false);

  // Layout States
// Layout States
  const showOtherProjects = true; // Flip to false anytime to hide [OTHER_PROJECTS]
  const [activeTab, setActiveTab] = useState("OPS_SYSTEMS");
  const [activeToolFilter, setActiveToolFilter] = useState("ALL");


  // --- MOCK DATA: OTHER PROJECTS (VA, RESEARCH & DEV) ---
  const otherProjects = [
    { id: 1, title: "AU_TRAINER_LEAD_GEN", type: "DATA_RESEARCH", color: "border-cyan-400", img: "/other-lead-gen.png" },
    { id: 2, title: "SMARTB_BRGY_PORTAL", type: "WEB_&_MOBILE_DEV", color: "border-fuchsia-400", img: "/other-smartb.png" },
    { id: 3, title: "GCAL_VA_SCHEDULE", type: "ADMIN_OPS", color: "border-yellow-400", img: "/other-gcal.png" },
    { id: 4, title: "PORTFOLIO_WEBSITE", type: "REACT_VERCEL", color: "border-emerald-400", img: "/other-portfolio.png" },
  ];


  const skills = [
    "Amazon Product Research",
    "Online Arbitrage Sourcing",
    "Internet Researching",
    "Amazon Catalog & Ops",
    "Virtual Assistance"
  ];
  const constraintsRef = useRef(null);

  // --- MOCK DATA: AMAZON RESEARCH & OPERATIONS ---
  const vaultProjects = [
    { id: 1, title: "KEEPA_CHART_AUDIT", type: "ANALYTICS", color: "border-cyan-400", img: "/ops-vault-1.png" },
    { id: 2, title: "SELLERAMP_ROI_CALC", type: "OA_SOURCING", color: "border-fuchsia-400", img: "/ops-vault-2.png" },
    { id: 3, title: "RETAIL_LEAD_SHEET", type: "RESEARCH", color: "border-yellow-400", img: "/ops-vault-3.png" },
{ id: 4, title: "FBA_REVENUE_CALCULATOR", type: "ANALYTICS", color: "border-emerald-400", img: "/ops-vault-4.png" },  ];

  // --- MARQUEE TOOLS: AMAZON RESEARCH, LISTING & OPS ---
  const marqueeTools = [
    { id: "m1", name: "Keepa", category: "PRODUCT_RESEARCH", color: "text-cyan-400", border: "border-cyan-400/50", logo: "/logo/keepa.png" },
    { id: "m2", name: "SellerAmp SAS", category: "OA_VETTING", color: "text-fuchsia-400", border: "border-fuchsia-400/50", logo: "/logo/selleramp.png" },
    { id: "m3", name: "Amazon Seller Central", category: "LISTING_OPS", color: "text-yellow-400", border: "border-yellow-400/50", logo: "/logo/seller-central.png" },
    { id: "m4", name: "Google Sheets", category: "LEAD_TRACKING", color: "text-emerald-400", border: "border-emerald-400/50", logo: "/logo/google-sheets.png" },
    { id: "m5", name: "Google Drive", category: "OPERATIONS", color: "text-yellow-400", border: "border-yellow-400/50", logo: "/logo/google-drive.png" },
    { id: "m6", name: "Google Calendar", category: "OPERATIONS", color: "text-cyan-400", border: "border-cyan-400/50", logo: "/logo/google-calendar.png" },
    { id: "m7", name: "Notion", category: "LISTING_SOPS", color: "text-yellow-400", border: "border-yellow-400/50", logo: "/logo/notion.png" },
    { id: "m8", name: "Slack", category: "OPERATIONS", color: "text-fuchsia-400", border: "border-fuchsia-400/50", logo: "/logo/slack.png" },
    { id: "m9", name: "HubSpot", category: "CRM", color: "text-fuchsia-400", border: "border-fuchsia-400/50", logo: "/logo/hubspot.png" },
    { id: "m10", name: "Shopify", category: "WEB_DEV", color: "text-emerald-400", border: "border-emerald-400/50", logo: "/logo/shopify.png" },
    { id: "m11", name: "WordPress", category: "WEB_DEV", color: "text-cyan-400", border: "border-cyan-400/50", logo: "/logo/wordpress.png" },
    { id: "m12", name: "Canva", category: "LISTING_IMAGES", color: "text-cyan-400", border: "border-cyan-400/50", logo: "/logo/canva.png" },
    { id: "m13", name: "CapCut", category: "MEDIA", color: "text-fuchsia-400", border: "border-fuchsia-400/50", logo: "/logo/capcut.png" },
  ];

  // --- MOCK DATA: TOOLS & TECH (PRESERVED FOR HIDDEN GRID) ---
  const toolCategories = ["ALL", "SOURCING", "ANALYTICS", "OPERATIONS", "WEB_DEV", "MARKETING"];
  const toolsData = [
    {
      id: "t1", name: "Shopify", desc: "E-commerce platform setup, catalog management, and storefront optimization.",
      category: "WEB_DEV", color: "text-emerald-400", border: "border-emerald-400/50", icon: "shopify", hex: "34d399",
      images: ["/shopify-1.png", "/shopify-2.png", "/shopify-3.png", "/shopify-4.png"]
    },
    {
      id: "t2", name: "Google Drive", desc: "Cloud file storage, sourcing archives, SOPs, and team collaboration.",
      category: "OPERATIONS", color: "text-yellow-400", border: "border-yellow-400/50", icon: "googledrive", hex: "facc15",
      images: ["/google-drive-1.png", "/google-drive-2.png", "/google-drive-3.png", "/google-drive-4.png"]
    },
    {
      id: "t3", name: "Google Calendar", desc: "Daily sourcing sprints, client check-ins, and operational scheduling.",
      category: "OPERATIONS", color: "text-cyan-400", border: "border-cyan-400/50", icon: "googlecalendar", hex: "22d3ee",
      images: ["/google-calendar-1.png", "/google-calendar-2.png", "/google-calendar-3.png", "/google-calendar-4.png"]
    },
    {
      id: "t4", name: "Google Sheets", desc: "OA lead sheets, profit calculators, BSR trackers, and data reporting.",
      category: "ANALYTICS", color: "text-emerald-400", border: "border-emerald-400/50", icon: "googlesheets", hex: "34d399",
      images: ["/google-sheets-1.png", "/google-sheets-2.png", "/google-sheets-3.png", "/google-sheets-4.png"]
    },
    {
      id: "t5", name: "Canva", desc: "Product visual assets, listing graphics, and presentation decks.",
      category: "MARKETING", color: "text-cyan-400", border: "border-cyan-400/50", icon: "canva", hex: "22d3ee",
      images: ["/canva-1.png", "/canva-2.png", "/canva-3.png", "/canva-4.png"]
    },
    {
      id: "t6", name: "CapCut", desc: "Fast-paced video editing for product showcases and workflow reels.",
      category: "MARKETING", color: "text-fuchsia-400", border: "border-fuchsia-400/50", icon: "capcut", hex: "e879f9",
      images: ["/capcut-1.png", "/capcut-2.png", "/capcut-3.png", "/capcut-4.png"]
    },
    {
      id: "t7", name: "Slack", desc: "Team messaging, lead alerts, channels, and client operations.",
      category: "OPERATIONS", color: "text-fuchsia-400", border: "border-fuchsia-400/50", icon: "slack", hex: "e879f9",
      images: ["/slack-1.png", "/slack-2.png", "/slack-3.png", "/slack-4.png"]
    },
    {
      id: "t8", name: "HubSpot", desc: "CRM pipelines, outreach tracking, and lead management workflows.",
      category: "SOURCING", color: "text-fuchsia-400", border: "border-fuchsia-400/50", icon: "hubspot", hex: "e879f9",
      images: ["/hubspot-1.png", "/hubspot-2.png", "/hubspot-3.png", "/hubspot-4.png"]
    },
    {
      id: "t9", name: "Notion", desc: "Amazon sourcing playbooks, compliance checklists, and knowledge bases.",
      category: "OPERATIONS", color: "text-yellow-400", border: "border-yellow-400/50", icon: "notion", hex: "facc15",
      images: ["/notion-1.png", "/notion-2.png", "/notion-3.png", "/notion-4.png"]
    },
    {
      id: "t10", name: "WordPress", desc: "CMS architecture, landing pages, theme deployment, and site management.",
      category: "WEB_DEV", color: "text-cyan-400", border: "border-cyan-400/50", icon: "wordpress", hex: "22d3ee",
      images: ["/wordpress-1.png", "/wordpress-2.png", "/wordpress-3.png", "/wordpress-4.png"]
    },
  ];

  // --- AUDIO ENGINE ---
  const playSound = (freq: number, type: OscillatorType, duration: number, vol: number = 0.05) => {
    try {
      const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio context errors when autoplay is blocked
    }
  };

  const tickSound = () => playSound(800, 'square', 0.05, 0.01);
  const clickSound = () => playSound(1200, 'sine', 0.15, 0.03);
  const bootSound = () => playSound(300, 'sawtooth', 0.3, 0.02);

  // --- BOOT SEQUENCE LOGIC ---
  useEffect(() => {
    const logs = [
      "INITIALIZING KERNEL...",
      "LOADING KEEPA & SELLERAMP MODULES [OK]",
      "MOUNTING AMAZON_OA_ENGINE.EXE...",
      "VERIFYING BSR / BUYBOX / IP / HAZMAT FILTERS...",
      "ACCESS GRANTED."
    ];
    let currentIndex = 0;
    const bootInterval = setInterval(() => {
      setBootLogs(prev => [...prev, logs[currentIndex]]);
      bootSound();
      currentIndex++;
      if (currentIndex >= logs.length) {
        clearInterval(bootInterval);
        setTimeout(() => setIsBooting(false), 800);
      }
    }, 400);
    return () => clearInterval(bootInterval);
  }, []);

  // --- TIME & SKILL LOGIC ---
  useEffect(() => {
    const interval = setInterval(() => {
      setSkillIndex((prev) => (prev + 1) % skills.length);
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(interval);
  }, [skills.length]);

  // --- EASTER EGG (SUDO) LOGIC ---
  useEffect(() => {
    let keyBuffer = "";
    const targetWord = "sudo";
    const handleKeyDown = (e: KeyboardEvent) => {
      keyBuffer += e.key.toLowerCase();
      if (keyBuffer.length > targetWord.length) keyBuffer = keyBuffer.slice(-targetWord.length);
      if (keyBuffer === targetWord) {
        setIsTerminalOpen(true);
        clickSound();
        keyBuffer = "";
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // --- SCROLL HANDLER ---
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const bottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 150;
    setIsAtBottom(bottom);
  };

  const themeFilters = ["", "sepia(1) hue-rotate(70deg) saturate(3) contrast(1.2)", "sepia(1) hue-rotate(350deg) saturate(4) contrast(1.1)"];

  if (isBooting) {
    return (
      <div className="min-h-screen bg-black text-[#00ff00] font-mono p-8 text-sm md:text-base flex flex-col justify-end">
        <div className="max-w-3xl space-y-2">
          {bootLogs.map((log, i) => <div key={i} className="animate-pulse">&gt; {log}</div>)}
          <div className="w-3 h-5 bg-[#00ff00] animate-ping mt-2"></div>
        </div>
      </div>
    );
  }

  return (
    <div ref={constraintsRef} className="relative h-screen w-full overflow-hidden bg-[#0a0a0a] text-neutral-200 selection:bg-fuchsia-500 selection:text-white font-sans transition-all duration-700" style={{ filter: themeFilters[themeMode] }}>
      <style dangerouslySetInnerHTML={{__html: `
        .glitch-hover { position: relative; display: inline-block; }
        .glitch-hover:hover::before, .glitch-hover:hover::after { content: attr(data-text); position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: inherit; }
        .glitch-hover:hover::before { left: 3px; text-shadow: -2px 0 red; clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%); animation: glitch-anim 0.2s linear infinite alternate-reverse; }
        .glitch-hover:hover::after { left: -3px; text-shadow: -2px 0 cyan; clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%); animation: glitch-anim-2 0.3s linear infinite alternate-reverse; }
        @keyframes glitch-anim { 0% { transform: translate(0) } 100% { transform: translate(-3px, 2px) } }
        @keyframes glitch-anim-2 { 0% { transform: translate(0) } 100% { transform: translate(3px, -2px) } }
        .retro-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
        .retro-scrollbar::-webkit-scrollbar-track { background: #0a0a0a; border: 1px solid #262626; }
        .retro-scrollbar::-webkit-scrollbar-thumb { background: #d946ef; }
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:linear-gradient(to_bottom,#000_20%,transparent_100%)] pointer-events-none opacity-50"></div>
      <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20"></div>

      {/* BIOS QUICK-NAV */}
      <div className="absolute top-6 left-6 z-[100] flex flex-col gap-2 font-mono text-xs uppercase tracking-widest font-bold">
        <div className="text-neutral-500 mb-1 border-b border-neutral-800 pb-1 w-24">SYS.NAV</div>
        <a href="#hero" onClick={clickSound} onMouseEnter={tickSound} className="text-neutral-400 hover:text-cyan-400 transition-colors">&gt; INDEX</a>
        <a href="#projects" onClick={clickSound} onMouseEnter={tickSound} className="text-neutral-400 hover:text-cyan-400 transition-colors">&gt; DEPLOYS</a>
        <a href="#tools" onClick={clickSound} onMouseEnter={tickSound} className="text-neutral-400 hover:text-cyan-400 transition-colors">&gt; TOOLS</a>
        <a href="#about" onClick={clickSound} onMouseEnter={tickSound} className="text-neutral-400 hover:text-cyan-400 transition-colors">&gt; BIO</a>
      </div>

      {/* THEME SWITCHER */}
      <div className="absolute top-6 right-6 z-[100] flex flex-col items-end gap-2">
        <button onClick={() => { clickSound(); setThemeMode((prev) => (prev + 1) % 3); }} onMouseEnter={tickSound} className="bg-neutral-900 border-2 border-cyan-400 text-cyan-400 font-mono text-xs font-bold px-3 py-1.5 shadow-[4px_4px_0px_0px_#22d3ee] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all uppercase hover:bg-cyan-400 hover:text-neutral-900">[ TOGGLE_THEME ]</button>
      </div>


      {/* --- VIDEO DEMO MODAL --- */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[150] flex items-center justify-center p-4 pointer-events-none">
            <motion.div drag dragConstraints={constraintsRef} dragMomentum={false} initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="w-full max-w-4xl bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-4 border-r-4 border-black p-1 shadow-2xl pointer-events-auto">
              <div className="bg-blue-800 px-2 py-1 flex justify-between items-center mb-1 cursor-move">
                <span className="text-white font-black font-mono text-sm tracking-wider select-none">MEDIA_PLAYER.EXE</span>
                <button
                  onClick={() => { clickSound(); setIsVideoModalOpen(false); setActiveVideoUrl(""); }}
                  className="bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black px-2 py-0.5 text-black font-bold font-mono text-xs active:border-t-black active:border-l-black active:border-b-white active:border-r-white hover:bg-neutral-300"
                >
                  X
                </button>
              </div>
              <div className="w-full aspect-video bg-black border-t-4 border-l-4 border-black border-b-2 border-r-2 border-white flex flex-col items-center justify-center relative overflow-hidden">
                {activeVideoUrl ? (
                  <iframe
                    src={activeVideoUrl}
                    title="Secure Video Stream"
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <span className="text-[#00ff00] font-mono animate-pulse text-lg z-10">AWAITING VIDEO STREAM...</span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- IMAGE VIEWER MODAL --- */}
      <AnimatePresence>
        {isImageModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[160] flex items-center justify-center p-4 pointer-events-none bg-black/80 backdrop-blur-sm">
            <motion.div drag dragConstraints={constraintsRef} dragMomentum={false} initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="w-full max-w-5xl bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-4 border-r-4 border-black p-1 shadow-2xl pointer-events-auto">
              <div className="bg-blue-800 px-2 py-1 flex justify-between items-center mb-1 cursor-move">
                <span className="text-white font-black font-mono text-sm tracking-wider select-none">IMAGE_VIEWER.EXE</span>
                <button
                  onClick={() => { clickSound(); setIsImageModalOpen(false); setActiveImageUrl(""); }}
                  className="bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black px-2 py-0.5 text-black font-bold font-mono text-xs active:border-t-black active:border-l-black active:border-b-white active:border-r-white hover:bg-neutral-300"
                >
                  X
                </button>
              </div>
              <div className="w-full bg-black border-t-4 border-l-4 border-black border-b-2 border-r-2 border-white flex flex-col items-center justify-center relative overflow-hidden p-2">
                {activeImageUrl ? (
                  <img
                    src={activeImageUrl}
                    alt="Expanded view"
                    className="w-full h-auto max-h-[80vh] object-contain"
                  />
                ) : (
                  <span className="text-[#00ff00] font-mono animate-pulse text-lg z-10">LOADING ASSET...</span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- VAULT MODAL --- */}
      <AnimatePresence>
        {isVaultOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[150] flex items-center justify-center p-4 pointer-events-none">
            <motion.div drag dragConstraints={constraintsRef} dragMomentum={false} initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="w-full max-w-5xl bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-4 border-r-4 border-black p-1 shadow-2xl pointer-events-auto flex flex-col max-h-[85vh]">
              <div className="bg-blue-800 px-2 py-1 flex justify-between items-center mb-1 cursor-move">
                <span className="text-white font-black font-mono text-sm tracking-wider select-none">VAULT_EXPLORER.EXE - C:/USER/AMAZON_ARCHIVE</span>
                <button onClick={() => { clickSound(); setIsVaultOpen(false); }} className="bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black px-2 py-0.5 text-black font-bold font-mono text-xs active:border-t-black active:border-l-black active:border-b-white active:border-r-white hover:bg-neutral-300">X</button>
              </div>
              <div className="w-full bg-white border-t-4 border-l-4 border-black border-b-2 border-r-2 border-white p-4 overflow-y-auto retro-scrollbar flex-grow">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {vaultProjects.map((project) => (
                    <button
                      type="button"
                      key={`vault-item-${project.id}`}
                      onClick={() => { clickSound(); setActiveImageUrl(project.img); setIsImageModalOpen(true); }}
                      className="bg-[#0a0a0a] border-4 border-neutral-300 p-2 flex flex-col group hover:border-blue-600 transition-colors cursor-zoom-in text-left"
                      onMouseEnter={tickSound}
                    >
                      <div className={`w-full aspect-square bg-neutral-950 border-2 ${project.color} flex items-center justify-center relative overflow-hidden mb-2 p-2`}>
                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)] bg-[length:200%_200%] animate-[gradient_3s_linear_infinite] z-10 pointer-events-none"></div>
                        <img src={project.img} alt={project.title} className="max-w-full max-h-full object-contain opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-300" />
                      </div>
                      <span className="font-mono text-xs text-blue-800 font-bold uppercase truncate group-hover:underline">{project.title}.png</span>
                      <span className="font-mono text-[10px] text-neutral-500 uppercase">{project.type} | 1080x1080</span>
                    </button>
                  ))}
                  <div className="bg-neutral-100 border-4 border-dashed border-neutral-300 p-2 flex flex-col items-center justify-center opacity-50 min-h-[200px]">
                    <span className="font-mono text-xs text-neutral-400">AWAITING_UPLOAD...</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- ADMIN TERMINAL & CMS DASHBOARD --- */}
      <AnimatePresence>
        {isTerminalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[200] flex items-center justify-center p-4 pointer-events-none">
            <motion.div drag dragConstraints={constraintsRef} dragMomentum={false} initial={{ y: -50 }} animate={{ y: 0 }} exit={{ y: -50 }} className="w-full max-w-2xl bg-black border-2 border-[#00ff00] p-1 shadow-[0_0_30px_rgba(0,255,0,0.2)] pointer-events-auto">

              {/* Terminal Header */}
              <div className="bg-[#00ff00] px-2 py-1 flex justify-between items-center cursor-move">
                <span className="text-black font-black font-mono text-sm tracking-wider select-none">ROOT_TERMINAL</span>
                <button
                  onClick={() => {
                    clickSound();
                    setIsTerminalOpen(false);
                    setTimeout(() => { setIsAuthorized(false); setTerminalInput(""); }, 500);
                  }}
                  className="text-black font-bold font-mono text-xs hover:bg-black hover:text-[#00ff00] px-1"
                >
                  X
                </button>
              </div>

              {/* Terminal Body */}
              <div className="p-5 font-mono text-[#00ff00] space-y-4 text-sm md:text-base min-h-[250px]">
                {!isAuthorized ? (
                  <div className="space-y-4">
                    <p>&gt; WARNING: RESTRICTED SUBSYSTEM.</p>
                    <p>&gt; PLEASE AUTHENTICATE TO ACCESS AMAZON SOURCING CONFIG.</p>
                    <div className="flex items-center gap-2 mt-4">
                      <span>&gt; PASSWORD:</span>
                      <input
                        type="password"
                        value={terminalInput}
                        onChange={(e) => setTerminalInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            clickSound();
                            if (terminalInput === 'admin') {
                              setIsAuthorized(true);
                            } else {
                              setTerminalInput("");
                            }
                          }
                        }}
                        className="bg-transparent border-b border-[#00ff00]/50 text-[#00ff00] outline-none focus:border-[#00ff00] w-48 transition-colors"
                        autoFocus
                      />
                    </div>
                    {terminalInput === "" && <p className="text-neutral-500 text-xs mt-4">Hint: Type &apos;admin&apos; and press Enter</p>}
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                    <p>&gt; AUTHENTICATION SUCCESSFUL.</p>
                    <p>&gt; INITIALIZING AMZ_RESEARCH_CONSOLE.EXE...</p>

                    <div className="p-4 border border-[#00ff00]/30 bg-[#00ff00]/5 mt-4">
                      <div className="flex justify-between items-center mb-4 border-b border-[#00ff00]/30 pb-2">
                        <p className="font-bold text-white uppercase tracking-widest">AMAZON OPS // RESEARCH MANAGER</p>
                        <span className="text-xs bg-[#00ff00] text-black px-2 font-bold">ONLINE</span>
                      </div>

                      <p className="text-[#00ff00]/70 text-xs mb-6">
                        // Backend database connection required to persist uploads. Currently running in UI configuration mode.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button onMouseEnter={tickSound} onClick={clickSound} className="border border-[#00ff00] p-3 text-left hover:bg-[#00ff00] hover:text-black transition-colors group">
                          <span className="font-bold block mb-1">[+] UPLOAD IMAGE</span>
                          <span className="text-xs opacity-70 group-hover:opacity-100">Inject Keepa/SellerAmp proof to Vault</span>
                        </button>
                        <button onMouseEnter={tickSound} onClick={clickSound} className="border border-[#00ff00] p-3 text-left hover:bg-[#00ff00] hover:text-black transition-colors group">
                          <span className="font-bold block mb-1">[*] ADD VIDEO LINK</span>
                          <span className="text-xs opacity-70 group-hover:opacity-100">Embed Loom/YouTube audit</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- SCROLLING CONTENT --- */}
      <div className="h-full w-full overflow-y-auto overflow-x-hidden scroll-smooth relative z-10" onScroll={handleScroll}>

        {/* HERO SECTION */}
        <main id="hero" className="min-h-[90vh] flex flex-col items-center justify-center p-8 pt-24">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="max-w-4xl text-center w-full flex flex-col items-center">
            <div className="inline-flex items-center gap-3 px-4 py-2 border-2 border-fuchsia-500 bg-fuchsia-500/10 mb-8 font-mono text-xs uppercase tracking-widest text-fuchsia-400 shadow-[4px_4px_0px_0px_#d946ef]">
              <span className="w-2.5 h-2.5 bg-fuchsia-500 animate-ping"></span> SYS.STATUS: AMAZON_RESEARCH_ACTIVE
            </div>
            <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-[1.1] uppercase">
              Mastering <br className="hidden md:block" />
              <span className="relative inline-flex items-center w-full justify-center text-cyan-400 h-[1.2em]">
                <AnimatePresence mode="wait">
                  <motion.span key={skillIndex} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.2 }} className="absolute text-center whitespace-nowrap drop-shadow-[0_0_15px_rgba(34,211,238,0.5)] glitch-hover" data-text={skills[skillIndex]}>{skills[skillIndex]}</motion.span>
                </AnimatePresence>
              </span>
            </h1>
            <p className="text-xl text-neutral-400 mb-10 max-w-xl mx-auto font-medium">
              Finding profitable Amazon product leads, auditing Keepa &amp; SellerAmp data, and streamlining listing operations to scale your catalog.
            </p>
            <a href="#projects" className="inline-flex items-center justify-center px-8 py-4 bg-cyan-400 text-neutral-950 font-bold uppercase tracking-wider transition-all border-2 border-cyan-400 shadow-[6px_6px_0px_0px_#d946ef] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[2px_2px_0px_0px_#d946ef] glitch-hover" data-text="EXPLORE RESEARCH" onMouseEnter={tickSound} onClick={clickSound}>Explore Research</a>
            <div className="mt-16 flex flex-wrap justify-center gap-4 text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest">
              {['Amazon_Product_Research', 'Online_Arbitrage', 'Keepa_&_SellerAmp'].map(tag => (
                <div key={tag} className="px-3 py-1 border border-neutral-700 bg-neutral-900/80 hover:text-cyan-400 hover:border-cyan-400 transition-colors cursor-default" onMouseEnter={tickSound}>
                  &gt; {tag}
                </div>
              ))}
            </div>
          </motion.div>
        </main>

        {/* PROJECTS SECTION - TABBED LAYOUT */}
        <section id="projects" className="py-32 px-8 bg-neutral-950/80 min-h-screen">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-sm font-mono text-cyan-400 tracking-widest uppercase mb-8 flex items-center gap-4">
              <span className="h-px bg-cyan-400 w-16"></span> FILE://DEPLOYS
            </h2>

            {/* THE TAB NAVIGATION */}
            <div className="flex flex-wrap border-b-2 border-neutral-800 mb-12 font-mono text-sm">
              <button
                onClick={() => { setActiveTab("OPS_SYSTEMS"); clickSound(); }}
                onMouseEnter={tickSound}
                className={`px-6 py-3 uppercase tracking-widest transition-all ${activeTab === "OPS_SYSTEMS" ? "text-yellow-400 border-b-2 border-yellow-400 -mb-[2px] bg-yellow-400/10" : "text-neutral-500 hover:text-neutral-300"}`}
              >
                [OPS_SYSTEMS]
              </button>

              {showOtherProjects && (
                <button
                  onClick={() => { setActiveTab("OTHER_PROJECTS"); clickSound(); }}
                  onMouseEnter={tickSound}
                  className={`px-6 py-3 uppercase tracking-widest transition-all ${activeTab === "OTHER_PROJECTS" ? "text-cyan-400 border-b-2 border-cyan-400 -mb-[2px] bg-cyan-400/10" : "text-neutral-500 hover:text-neutral-300"}`}
                >
                  [OTHER_PROJECTS]
                </button>
              )}
            </div>

            {/* THE CONTENT AREA */}
            <div className="min-h-0">
              <AnimatePresence mode="wait">

                {/* TAB 1: OPERATIONS & SYSTEMS (DEFAULT) */}
                {activeTab === "OPS_SYSTEMS" && (
                  <motion.div
                    key="ops_systems_tab"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-neutral-900 border-2 border-neutral-700 p-8 shadow-[8px_8px_0px_0px_#eab308]"
                  >
                    <div className="flex flex-col md:flex-row gap-10">
                      <div className="w-full md:w-1/3 space-y-6">
                        <div className="inline-block px-3 py-1 bg-yellow-400/20 text-yellow-400 text-xs font-black font-mono uppercase tracking-widest border border-yellow-400/50">+ SYSTEM_ARCHIVE</div>
                        <h3 className="text-3xl font-black text-white uppercase glitch-hover" data-text="Lead & SOP Vault">Lead & SOP Vault</h3>
                        <p className="text-neutral-400 text-sm">Clean lead trackers, sourcing SOPs, and listing workflows built for repeatable Amazon operations.</p>
                        <button onClick={() => { clickSound(); setIsVaultOpen(true); }} onMouseEnter={tickSound} className="mt-4 px-4 py-2 bg-yellow-400 text-black font-bold font-mono text-xs uppercase tracking-widest hover:bg-white transition-colors">
                          Open Vault Directory
                        </button>
                      </div>
                      <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {vaultProjects.slice(0, 4).map((project) => (
                          <button
                            type="button"
                            key={`ops-preview-${project.id}`}
                            onClick={() => {
                              clickSound();
                              setActiveImageUrl(project.img);
                              setIsImageModalOpen(true);
                            }}
                            onMouseEnter={tickSound}
                            className={`w-full border-2 ${project.color} bg-black flex flex-col p-2.5 group cursor-zoom-in text-left transition-colors hover:bg-neutral-950`}
                          >
                            {/* DEDICATED IMAGE FRAME */}
                            <div className="w-full aspect-video bg-neutral-950 border border-neutral-800 flex items-center justify-center overflow-hidden mb-2.5">
                              <img
                                src={project.img}
                                alt={project.title}
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                                className="w-full h-full object-contain opacity-85 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-300"
                              />
                            </div>

                            {/* CLEAN TEXT FOOTER */}
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider">
                                {project.type}
                              </span>
                              <span className="text-xs font-bold text-white font-mono truncate">
                                {project.title}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: OTHER PROJECTS (VA, RESEARCH & DEV) */}
                {showOtherProjects && activeTab === "OTHER_PROJECTS" && (
                  <motion.div
                    key="other_projects_tab"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-neutral-900 border-2 border-neutral-700 p-8 shadow-[8px_8px_0px_0px_#22d3ee]"
                  >
                    <div className="flex flex-col md:flex-row gap-10">
                      <div className="w-full md:w-1/3 space-y-6">
                        <div className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs font-black font-mono uppercase tracking-widest border border-cyan-500/50">+ SELECTED_BUILDS</div>
                        <h3 className="text-3xl font-black text-white uppercase glitch-hover" data-text="VA & Dev Projects">VA & Dev Projects</h3>
                        <p className="text-neutral-400 text-sm">
                          A mix of freelance data research, community web/mobile development, executive scheduling, and custom frontend builds.
                        </p>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {["Lead Research", "Flutter & Firebase", "Google Calendar", "React / Vercel"].map(tech => (
                            <span key={tech} className="text-xs font-mono font-bold px-2 py-1 bg-neutral-800 text-cyan-400 border border-neutral-700 cursor-default" onMouseEnter={tickSound}>{tech}</span>
                          ))}
                        </div>
                      </div>

                      <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {otherProjects.map((project) => (
                          <button
                            type="button"
                            key={`other-preview-${project.id}`}
                            onClick={() => {
                              clickSound();
                              setActiveImageUrl(project.img);
                              setIsImageModalOpen(true);
                            }}
                            onMouseEnter={tickSound}
                            className={`w-full border-2 ${project.color} bg-black flex flex-col p-2.5 group cursor-zoom-in text-left transition-colors hover:bg-neutral-950`}
                          >
                            {/* DEDICATED IMAGE FRAME */}
                            <div className="w-full aspect-video bg-neutral-950 border border-neutral-800 flex items-center justify-center overflow-hidden mb-2.5">
                              <img
                                src={project.img}
                                alt={project.title}
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                                className="w-full h-full object-contain opacity-85 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-300"
                              />
                            </div>

                            {/* CLEAN TEXT FOOTER */}
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider">
                                {project.type}
                              </span>
                              <span className="text-xs font-bold text-white font-mono truncate">
                                {project.title}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* HIDDEN TOOLS & TECHNOLOGIES GRID (PRESERVED) */}
        {false && (
          <section className="py-24 px-8 bg-[#0a0a0a]">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12 font-mono text-xs">
                {toolCategories.map(cat => (
                  <button
                    key={`hidden-cat-${cat}`}
                    onClick={() => { setActiveToolFilter(cat); clickSound(); }}
                    className="px-4 py-2 border-2 uppercase tracking-widest border-neutral-800 text-neutral-500"
                  >
                    [{cat}]
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {toolsData
                  .filter(tool => activeToolFilter === "ALL" || tool.category === activeToolFilter)
                  .map((tool) => (
                    <div key={`hidden-tool-${tool.id}`} className="bg-neutral-950 border-2 border-neutral-800 p-5 flex flex-col">
                      <h4 className="font-bold text-white uppercase text-lg mb-1">{tool.name}</h4>
                      <p className="text-xs text-neutral-400">{tool.desc}</p>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}

        {/* TOOLS MARQUEE SECTION */}
        <section id="tools" className="py-20 bg-[#0a0a0a] border-y border-neutral-900 overflow-hidden">
          <div className="max-w-6xl mx-auto px-8 mb-10 text-center flex flex-col items-center">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3 inline-flex items-center gap-3">
              <span className="w-8 h-px bg-cyan-400"></span> SYS.AMAZON_STACK <span className="w-8 h-px bg-cyan-400"></span>
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase glitch-hover" data-text="Tools & Technologies">Tools & Technologies</h2>
          </div>

          <div className="relative flex overflow-hidden py-2">
            <motion.div
              className="flex gap-4 shrink-0 w-max pr-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 45 }}
              onMouseEnter={tickSound}
            >
              {[...marqueeTools, ...marqueeTools].map((tool, idx) => (
                <div
                  key={`${tool.id}-${idx}`}
                  className={`flex items-center gap-3 px-5 py-3 bg-neutral-950 border-2 ${tool.border} shrink-0 font-mono text-sm uppercase tracking-wider hover:bg-neutral-900 transition-colors`}
                >
                  <div className={`w-6 h-6 flex items-center justify-center relative overflow-hidden ${tool.color}`}>
                    <span className="font-black text-xs select-none">{tool.name.charAt(0)}</span>
                    <img
                      src={tool.logo}
                      alt={tool.name}
                      className="w-full h-full object-contain absolute inset-0 bg-neutral-950"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                  <span className="text-white font-bold">{tool.name}</span>
                  <span className={`text-[10px] ${tool.color}`}>[{tool.category}]</span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-32 px-8 bg-[#0a0a0a]/50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-sm font-mono text-fuchsia-400 tracking-widest uppercase mb-12 flex items-center gap-4">
              <span className="h-px bg-fuchsia-400 w-16"></span> USER_BIO.TXT
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="col-span-1 md:row-span-2 relative bg-neutral-900 border-2 border-neutral-700 min-h-[300px] shadow-[8px_8px_0px_0px_#22d3ee] p-4 flex flex-col group hover:-translate-y-2 hover:-translate-x-2 transition-transform duration-200">
                <div className="w-full h-full border-2 border-neutral-800 bg-neutral-950 flex items-center justify-center relative overflow-hidden flex-grow">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-10 pointer-events-none"></div>
                  <img src="/avatar.jpg" alt="Amazon Product Researcher Avatar" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="pt-4 font-mono text-xs text-neutral-500 uppercase flex justify-between">
                  <span>ROLE: AMZ_SPECIALIST</span>
                  <span>ID: 001</span>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="col-span-1 md:col-span-2 bg-neutral-900 border-2 border-neutral-700 p-8 shadow-[8px_8px_0px_0px_#d946ef]">
                <h3 className="text-2xl font-black mb-6 text-white uppercase tracking-tight glitch-hover" data-text="Source Smart. Vet Strict. Scale.">Source Smart. Vet Strict. Scale.</h3>
                <p className="text-neutral-400 text-lg leading-relaxed mb-4">
                  I specialize in <span className="text-cyan-400 font-bold">Amazon Product Research</span> and <span className="text-fuchsia-400 font-bold">Online Arbitrage</span> sourcing—using <span className="text-yellow-400 font-bold">Keepa & SellerAmp</span> to vet sales rank, Buy Box stability, profit margins, and compliance risks alongside organized VA and listing workflows.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="col-span-1 md:col-span-2 bg-neutral-900 border-2 border-neutral-700 p-8 shadow-[8px_8px_0px_0px_#eab308]">
                <h4 className="font-mono text-xs text-yellow-400 uppercase tracking-widest mb-6">SYSTEM_DIAGNOSTICS // AMAZON_STACK</h4>
                <div className="font-mono text-sm space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-800 pb-2 hover:text-white transition-colors" onMouseEnter={tickSound}><span className="text-neutral-500">RESEARCH [Product & OA]</span><span className="text-white font-bold">Keepa, SellerAmp SAS, Google Sheets</span></div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-800 pb-2 hover:text-white transition-colors" onMouseEnter={tickSound}><span className="text-neutral-500">VETTING [Risk & Profit]</span><span className="text-white font-bold">BSR Velocity, Buy Box, IP & Hazmat</span></div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-800 pb-2 hover:text-white transition-colors" onMouseEnter={tickSound}><span className="text-neutral-500">OPERATIONS [VA & Listings]</span><span className="text-white font-bold">Seller Central, Notion, Slack, Google Drive</span></div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between hover:text-white transition-colors" onMouseEnter={tickSound}><span className="text-neutral-500">COMMERCE & MEDIA</span><span className="text-white font-bold">Shopify, WordPress, Canva, CapCut</span></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section id="contact" className="py-32 px-8">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="max-w-4xl mx-auto">
            <div className="bg-cyan-400 p-12 md:p-20 text-center border-4 border-neutral-950 shadow-[12px_12px_0px_0px_#d946ef] relative overflow-hidden">
              <h2 className="text-4xl md:text-6xl font-black mb-6 text-neutral-950 tracking-tighter uppercase glitch-hover" data-text="SCALE YOUR AMAZON CATALOG">Scale Your Amazon Catalog</h2>
              <p className="text-neutral-900 font-medium text-lg mb-10 max-w-xl mx-auto">Looking for vetted Online Arbitrage leads, Keepa/SellerAmp audits, or a reliable listing & operations VA? Let's build a steady pipeline.</p>
<a href="mailto:your.email@example.com" className="inline-flex items-center justify-center px-10 py-5 bg-neutral-950 text-cyan-400 font-black font-mono text-lg uppercase tracking-widest border-2 border-neutral-950 hover:text-fuchsia-400 transition-colors" onMouseEnter={tickSound} onClick={clickSound}>&gt; INITIALIZE_CONTACT</a>            </div>
          </motion.div>
        </section>

        {/* COMPACT FOOTER */}
        <footer className="relative z-10 py-8 px-8 border-t-2 border-neutral-800 bg-neutral-950 text-center">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-500 text-xs font-mono uppercase">© {new Date().getFullYear()} • NEXT.JS </p>
            <div className="flex gap-8 text-xs font-mono font-bold text-neutral-400">
              <a href="#" className="hover:text-cyan-400 transition-colors" onMouseEnter={tickSound}>GITHUB.EXE</a>
              <a href="#" className="hover:text-fuchsia-400 transition-colors" onMouseEnter={tickSound}>LINKEDIN.EXE</a>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}