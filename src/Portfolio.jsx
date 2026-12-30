import { useState, useEffect, useRef, useCallback, createContext, useContext } from "react";
import {
  Mail, Phone, Download, X, Send, Code2, Layers, Globe, Zap,
  ArrowRight, Award, MapPin, GraduationCap, Sun, Moon, FileText,
  Shield, GitBranch, Database, Settings, CheckCircle, ExternalLink,
} from "lucide-react";

/* ══════════════════════════════════════════════════════
   THEME DEFINITIONS
══════════════════════════════════════════════════════ */
const DARK = {
  id: "dark",
  bg: "#060d0a",
  bgAlt: "rgba(0,22,14,0.7)",
  surface: "rgba(0,22,14,0.72)",
  surfaceHov: "rgba(0,50,30,0.55)",
  border: "rgba(0,200,120,0.14)",
  borderHov: "rgba(0,255,160,0.45)",
  text: "#FFFFFF",
  textSub: "rgba(255,255,255,0.65)",
  textMute: "rgba(255,255,255,0.35)",
  accent1: "#00ffcc",
  accent2: "#00ff88",
  accentGrad: "linear-gradient(90deg,#00ffcc,#00ff88)",
  accentGrad2: "linear-gradient(90deg,#00c896,#00ffcc)",
  accentDim: "rgba(0,255,180,0.08)",
  accentRing: "rgba(0,255,180,0.22)",
  cardShadow: "0 16px 48px rgba(0,255,180,0.09)",
  btnShadow: "0 10px 36px rgba(0,255,180,0.32)",
  overlay: "rgba(0,0,0,0.75)",
  meshDim: "rgba(6,13,10,0.82)",
  scrollbar: "#00ffcc",
  badgeBg: "rgba(0,40,25,0.55)",
  badgeBorder: "rgba(0,255,180,0.22)",
  tagBg: "rgba(0,40,25,0.5)",
  tagText: "rgba(0,220,160,0.85)",
  tagBorder: "rgba(0,200,130,0.22)",
  cursor: "#00ffcc",
  cursorGlow: "rgba(0,255,204,0.35)",
  navBg: "rgba(4,14,10,0.85)",
  navBorder: "rgba(0,255,180,0.12)",
  logoColor: "#00ffcc",
  codeBg: "rgba(1,12,8,0.97)",
  transition: "all 0.45s cubic-bezier(0.16,1,0.3,1)",
};

const LIGHT = {
  id: "light",
  bg: "#f0f4f8",
  bgAlt: "rgba(255,255,255,0.55)",
  surface: "rgba(255,255,255,0.68)",
  surfaceHov: "rgba(255,255,255,0.88)",
  border: "rgba(0,0,0,0.08)",
  borderHov: "rgba(99,102,241,0.4)",
  text: "#0f172a",
  textSub: "rgba(15,23,42,0.65)",
  textMute: "rgba(15,23,42,0.38)",
  accent1: "#6366f1",
  accent2: "#0ea5e9",
  accentGrad: "linear-gradient(90deg,#6366f1,#0ea5e9)",
  accentGrad2: "linear-gradient(90deg,#4f46e5,#6366f1)",
  accentDim: "rgba(99,102,241,0.07)",
  accentRing: "rgba(99,102,241,0.22)",
  cardShadow: "0 16px 48px rgba(99,102,241,0.08)",
  btnShadow: "0 10px 36px rgba(99,102,241,0.28)",
  overlay: "rgba(15,23,42,0.55)",
  meshDim: "rgba(240,244,248,0.78)",
  scrollbar: "#6366f1",
  badgeBg: "rgba(99,102,241,0.08)",
  badgeBorder: "rgba(99,102,241,0.25)",
  tagBg: "rgba(99,102,241,0.07)",
  tagText: "#4f46e5",
  tagBorder: "rgba(99,102,241,0.2)",
  cursor: "#6366f1",
  cursorGlow: "rgba(99,102,241,0.32)",
  navBg: "rgba(248,250,252,0.88)",
  navBorder: "rgba(99,102,241,0.12)",
  logoColor: "#6366f1",
  codeBg: "rgba(248,250,255,0.98)",
  transition: "all 0.45s cubic-bezier(0.16,1,0.3,1)",
};

/* ══════════════════════════════════════════════════════
   THEME CONTEXT
══════════════════════════════════════════════════════ */
const ThemeCtx = createContext({ theme: DARK, toggle: () => {} });
const useTheme = () => useContext(ThemeCtx);

/* ══════════════════════════════════════════════════════
   GLOBAL STYLES
══════════════════════════════════════════════════════ */
function GlobalStyles({ theme: T }) {
  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap" rel="stylesheet"/>
      {/* Leaflet CSS */}
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; font-size: 16px; }
        body {
          overflow-x: hidden;
          background: ${T.bg};
          color: ${T.text};
          transition: background 0.45s ease, color 0.45s ease;
          cursor: none;
        }
        ::selection { background: ${T.accentDim}; color: ${T.accent1}; }
        a { cursor: none; text-decoration: none; }
        button { cursor: none; border: none; background: none; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${T.scrollbar}; border-radius: 2px; opacity: 0.4; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseDot {
          0%,100% { box-shadow: 0 0 0 0 ${T.cursorGlow}; }
          60%      { box-shadow: 0 0 0 10px transparent; }
        }
        @keyframes floatA {
          0%   { transform: translateY(0px) rotate(0deg); }
          25%  { transform: translateY(-22px) rotate(8deg); }
          50%  { transform: translateY(-8px) rotate(-4deg); }
          75%  { transform: translateY(-18px) rotate(6deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes floatB {
          0%   { transform: translateY(0px) rotate(0deg); }
          33%  { transform: translateY(16px) rotate(-10deg); }
          66%  { transform: translateY(-12px) rotate(5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes floatC {
          0%   { transform: translateY(0px) rotate(0deg) scale(1); }
          50%  { transform: translateY(-28px) rotate(12deg) scale(1.05); }
          100% { transform: translateY(0px) rotate(0deg) scale(1); }
        }
        @keyframes blink {
          0%,100% { opacity:1; } 50% { opacity:0; }
        }
        @keyframes modalIn {
          from { opacity:0; transform: scale(0.94) translateY(24px); }
          to   { opacity:1; transform: scale(1) translateY(0); }
        }
        @keyframes overlayIn {
          from { opacity:0; } to { opacity:1; }
        }
        @keyframes routeDash {
          to { stroke-dashoffset: 0; }
        }

        /* ── Leaflet map theme overrides ── */
        .leaflet-container {
          background: ${T.id === "dark" ? "#0a1a12" : "#e8f0e8"} !important;
          border-radius: 0 0 12px 12px;
          font-family: 'Sora', sans-serif !important;
        }
        .leaflet-tile-pane { filter: ${T.id === "dark" ? "brightness(0.75) saturate(0.8) hue-rotate(120deg)" : "saturate(0.85) brightness(0.97)"}; }
        /* Hide Leaflet attribution / logo completely */
        .leaflet-control-attribution { display: none !important; }
        .leaflet-control-zoom {
          border: 1px solid ${T.border} !important;
          background: ${T.surface} !important;
          backdrop-filter: blur(12px) !important;
          border-radius: 8px !important;
          overflow: hidden !important;
        }
        .leaflet-control-zoom a {
          background: transparent !important;
          color: ${T.accent1} !important;
          border-color: ${T.border} !important;
          font-family: 'Sora', sans-serif !important;
          font-size: 16px !important;
          line-height: 28px !important;
          width: 28px !important;
          height: 28px !important;
        }
        .leaflet-control-zoom a:hover { background: ${T.accentDim} !important; }
        .leaflet-popup-content-wrapper {
          background: ${T.surface} !important;
          border: 1px solid ${T.borderHov} !important;
          backdrop-filter: blur(16px) !important;
          border-radius: 10px !important;
          color: ${T.text} !important;
          box-shadow: ${T.cardShadow} !important;
          font-family: 'Sora', sans-serif !important;
        }
        .leaflet-popup-tip { background: ${T.surface} !important; }
        .leaflet-popup-close-button { color: ${T.textMute} !important; }
        .leaflet-popup-content { margin: 12px 16px !important; }
        .route-polyline { animation: none; }

        /* ── Button system ── */
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 46px;
          padding: 0 26px;
          border-radius: 12px;
          font-family: 'Sora', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.3px;
          text-decoration: none;
          cursor: none;
          white-space: nowrap;
          border: none;
          transition: all 0.28s cubic-bezier(0.16,1,0.3,1);
          position: relative;
          overflow: hidden;
        }
        .btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: white;
          opacity: 0;
          transition: opacity 0.2s;
          border-radius: inherit;
        }
        .btn:hover::after { opacity: 0.06; }
        .btn:hover { transform: translateY(-2px); }
        .btn-filled {
          background: ${T.accentGrad2};
          color: ${T.id === "dark" ? "#040d0a" : "#fff"};
          box-shadow: 0 4px 20px ${T.cursorGlow};
        }
        .btn-filled:hover { box-shadow: ${T.btnShadow}; }
        .btn-outline {
          background: transparent;
          color: ${T.accent1};
          border: 1.5px solid ${T.accentRing} !important;
        }
        .btn-outline:hover {
          background: ${T.accentDim};
          border-color: ${T.accent1} !important;
        }
        .btn-ghost {
          background: transparent;
          color: ${T.textSub};
          border: 1.5px solid ${T.border} !important;
        }
        .btn-ghost:hover {
          border-color: ${T.accentRing} !important;
          color: ${T.text};
          background: ${T.accentDim};
        }

        /* ── Card base ── */
        .card {
          border-radius: 16px;
          border: 1px solid ${T.border};
          background: ${T.surface};
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          transition: ${T.transition};
        }
        .card:hover {
          border-color: ${T.borderHov};
          box-shadow: ${T.cardShadow};
          transform: translateY(-3px);
        }

        /* ── Tag ── */
        .tag {
          font-family: 'Sora',sans-serif;
          font-size: 9px;
          font-weight: 600;
          color: ${T.tagText};
          border: 1px solid ${T.tagBorder};
          border-radius: 5px;
          padding: 3px 10px;
          letter-spacing: 0.6px;
          background: ${T.tagBg};
          transition: all 0.2s;
        }

        /* ── Project cards ── */
        .project-card {
          border-radius: 16px;
          border: 1px solid ${T.border};
          background: ${T.surface};
          backdrop-filter: blur(20px);
          overflow: hidden;
          transition: ${T.transition};
        }
        .project-card:hover {
          border-color: ${T.borderHov};
          box-shadow: ${T.cardShadow};
          transform: translateY(-4px);
        }
        .feature-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 10px;
          border-radius: 20px;
          font-family: 'Sora',sans-serif;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.4px;
          background: ${T.accentDim};
          border: 1px solid ${T.accentRing};
          color: ${T.accent1};
        }
      `}</style>
    </>
  );
}

/* ══════════════════════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════════════════════ */
function CustomCursor() {
  const { theme: T } = useTheme();
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const hovered = useRef(false);
  const raf = useRef(null);
  const isMobile = window.innerWidth < 768;

  useEffect(() => {
    if (isMobile) return;
    const onMove = (e) => { pos.current = { x: e.clientX, y: e.clientY }; };
    const onEnter = () => { hovered.current = true; };
    const onLeave = () => { hovered.current = false; };
    window.addEventListener("mousemove", onMove);
    const interactables = document.querySelectorAll("a,button,.card,.btn,input,textarea");
    interactables.forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });
    const lerp = (a, b, t) => a + (b - a) * t;
    const animate = () => {
      if (dot.current && ring.current) {
        const { x, y } = pos.current;
        dot.current.style.left = x + "px";
        dot.current.style.top  = y + "px";
        ringPos.current.x = lerp(ringPos.current.x, x, 0.1);
        ringPos.current.y = lerp(ringPos.current.y, y, 0.1);
        ring.current.style.left = ringPos.current.x + "px";
        ring.current.style.top  = ringPos.current.y + "px";
        const s = hovered.current ? 2.4 : 1;
        ring.current.style.transform = `translate(-50%,-50%) scale(${s})`;
        ring.current.style.opacity = hovered.current ? "0.5" : "0.28";
      }
      raf.current = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  if (isMobile) return null;
  return (
    <>
      <div ref={dot} style={{ position:"fixed",zIndex:9999,pointerEvents:"none",width:8,height:8,borderRadius:"50%",background:T.accent1,transform:"translate(-50%,-50%)",transition:"background 0.45s ease",boxShadow:`0 0 12px ${T.cursor},0 0 24px ${T.cursorGlow}` }}/>
      <div ref={ring} style={{ position:"fixed",zIndex:9998,pointerEvents:"none",width:36,height:36,borderRadius:"50%",border:`1.5px solid ${T.accent1}`,transform:"translate(-50%,-50%)",transition:"border-color 0.45s ease,transform 0.18s ease,opacity 0.2s ease",boxShadow:`0 0 16px ${T.cursorGlow}` }}/>
    </>
  );
}

/* ══════════════════════════════════════════════════════
   THEME TOGGLE
══════════════════════════════════════════════════════ */
function ThemeToggle() {
  const { theme: T, toggle } = useTheme();
  const isDark = T.id === "dark";
  const [hov, setHov] = useState(false);
  return (
    <button onClick={toggle} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} title={isDark?"Switch to Light":"Switch to Dark"} style={{ display:"flex",alignItems:"center",gap:8,padding:"8px 14px",borderRadius:50,border:`1.5px solid ${hov?T.accent1:T.border}`,background:hov?T.accentDim:T.surface,backdropFilter:"blur(16px)",color:T.text,transition:"all 0.28s cubic-bezier(0.16,1,0.3,1)",transform:hov?"scale(1.05)":"scale(1)",boxShadow:hov?`0 4px 20px ${T.cursorGlow}`:"none",cursor:"none" }}>
      <div style={{ position:"relative",width:44,height:24,borderRadius:50,background:isDark?"rgba(0,255,180,0.15)":"rgba(99,102,241,0.15)",border:`1px solid ${T.accentRing}`,transition:"all 0.35s ease" }}>
        <div style={{ position:"absolute",top:3,left:isDark?23:3,width:16,height:16,borderRadius:"50%",background:T.accentGrad2,transition:"left 0.35s cubic-bezier(0.16,1,0.3,1)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 0 8px ${T.cursorGlow}` }}>
          {isDark ? <Moon size={9} color="#040d0a" strokeWidth={2.5}/> : <Sun size={9} color="#fff" strokeWidth={2.5}/>}
        </div>
      </div>
      <span style={{ fontFamily:"'Sora',sans-serif",fontSize:11,fontWeight:600,letterSpacing:1,color:T.textSub,transition:"color 0.35s" }}>{isDark?"DARK":"LIGHT"}</span>
    </button>
  );
}

/* ══════════════════════════════════════════════════════
   TOP NAV — Preview buttons removed
   Only Download Resume + Theme Toggle remain
══════════════════════════════════════════════════════ */
const RESUME_URL = "/Updated-Abbey-Resume.pdf";
const RESUME_FILENAME = "Kohil_Abbey_Kumar_Resume.pdf";

function isAppleTouchDevice() {
  const ua = navigator.userAgent || "";
  return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

async function downloadResumeBlob() {
  try {
    const response = await fetch(RESUME_URL);
    if (!response.ok) throw new Error("Resume download failed");
    const buffer = await response.arrayBuffer();
    const blob = new Blob([buffer], { type: "application/pdf" });
    const blobUrl = URL.createObjectURL(blob);

    if (isAppleTouchDevice()) {
      const opened = window.open(blobUrl, "_blank", "noopener,noreferrer");
      if (!opened) window.location.href = blobUrl;
    } else {
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = RESUME_FILENAME;
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
    }

    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
  } catch {
    window.open(RESUME_URL, "_blank", "noopener,noreferrer");
  }
}

function TopNav() {
  const { theme: T } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div style={{ position:"fixed",top:16,right:20,zIndex:500,display:"flex",alignItems:"center",gap:10,padding:"8px 12px",borderRadius:50,background:scrolled?T.navBg:"transparent",border:`1px solid ${scrolled?T.navBorder:"transparent"}`,backdropFilter:scrolled?"blur(20px)":"none",transition:"all 0.4s cubic-bezier(0.16,1,0.3,1)",boxShadow:scrolled?"0 4px 32px rgba(0,0,0,0.12)":"none" }}>
      <ThemeToggle/>
      {/* Download only — Preview removed */}
      <NavBtn icon={<Download size={14} strokeWidth={2}/>} label="Resume" onClick={downloadResumeBlob}/>
    </div>
  );
}

function NavBtn({ icon, label, onClick }) {
  const { theme: T } = useTheme();
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{ display:"flex",alignItems:"center",gap:6,padding:"7px 14px",borderRadius:50,border:`1px solid ${hov?T.accent1:T.border}`,background:hov?T.accentDim:T.surface,color:hov?T.accent1:T.textSub,fontFamily:"'Sora',sans-serif",fontSize:11,fontWeight:600,letterSpacing:0.5,transition:"all 0.25s ease",backdropFilter:"blur(16px)",cursor:"none",transform:hov?"scale(1.04)":"scale(1)",boxShadow:hov?`0 4px 16px ${T.cursorGlow}`:"none" }}>
      {icon}{label}
    </button>
  );
}

/* ══════════════════════════════════════════════════════
   MESH BACKGROUND
══════════════════════════════════════════════════════ */
function MeshBG() {
  const { theme: T } = useTheme();
  const cvs = useRef(null);
  const isDark = T.id === "dark";
  useEffect(() => {
    const c = cvs.current; if (!c) return;
    const ctx = c.getContext("2d");
    let W, H, raf, t = 0;
    const nodes = isDark
      ? [
          { x:.12,y:.18,vx:.00013,vy:.00009,r:300,col:"0,180,120" },
          { x:.78,y:.12,vx:-.0001,vy:.00015,r:250,col:"0,140,220" },
          { x:.5,y:.58,vx:.00016,vy:-.0001,r:320,col:"0,200,150" },
          { x:.86,y:.78,vx:-.00013,vy:-.00009,r:230,col:"20,100,255" },
          { x:.18,y:.82,vx:.00009,vy:-.00013,r:270,col:"0,160,130" },
        ]
      : [
          { x:.15,y:.2,vx:.00012,vy:.00009,r:320,col:"99,102,241" },
          { x:.8,y:.15,vx:-.0001,vy:.00014,r:280,col:"14,165,233" },
          { x:.5,y:.6,vx:.00015,vy:-.0001,r:340,col:"139,92,246" },
          { x:.85,y:.75,vx:-.00012,vy:-.0001,r:260,col:"6,182,212" },
          { x:.2,y:.8,vx:.00009,vy:-.00012,r:300,col:"99,102,241" },
        ];
    const resize = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const bgCol = isDark ? "#060d0a" : "#f0f4f8";
    const draw = () => {
      ctx.clearRect(0,0,W,H);
      ctx.fillStyle = bgCol; ctx.fillRect(0,0,W,H);
      nodes.forEach(n => {
        n.x = Math.max(.05,Math.min(.95,n.x+n.vx));
        n.y = Math.max(.05,Math.min(.95,n.y+n.vy));
        if (n.x<=.05||n.x>=.95) n.vx*=-1;
        if (n.y<=.05||n.y>=.95) n.vy*=-1;
        const pulse = .9+.1*Math.sin(t*.35);
        const g = ctx.createRadialGradient(n.x*W,n.y*H,0,n.x*W,n.y*H,n.r*pulse);
        g.addColorStop(0,`rgba(${n.col},${isDark?0.07:0.09})`);
        g.addColorStop(.5,`rgba(${n.col},${isDark?0.025:0.04})`);
        g.addColorStop(1,`rgba(${n.col},0)`);
        ctx.globalCompositeOperation = isDark?"screen":"multiply";
        ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
      });
      t += .006;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [isDark]);
  return (
    <>
      <canvas ref={cvs} style={{ position:"fixed",inset:0,zIndex:0,width:"100%",height:"100%",transition:"opacity 0.45s ease" }}/>
      <div style={{ position:"fixed",inset:0,zIndex:1,background:T.meshDim,pointerEvents:"none",transition:"background 0.45s ease" }}/>
    </>
  );
}

/* ══════════════════════════════════════════════════════
   FLOATING REACT LOGOS
══════════════════════════════════════════════════════ */
function ReactLogoSVG({ size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <ellipse cx="50" cy="50" rx="46" ry="18" stroke={color} strokeWidth="4.5" fill="none"/>
      <ellipse cx="50" cy="50" rx="46" ry="18" stroke={color} strokeWidth="4.5" fill="none" transform="rotate(60 50 50)"/>
      <ellipse cx="50" cy="50" rx="46" ry="18" stroke={color} strokeWidth="4.5" fill="none" transform="rotate(120 50 50)"/>
      <circle cx="50" cy="50" r="7.5" fill={color}/>
    </svg>
  );
}

function FloatingReactLogos() {
  const { theme: T } = useTheme();
  const logos = [
    { size:90,top:"5%",left:"2%",opacity:.10,anim:"floatA",dur:"16s",delay:"0s" },
    { size:50,top:"18%",left:"7%",opacity:.07,anim:"floatB",dur:"20s",delay:"4s" },
    { size:120,top:"2%",left:"14%",opacity:.06,anim:"floatC",dur:"24s",delay:"2s" },
    { size:100,top:"4%",right:"3%",opacity:.10,anim:"floatB",dur:"18s",delay:"1s" },
    { size:60,top:"16%",right:"10%",opacity:.08,anim:"floatA",dur:"14s",delay:"6s" },
    { size:75,top:"40%",left:"1%",opacity:.09,anim:"floatC",dur:"22s",delay:"8s" },
    { size:80,top:"42%",right:"1%",opacity:.09,anim:"floatB",dur:"19s",delay:"5s" },
    { size:95,top:"72%",left:"3%",opacity:.10,anim:"floatA",dur:"21s",delay:"7s" },
    { size:110,top:"70%",right:"2%",opacity:.09,anim:"floatC",dur:"23s",delay:"2s" },
  ];
  return (
    <div style={{ position:"fixed",inset:0,zIndex:2,pointerEvents:"none",overflow:"hidden" }}>
      {logos.map((l,i) => (
        <div key={i} style={{ position:"absolute",top:l.top,left:l.left,right:l.right,width:l.size,height:l.size,opacity:l.opacity,animation:`${l.anim} ${l.dur} ${l.delay} ease-in-out infinite`,willChange:"transform",transition:"opacity 0.45s ease" }}>
          <ReactLogoSVG size={l.size} color={T.logoColor}/>
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════════════════ */
function useReveal(threshold=0.06) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * .94) { setVis(true); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect(); }
    }, { threshold, rootMargin:"0px 0px -30px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

function Reveal({ children, delay=0, y=20 }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} style={{ opacity:vis?1:0, transform:vis?"none":`translateY(${y}px)`, transition:`opacity 0.65s ease ${delay}ms,transform 0.65s cubic-bezier(0.16,1,0.3,1) ${delay}ms` }}>
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   CONTACT MODAL
══════════════════════════════════════════════════════ */
const WHATSAPP_NUMBER = "917904239691";

function ContactModal({ open, onClose }) {
  const { theme: T } = useTheme();
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) return;
    const text = `Hi, I'm ${name}.\nEmail: ${email}\n\n${message}`;
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(whatsappURL, "_blank", "noopener,noreferrer");
    setForm({ name:"", email:"", message:"" });
    onClose();
  };
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  const inputStyle = { width:"100%",padding:"12px 16px",borderRadius:10,border:`1.5px solid ${T.border}`,background:T.id==="dark"?"rgba(0,30,18,0.7)":"rgba(248,250,255,0.8)",color:T.text,fontFamily:"'DM Sans',sans-serif",fontSize:14,outline:"none",transition:"border-color 0.2s" };
  return (
    <div style={{ position:"fixed",inset:0,zIndex:1500,background:T.overlay,backdropFilter:"blur(12px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"20px",animation:"overlayIn 0.25s ease both" }} onClick={(e)=>e.target===e.currentTarget&&onClose()}>
      <div style={{ width:"100%",maxWidth:520,background:T.surface,border:`1px solid ${T.border}`,borderRadius:20,padding:"36px",position:"relative",animation:"modalIn 0.3s cubic-bezier(0.16,1,0.3,1) both",boxShadow:T.id==="dark"?"0 32px 80px rgba(0,255,180,0.1)":"0 32px 80px rgba(99,102,241,0.12)",backdropFilter:"blur(20px)" }}>
        <button type="button" onClick={onClose} style={{ position:"absolute",top:16,right:16,width:36,height:36,borderRadius:"50%",background:T.accentDim,border:`1px solid ${T.border}`,color:T.textSub,display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s",cursor:"none" }} onMouseEnter={e=>{e.currentTarget.style.color=T.accent1;e.currentTarget.style.borderColor=T.accent1;}} onMouseLeave={e=>{e.currentTarget.style.color=T.textSub;e.currentTarget.style.borderColor=T.border;}}>
          <X size={16} strokeWidth={2}/>
        </button>
        <div style={{ marginBottom:28 }}>
          <p style={{ fontFamily:"'Sora',sans-serif",fontSize:11,letterSpacing:3,color:T.accent1,textTransform:"uppercase",marginBottom:8 }}>Let's connect</p>
          <h3 style={{ fontFamily:"'Sora',sans-serif",fontSize:26,fontWeight:700,color:T.text,lineHeight:1.2 }}>Get in Touch</h3>
        </div>
        <form onSubmit={handleSubmit} style={{ display:"flex",flexDirection:"column",gap:16 }}>
          {[{ label:"Name",key:"name",type:"text",placeholder:"Your Name" },{ label:"Email",key:"email",type:"email",placeholder:"hello@example.com" }].map(f => (
            <div key={f.key}>
              <label htmlFor={`contact-${f.key}`} style={{ fontFamily:"'DM Sans',sans-serif",fontSize:12,fontWeight:500,color:T.textMute,letterSpacing:0.5,marginBottom:6,display:"block" }}>{f.label}</label>
              <input id={`contact-${f.key}`} name={f.key} type={f.type} required style={inputStyle} placeholder={f.placeholder} value={form[f.key]} onChange={e=>setForm({...form,[f.key]:e.target.value})} onFocus={e=>{ e.target.style.borderColor=T.accent1; }} onBlur={e=>{ e.target.style.borderColor=T.border; }}/>
            </div>
          ))}
          <div>
            <label htmlFor="contact-message" style={{ fontFamily:"'DM Sans',sans-serif",fontSize:12,fontWeight:500,color:T.textMute,letterSpacing:0.5,marginBottom:6,display:"block" }}>Message</label>
            <textarea id="contact-message" name="message" required rows={4} style={{...inputStyle,resize:"none"}} placeholder="Tell me about your project..." value={form.message} onChange={e=>setForm({...form,message:e.target.value})} onFocus={e=>{ e.target.style.borderColor=T.accent1; }} onBlur={e=>{ e.target.style.borderColor=T.border; }}/>
          </div>
          <button type="submit" className="btn btn-filled" style={{ marginTop:4,width:"100%" }}>
            <Send size={14} strokeWidth={2}/> Send to WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   SKILL BAR
══════════════════════════════════════════════════════ */
function SkillBar({ label, pct, vis, delay=0 }) {
  const { theme: T } = useTheme();
  const [w, setW] = useState(0);
  useEffect(() => {
    if (!vis) return;
    const t = setTimeout(() => setW(pct), delay + 100);
    return () => clearTimeout(t);
  }, [vis, pct, delay]);
  return (
    <div style={{ marginBottom:18 }}>
      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:7 }}>
        <span style={{ fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:500,color:T.text }}>{label}</span>
        <span style={{ fontFamily:"'Sora',sans-serif",fontSize:11,color:T.accent1,fontWeight:700 }}>{pct}%</span>
      </div>
      <div style={{ height:3,background:T.accentDim,borderRadius:3,overflow:"hidden" }}>
        <div style={{ height:"100%",width:`${w}%`,background:T.accentGrad2,borderRadius:3,transition:`width 1.1s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,boxShadow:`0 0 10px ${T.cursorGlow}` }}/>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   SKILL ICONS
══════════════════════════════════════════════════════ */
const SKILL_ICONS = [
  { name:"React",    icon:<svg width="28" height="28" viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="45" ry="18" fill="none" stroke="currentColor" strokeWidth="5"/><ellipse cx="50" cy="50" rx="45" ry="18" fill="none" stroke="currentColor" strokeWidth="5" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="45" ry="18" fill="none" stroke="currentColor" strokeWidth="5" transform="rotate(120 50 50)"/><circle cx="50" cy="50" r="7" fill="currentColor"/></svg> },
  { name:"Redux",    icon:<svg width="26" height="26" viewBox="0 0 100 100"><path d="M65 20c12 0 22 8 22 20s-10 20-22 20H48c-7 0-12 5-12 11s5 11 12 11h35" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round"/><path d="M35 80c-12 0-22-8-22-20s10-20 22-20h17c7 0 12-5 12-11s-5-11-12-11H17" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round"/><polygon points="60,12 72,22 60,32" fill="currentColor"/><polygon points="40,68 28,78 40,88" fill="currentColor"/></svg> },
  { name:"Tailwind", icon:<svg width="28" height="22" viewBox="0 0 100 70"><path d="M25 35c5-20 20-30 30-20 5 5 5 15 0 20C70 25 85 15 90 35c5 15-10 30-25 30-10 0-15-5-15-15 0 10-5 15-15 15C20 65 5 50 10 35Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round"/></svg> },
  { name:"Git",      icon:<svg width="26" height="26" viewBox="0 0 100 100"><circle cx="20" cy="20" r="10" fill="none" stroke="currentColor" strokeWidth="7"/><circle cx="20" cy="80" r="10" fill="none" stroke="currentColor" strokeWidth="7"/><circle cx="80" cy="20" r="10" fill="none" stroke="currentColor" strokeWidth="7"/><line x1="20" y1="30" x2="20" y2="70" stroke="currentColor" strokeWidth="6"/><path d="M20 25 Q50 25 80 20" fill="none" stroke="currentColor" strokeWidth="6"/><path d="M20 55 Q50 80 50 80" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/></svg> },
  { name:"Axios",    icon:<Code2 size={26} strokeWidth={1.8}/> },
  { name:"Vite",     icon:<Zap size={26} strokeWidth={1.8}/> },
  { name:"Vercel",   icon:<Globe size={26} strokeWidth={1.8}/> },
  { name:"Sass",     icon:<Layers size={26} strokeWidth={1.8}/> },
];

function SkillIconBar() {
  const { theme: T } = useTheme();
  const [hov, setHov] = useState(null);
  return (
    <div style={{ display:"flex",justifyContent:"center",flexWrap:"wrap",gap:12,padding:"0 0 8px" }}>
      {SKILL_ICONS.map((s,i) => (
        <div key={s.name} onMouseEnter={()=>setHov(i)} onMouseLeave={()=>setHov(null)} style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:8,padding:"16px 20px",borderRadius:12,border:`1px solid ${hov===i?T.accent1:T.border}`,background:hov===i?T.surfaceHov:T.surface,color:hov===i?T.accent1:T.textSub,transition:"all 0.25s cubic-bezier(0.16,1,0.3,1)",transform:hov===i?"translateY(-4px) scale(1.06)":"none",boxShadow:hov===i?T.cardShadow:"none",minWidth:72,cursor:"none",backdropFilter:"blur(12px)" }}>
          {s.icon}
          <span style={{ fontFamily:"'Sora',sans-serif",fontSize:9,fontWeight:600,letterSpacing:1,textTransform:"uppercase",color:hov===i?T.accent1:T.textMute,transition:"color 0.2s" }}>{s.name}</span>
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   RADAR CHART
══════════════════════════════════════════════════════ */
const radarData = [
  {label:"React",v:92},{label:"JS ES6+",v:88},{label:"Redux",v:82},
  {label:"Tailwind",v:85},{label:"REST API",v:87},{label:"Git",v:78},
];

function RadarChart({ vis }) {
  const { theme: T } = useTheme();
  const [sc, setSc] = useState(0);
  useEffect(() => { if (vis) setTimeout(() => setSc(1), 200); }, [vis]);
  const cx=150,cy=150,r=100,n=radarData.length;
  const ang = i => (Math.PI*2*i)/n - Math.PI/2;
  const pts = radarData.map((d,i) => ({ x:cx+(d.v/100)*r*sc*Math.cos(ang(i)), y:cy+(d.v/100)*r*sc*Math.sin(ang(i)) }));
  const path = pts.map((p,i)=>`${i===0?"M":"L"}${p.x},${p.y}`).join(" ")+"Z";
  return (
    <svg width={280} height={280} viewBox="0 0 300 300">
      <defs>
        <linearGradient id={`rg-${T.id}`} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor={T.accent1}/><stop offset="100%" stopColor={T.accent2}/></linearGradient>
        <filter id="glow2"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      {[.25,.5,.75,1].map(f=><polygon key={f} points={radarData.map((_,i)=>`${cx+r*f*Math.cos(ang(i))},${cy+r*f*Math.sin(ang(i))}`).join(" ")} fill="none" stroke={T.accentRing} strokeWidth={1}/>)}
      {radarData.map((_,i)=><line key={i} x1={cx} y1={cy} x2={cx+r*Math.cos(ang(i))} y2={cy+r*Math.sin(ang(i))} stroke={T.border} strokeWidth={1}/>)}
      <path d={path} fill={T.accentDim} stroke={`url(#rg-${T.id})`} strokeWidth={2.5} filter="url(#glow2)" style={{ transition:"d 1.2s cubic-bezier(0.16,1,0.3,1)" }}/>
      {pts.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={4} fill={T.accent1} filter="url(#glow2)" style={{ transition:"all 1.2s ease" }}/>)}
      {radarData.map((d,i)=>{ const lx=cx+(r+28)*Math.cos(ang(i)),ly=cy+(r+28)*Math.sin(ang(i)); return <text key={i} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" style={{ fontFamily:"'Sora',sans-serif",fontSize:10.5,fontWeight:600,fill:T.text }}>{d.label}</text>; })}
    </svg>
  );
}

/* ══════════════════════════════════════════════════════
   TECH ORBIT
══════════════════════════════════════════════════════ */
const TECH = ["React.js","Redux","Axios","Vite","Yup","ESLint","Git","Maps API"];
function TechOrbit({ vis }) {
  const { theme: T } = useTheme();
  const [deg, setDeg] = useState(0);
  useEffect(() => {
    if (!vis) return;
    let d=0;
    const iv = setInterval(() => { d+=.2; setDeg(d); }, 25);
    return () => clearInterval(iv);
  }, [vis]);
  return (
    <div style={{ position:"relative",width:260,height:260,margin:"0 auto" }}>
      <div style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:62,height:62,borderRadius:"50%",border:`1px solid ${T.accentRing}`,background:T.surface,display:"flex",alignItems:"center",justifyContent:"center" }}>
        <span style={{ fontFamily:"'Sora',sans-serif",fontSize:7.5,color:T.accent1,textAlign:"center",lineHeight:1.5,letterSpacing:0.5 }}>TECH<br/>STACK</span>
      </div>
      {[88,114].map(rad=><div key={rad} style={{ position:"absolute",top:"50%",left:"50%",width:rad*2,height:rad*2,transform:"translate(-50%,-50%)",border:`1px solid ${T.border}`,borderRadius:"50%" }}/>)}
      {TECH.map((t,i) => {
        const a = ((360/TECH.length)*i + deg)*(Math.PI/180);
        const orb = i%2===0 ? 88 : 114;
        return (
          <div key={t} style={{ position:"absolute",left:130+orb*Math.cos(a)-22,top:130+orb*Math.sin(a)-10,padding:"3px 9px",borderRadius:10,background:T.surface,border:`1px solid ${T.border}`,fontSize:8.5,fontFamily:"'Sora',sans-serif",color:T.textSub,whiteSpace:"nowrap",letterSpacing:0.3,backdropFilter:"blur(8px)" }}>{t}</div>
        );
      })}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   CODE BLOCK — animated typing, real RBAC project code
══════════════════════════════════════════════════════ */
const CODE = `const buildRBAC = async (modules) => {
  // Dynamic permission matrix
  const perms = await fetchPermissions({
    level: 'Self' | 'Team' | 'Global',
    modules: modules,
  });
  return renderMatrix(perms);
};

// Route workflow manager
const initRouteWorkflow = (salesRep) => {
  const stops = planOptimalRoute(salesRep);
  return attachGeofenceTriggers(stops);
};`;

function CodeBlock({ vis }) {
  const { theme: T } = useTheme();
  const [len, setLen] = useState(0);
  useEffect(() => {
    if (!vis) return;
    let i = 0;
    const iv = setInterval(() => { i += 2; setLen(i); if (i >= CODE.length + 8) clearInterval(iv); }, 20);
    return () => clearInterval(iv);
  }, [vis]);
  const lines = CODE.slice(0, len).split("\n");
  const kwColor  = T.id === "dark" ? "#c084fc" : "#8b5cf6";
  const strColor = T.id === "dark" ? "#86efac" : "#059669";
  const fnColor  = T.id === "dark" ? "#7dd3fc" : "#0ea5e9";
  const cmtColor = T.id === "dark" ? "rgba(120,180,140,0.6)" : "rgba(100,120,100,0.65)";
  const numColor = T.id === "dark" ? "rgba(0,200,130,0.3)" : "rgba(99,102,241,0.4)";
  const lineColor= T.id === "dark" ? "rgba(220,245,230,0.8)" : "rgba(15,23,42,0.8)";
  return (
    <div style={{ fontFamily:"'Courier New',monospace",fontSize:12.5,lineHeight:1.9,padding:"20px 22px",overflowX:"auto",minHeight:240,background:T.codeBg,transition:"background 0.45s ease" }}>
      {lines.map((line, i) => (
        <div key={i} style={{ display:"flex",gap:16,minHeight:"1.9em" }}>
          <span style={{ color:numColor,userSelect:"none",minWidth:22,textAlign:"right",flexShrink:0,fontSize:11 }}>{i+1}</span>
          <span dangerouslySetInnerHTML={{ __html: line
            .replace(/&/g,"&amp;")
            .replace(/(const|return|async|await)\b/g,`<span style="color:${kwColor};font-weight:700">$1</span>`)
            .replace(/\/\/.*/g,`<span style="color:${cmtColor}">$&</span>`)
            .replace(/'[^']*'/g,`<span style="color:${strColor}">$&</span>`)
            .replace(/\b(fetchPermissions|renderMatrix|initRouteWorkflow|planOptimalRoute|attachGeofenceTriggers|salesRep|modules|perms|stops)\b/g,`<span style="color:${fnColor}">$1</span>`)
          }} style={{ color:lineColor }}/>
          {i === lines.length - 1 && len < CODE.length + 4 && <span style={{ borderLeft:`2px solid ${T.accent1}`,animation:"blink 0.85s infinite",marginLeft:1 }}/>}
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   LEAFLET ROUTE MAP — real Leaflet.js map
   Uses real Leaflet.js with Chennai-area coordinates,
   polyline route, fit bounds, custom markers
══════════════════════════════════════════════════════ */

// Real coordinates around Chennai for the sales route demo
const ROUTE_STOPS = [
  { lat: 13.0827, lng: 80.2707, label: "Start — Anna Nagar HQ",    type: "start" },
  { lat: 13.0569, lng: 80.2425, label: "Stop 1 — Vadapalani",       type: "stop" },
  { lat: 13.0418, lng: 80.2341, label: "Stop 2 — Ashok Nagar",      type: "stop" },
  { lat: 12.9716, lng: 80.2458, label: "Stop 3 — Velachery",        type: "stop" },
  { lat: 12.9260, lng: 80.1897, label: "End — Tambaram Office",     type: "end" },
];

function LeafletRouteMap({ isDark }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const leafletRef = useRef(null);

  useEffect(() => {
    // Load Leaflet dynamically to avoid SSR issues
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;
    script.onload = () => {
      leafletRef.current = window.L;
      initMap();
    };
    // If already loaded
    if (window.L) {
      leafletRef.current = window.L;
      initMap();
      return;
    }
    document.head.appendChild(script);
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Re-theme tiles when dark/light changes
  useEffect(() => {
    if (!mapInstanceRef.current || !leafletRef.current) return;
    // Remove old tiles, re-add with new theme
    mapInstanceRef.current.eachLayer(layer => {
      if (layer._url) mapInstanceRef.current.removeLayer(layer);
    });
    addTileLayer(mapInstanceRef.current, leafletRef.current, isDark);
  }, [isDark]);

  const addTileLayer = (map, L, dark) => {
    const tileUrl = dark
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
    L.tileLayer(tileUrl, {
      attribution: "",        // remove attribution text
      maxZoom: 19,
      subdomains: "abcd",
    }).addTo(map);
  };

  const initMap = () => {
    const L = leafletRef.current;
    if (!mapRef.current || mapInstanceRef.current) return;

    // Create map
    const map = L.map(mapRef.current, {
      zoomControl: true,
      scrollWheelZoom: false,   // better UX in portfolio context
      dragging: true,
      touchZoom: true,
      doubleClickZoom: true,
    });
    mapInstanceRef.current = map;

    // Add tile layer
    addTileLayer(map, L, isDark);

    // Custom SVG icon factory
    const makeIcon = (color, ring, size = 14) => L.divIcon({
      html: `
        <div style="
          width:${size+8}px;height:${size+8}px;
          border-radius:50%;
          background:${ring}22;
          border:1.5px solid ${ring};
          display:flex;align-items:center;justify-content:center;
          box-shadow:0 0 12px ${ring}66;
        ">
          <div style="width:${size-4}px;height:${size-4}px;border-radius:50%;background:${color};box-shadow:0 0 8px ${color};"></div>
        </div>
      `,
      className: "",
      iconSize: [size+8, size+8],
      iconAnchor: [(size+8)/2, (size+8)/2],
      popupAnchor: [0, -(size+8)/2 - 4],
    });

    const startIcon = makeIcon("#00ffcc", "#00ffcc", 16);
    const stopIcon  = makeIcon("#00c896", "#00c896", 12);
    const endIcon   = makeIcon("#ff6b6b", "#ff6b6b", 16);

    // Add markers with popups
    ROUTE_STOPS.forEach((stop, i) => {
      const icon = stop.type === "start" ? startIcon : stop.type === "end" ? endIcon : stopIcon;
      const marker = L.marker([stop.lat, stop.lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family:'Sora',sans-serif;min-width:140px;">
            <div style="font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#00c896;margin-bottom:4px;">
              ${stop.type === "start" ? "🟢 Start" : stop.type === "end" ? "🔴 End" : `⚪ Stop ${i}`}
            </div>
            <div style="font-weight:600;font-size:12px;line-height:1.4;">${stop.label}</div>
          </div>
        `, { maxWidth: 200 });

      // Auto-open start and end popups
      if (stop.type === "start" || stop.type === "end") {
        marker.openPopup();
      }
    });

    // Draw polyline route
    const latlngs = ROUTE_STOPS.map(s => [s.lat, s.lng]);

    // Outer glow line
    L.polyline(latlngs, {
      color: "#00ffcc",
      weight: 8,
      opacity: 0.12,
      lineJoin: "round",
      lineCap: "round",
    }).addTo(map);

    // Main route line
    L.polyline(latlngs, {
      color: "#00ffcc",
      weight: 3.5,
      opacity: 0.9,
      lineJoin: "round",
      lineCap: "round",
      dashArray: null,
    }).addTo(map);

    // Center on Chennai land area — shift west to avoid Bay of Bengal sea
    // Route spans ~13.08 (Anna Nagar) to ~12.92 (Tambaram), lng ~80.19–80.27
    // We manually set center slightly west and use zoom 12 to keep land visible
    map.setView([13.005, 80.18], 12, { animate: true, duration: 1.0 });
  };

  return (
    <div
      ref={mapRef}
      style={{
        width: "100%",
        height: "280px",
        borderRadius: "0 0 12px 12px",
        background: isDark ? "#0a1a12" : "#e8f0e8",
        position: "relative",
        zIndex: 0,
      }}
    />
  );
}

/* ══════════════════════════════════════════════════════
   ROUTE MAP CARD — uses real Leaflet map
══════════════════════════════════════════════════════ */
function RouteMapCard() {
  const { theme: T } = useTheme();
  const isDark = T.id === "dark";

  return (
    <div className="card" style={{ overflow:"hidden", marginBottom: 24 }}>
      {/* Header */}
      <div style={{ padding:"16px 22px",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8 }}>
        <div style={{ display:"flex",alignItems:"center",gap:10 }}>
          <MapPin size={16} strokeWidth={2} color={T.accent1}/>
          <span style={{ fontFamily:"'Sora',sans-serif",fontWeight:600,fontSize:14,color:T.text }}>Route Map — Sales Optimization</span>
        </div>
        <div style={{ display:"flex",alignItems:"center",gap:8,flexWrap:"wrap" }}>
          <span style={{ fontFamily:"'Sora',sans-serif",fontSize:8,color:T.accent1,letterSpacing:2,textTransform:"uppercase",background:T.accentDim,padding:"3px 10px",borderRadius:10,border:`1px solid ${T.accentRing}` }}>Chennai, India</span>
          <span style={{ fontFamily:"'Sora',sans-serif",fontSize:8,color:T.accent2,letterSpacing:2,textTransform:"uppercase",background:"rgba(0,255,136,0.08)",padding:"3px 10px",borderRadius:10,border:"1px solid rgba(0,255,136,0.22)" }}>Live Demo</span>
        </div>
      </div>

      {/* Real Leaflet Map */}
      <LeafletRouteMap isDark={isDark}/>

      {/* Stats row */}
      <div style={{ padding:"16px 22px",borderTop:`1px solid ${T.border}`,display:"flex",gap:10,flexWrap:"wrap" }}>
        {[
          ["3","Stops"],
          ["~42 km","Distance"],
          ["~55 min","ETA"],
          ["5","Waypoints"],
          ["Real-time","Geofencing"],
        ].map(([v,l])=>(
          <div key={l} style={{ padding:"8px 14px",borderRadius:8,background:T.accentDim,border:`1px solid ${T.border}`,textAlign:"center",flex:"1 1 auto",minWidth:72 }}>
            <div style={{ fontFamily:"'Sora',sans-serif",fontWeight:700,fontSize:13,color:T.accent1 }}>{v}</div>
            <div style={{ fontFamily:"'Sora',sans-serif",fontSize:8,color:T.textMute,letterSpacing:1,textTransform:"uppercase",marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={{ padding:"0 22px 16px",display:"flex",gap:16,flexWrap:"wrap" }}>
        {[
          { color:"#00ffcc", label:"Start" },
          { color:"#00c896", label:"Stop" },
          { color:"#ff6b6b", label:"End" },
          { color:"#00ffcc", label:"Route" },
        ].map(({ color, label }) => (
          <div key={label} style={{ display:"flex",alignItems:"center",gap:5 }}>
            <div style={{ width:10,height:10,borderRadius:"50%",background:color,boxShadow:`0 0 6px ${color}66` }}/>
            <span style={{ fontFamily:"'Sora',sans-serif",fontSize:9,color:T.textMute,letterSpacing:0.5 }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   PROJECT ROW (for Projects section list)
══════════════════════════════════════════════════════ */
function ProjectRow({ p }) {
  const { theme: T } = useTheme();
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{ display:"grid",gridTemplateColumns:"56px 1fr 28px",gap:20,padding:"24px 20px",borderRadius:12,border:`1px solid ${hov?T.borderHov:T.border}`,background:hov?T.surfaceHov:"transparent",transition:"all 0.22s ease",marginBottom:4,backdropFilter:hov?"blur(8px)":"none" }}>
      <span style={{ fontFamily:"'Sora',sans-serif",fontSize:10,color:T.textMute,letterSpacing:2,paddingTop:3 }}>{p.num}</span>
      <div>
        <div style={{ fontFamily:"'Sora',sans-serif",fontWeight:700,fontSize:17,color:hov?T.accent1:T.text,transition:"color 0.2s",marginBottom:7 }}>{p.title}</div>
        <p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:13.5,color:T.textSub,lineHeight:1.7,maxWidth:520,marginBottom:12 }}>{p.desc}</p>
        <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
          {p.tags.map(t=><span key={t} className="tag">{t}</span>)}
        </div>
      </div>
      <ArrowRight size={18} color={T.accent1} style={{ opacity:hov?1:0,transition:"opacity 0.2s,transform 0.2s",transform:hov?"translateX(3px)":"none",paddingTop:3 }}/>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   CONTACT CARD
══════════════════════════════════════════════════════ */
function ContactCard({ icon: Icon, label, value, href }) {
  const { theme: T } = useTheme();
  const [hov, setHov] = useState(false);
  return (
    <a href={href} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{ display:"flex",flexDirection:"column",gap:12,padding:"20px 22px",borderRadius:12,flex:1,minWidth:160,border:`1px solid ${hov?T.accent1:T.border}`,background:hov?T.surfaceHov:T.surface,textDecoration:"none",transition:"all 0.25s cubic-bezier(0.16,1,0.3,1)",transform:hov?"translateY(-4px)":"none",boxShadow:hov?T.cardShadow:"none",backdropFilter:"blur(12px)" }}>
      <div style={{ width:38,height:38,borderRadius:9,background:T.accentDim,border:`1px solid ${T.accentRing}`,display:"flex",alignItems:"center",justifyContent:"center" }}>
        <Icon size={17} strokeWidth={1.8} color={hov?T.accent1:T.textSub}/>
      </div>
      <div>
        <div style={{ fontFamily:"'Sora',sans-serif",fontSize:9,letterSpacing:2.5,color:T.textMute,textTransform:"uppercase",marginBottom:4 }}>{label}</div>
        <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:500,color:hov?T.accent1:T.text,transition:"color 0.2s",wordBreak:"break-all" }}>{value}</div>
      </div>
    </a>
  );
}

/* ══════════════════════════════════════════════════════
   SERVICES SECTION
══════════════════════════════════════════════════════ */
const SERVICES = [
  { icon:Code2,  title:"Frontend Engineering",  desc:"Scalable React applications with Redux, clean component architecture, and performance-first patterns." },
  { icon:Layers, title:"RBAC & Auth Systems",   desc:"Permission-driven UI with dynamic role matrices, hierarchical access control, and secure route guards." },
  { icon:MapPin, title:"Map-Based Solutions",   desc:"Google Maps integration with geofencing, route optimization, and real-time territory management." },
  { icon:Zap,    title:"Workflow Automation",   desc:"Multi-step flow builders, dynamic form validation, and structured API payload orchestration." },
];

function ServicesSection({ onContact }) {
  const { theme: T } = useTheme();
  return (
    <section style={{ position:"relative",zIndex:10,padding:"96px max(2.5rem,5vw)",maxWidth:1120,margin:"0 auto" }}>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:72,alignItems:"start" }}>
        <Reveal>
          <SLabel n="05" t="Services" T={T}/>
          <h2 style={{ fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:"clamp(2rem,3.5vw,2.8rem)",lineHeight:1.1,marginBottom:20,color:T.text,letterSpacing:-0.5 }}>
            What I<br/>
            <span style={{ background:T.accentGrad,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>can do for you</span>
          </h2>
          <p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:14.5,color:T.textSub,lineHeight:1.85,maxWidth:360,marginBottom:32 }}>
            Frontend specialist focused on enterprise-grade React applications — from complex permission systems to real-time map interfaces.
          </p>
          <button className="btn btn-filled" onClick={onContact}><Send size={14} strokeWidth={2}/>Start a Project</button>
        </Reveal>
        <div>
          {SERVICES.map((s,i)=>{
            const Icon=s.icon;
            return (
              <Reveal key={s.title} delay={i*60}>
                <div style={{ display:"flex",gap:18,padding:"22px 0",borderBottom:i<SERVICES.length-1?`1px solid ${T.border}`:"none" }}>
                  <div style={{ width:40,height:40,borderRadius:10,border:`1px solid ${T.accentRing}`,background:T.accentDim,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                    <Icon size={17} strokeWidth={1.8} color={T.accent1}/>
                  </div>
                  <div>
                    <div style={{ fontFamily:"'Sora',sans-serif",fontWeight:600,fontSize:15,color:T.text,marginBottom:5 }}>{s.title}</div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:13,color:T.textSub,lineHeight:1.7 }}>{s.desc}</div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════
   REAL PROJECT SHOWCASE CARDS
   Replaces the generic typing code block.
   Each card shows: name, description, tech stack, features.
══════════════════════════════════════════════════════ */

const REAL_PROJECTS = [
  {
    id: "01",
    icon: Shield,
    color: "#00ffcc",
    title: "RBAC Permission System",
    company: "ISC Global Solutions",
    description: "Built a fully dynamic Role-Based Access Control UI for an enterprise SaaS CRM. Supports Self / Team / Global permission scopes across all modules with a live permission matrix editor.",
    techStack: ["React 18", "Redux Toolkit", "REST API", "Axios"],
    features: [
      "Dynamic permission matrix (Create/Edit/Delete/View per module)",
      "Hierarchical access: Self → Team → Global",
      "Real-time permission sync via Redux state",
      "Zero hard-coded routes — role-driven rendering",
      "Secure route guards with React Router v6",
    ],
    outcome: "Reduced admin config time by ~60%",
    status: "Production",
  },
  {
    id: "02",
    icon: GitBranch,
    color: "#00c896",
    title: "Workflow Sequence Builder",
    company: "ISC Global Solutions",
    description: "A drag-configurable multi-step workflow builder for Account and Lead entities. Each step has dynamic validation rules, conditional branching, and generates structured API payloads automatically.",
    techStack: ["React", "React Hook Form", "Yup", "Axios", "Vite"],
    features: [
      "Multi-entity flows: Account, Lead, Opportunity",
      "Dynamic form validation with Yup schemas",
      "Step add/remove/reorder with state persistence",
      "Structured API payload builder on submission",
      "Real-time step error feedback & summary panel",
    ],
    outcome: "Replaced 3 manual processes with 1 builder",
    status: "Production",
  },
  {
    id: "03",
    icon: MapPin,
    color: "#a78bfa",
    title: "Geofence Territory Manager",
    company: "ISC Global Solutions",
    description: "An interactive map module where admins draw, edit, and manage geographic sales territories using Google Maps API. Role-controlled polygon visibility tied to RBAC system.",
    techStack: ["Google Maps API", "React", "Redux", "REST API"],
    features: [
      "Draw/edit polygon boundaries on the map",
      "Geofence trigger on sales rep entry/exit",
      "Role-filtered territory visibility",
      "Persistent boundary storage via API",
      "Real-time territory overlap detection",
    ],
    outcome: "Covers 200+ territories across 5 regions",
    status: "Production",
  },
  {
    id: "04",
    icon: Settings,
    color: "#38bdf8",
    title: "Dynamic Settings Generator",
    company: "ISC Global Solutions",
    description: "A settings page system that generates configuration UI entirely from RBAC data — no static routes or hard-coded fields. Module list, form fields, and save handlers all rendered dynamically per user role.",
    techStack: ["React Router v6", "React", "Redux", "REST API"],
    features: [
      "100% role-driven settings page rendering",
      "Dynamic field generation from API schema",
      "Module-level read/write/admin gates",
      "Bulk save with optimistic UI updates",
      "Settings diff — only changed values submitted",
    ],
    outcome: "0 hard-coded settings routes across the app",
    status: "Production",
  },
  {
    id: "05",
    icon: Database,
    color: "#fb923c",
    title: "Sales Route Optimizer",
    company: "ISC Global Solutions",
    description: "Plans optimal daily routes for sales reps based on customer locations. Integrates Google Maps Directions API for real driving routes, ETA, and distance — with geofence auto-check-in at each stop.",
    techStack: ["Google Maps API", "React", "Axios", "Redux"],
    features: [
      "Multi-stop route planning with Maps Directions API",
      "Auto geofence check-in on arrival",
      "Real-time ETA + distance calculations",
      "Day planner with drag-to-reorder stops",
      "Manager dashboard for rep tracking",
    ],
    outcome: "Reduced average route planning from 15 min to 45 sec",
    status: "Production",
  },
];

function ProjectShowcaseCard({ project, delay = 0 }) {
  const { theme: T } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const Icon = project.icon;

  return (
    <Reveal delay={delay}>
      <div className="project-card" style={{ marginBottom: 16 }}>
        {/* Card Header */}
        <div style={{ padding: "22px 24px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {/* Icon badge */}
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${project.color}18`, border: `1px solid ${project.color}44`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={20} strokeWidth={1.8} color={project.color}/>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                  <span style={{ fontFamily: "'Sora',sans-serif", fontSize: 9, letterSpacing: 2, color: T.textMute, textTransform: "uppercase" }}>{project.id}</span>
                  <span style={{ fontFamily: "'Sora',sans-serif", fontSize: 9, padding: "2px 7px", borderRadius: 4, background: "rgba(0,255,136,0.12)", border: "1px solid rgba(0,255,136,0.25)", color: "#00ff88", letterSpacing: 1, textTransform: "uppercase" }}>{project.status}</span>
                </div>
                <h3 style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 17, color: T.text, lineHeight: 1.2 }}>{project.title}</h3>
                <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.textMute }}>{project.company}</span>
              </div>
            </div>
          </div>

          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13.5, color: T.textSub, lineHeight: 1.75, marginBottom: 14 }}>{project.description}</p>

          {/* Tech stack */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
            {project.techStack.map(t => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>

        {/* Expandable features */}
        <div style={{ borderTop: `1px solid ${T.border}` }}>
          <button
            onClick={() => setExpanded(e => !e)}
            style={{ width: "100%", padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "transparent", cursor: "none", color: T.textSub, fontFamily: "'Sora',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: 0.5, transition: "all 0.2s" }}
            onMouseEnter={e=>{ e.currentTarget.style.background=T.accentDim; e.currentTarget.style.color=T.accent1; }}
            onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; e.currentTarget.style.color=T.textSub; }}
          >
            <span>{expanded ? "▲ Hide" : "▼ Show"} Key Features ({project.features.length})</span>
          </button>

          {expanded && (
            <div style={{ padding: "4px 24px 20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {project.features.map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <CheckCircle size={13} strokeWidth={2} color={project.color} style={{ flexShrink: 0, marginTop: 2 }}/>
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: T.textSub, lineHeight: 1.6 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

/* ══════════════════════════════════════════════════════
   REUSABLE PRIMITIVES
══════════════════════════════════════════════════════ */
const Divider = () => {
  const { theme: T } = useTheme();
  return <div style={{ width:"100%",height:1,background:`linear-gradient(90deg,transparent,${T.accentRing},transparent)`,transition:"background 0.45s ease" }}/>;
};

const SLabel = ({ n, t, T }) => (
  <p style={{ fontFamily:"'Sora',sans-serif",fontSize:11,letterSpacing:4,color:T.accent1,textTransform:"uppercase",marginBottom:12 }}>{n} — {t}</p>
);

function SHeading({ a, b }) {
  const { theme: T } = useTheme();
  return (
    <h2 style={{ fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:"clamp(2rem,3.8vw,3rem)",lineHeight:1.1,marginBottom:52,color:T.text,letterSpacing:-0.5 }}>
      {a}<br/>
      <span style={{ background:T.accentGrad,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>{b}</span>
    </h2>
  );
}

/* ══════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════ */
const skillBars = [
  { label:"React.js",              pct:92 },
  { label:"JavaScript ES6+",       pct:88 },
  { label:"Redux Toolkit",         pct:82 },
  { label:"Tailwind CSS",          pct:85 },
  { label:"REST APIs / Axios",     pct:87 },
  { label:"React Hook Form + Yup", pct:80 },
  { label:"Git & GitHub",          pct:78 },
  { label:"Google Maps API",       pct:72 },
];

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

/* ══════════════════════════════════════════════════════
   MAIN PORTFOLIO
══════════════════════════════════════════════════════ */
function PortfolioInner() {
  const { theme: T } = useTheme();
  const [modalOpen, setModalOpen] = useState(false);
  const [sbRef, sbVis] = useReveal(0.05);
  const [rdRef, rdVis] = useReveal(0.05);
  const [cdRef, cdVis] = useReveal(0.05);
  const [orRef, orVis] = useReveal(0.05);

  const openModal  = useCallback(() => setModalOpen(true),  []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <div style={{ background:T.bg,color:T.text,minHeight:"100vh",position:"relative",transition:"background 0.45s ease,color 0.45s ease" }}>
      <GlobalStyles theme={T}/>
      <CustomCursor/>
      <MeshBG/>
      <FloatingReactLogos/>

      {/* TopNav — no Preview button */}
      <TopNav/>
      <ContactModal open={modalOpen} onClose={closeModal}/>

      {/* Side watermark */}
      <div style={{ position:"fixed",left:14,top:"50%",transform:"translateY(-50%) rotate(-90deg)",zIndex:50,transformOrigin:"center",pointerEvents:"none" }}>
        <span style={{ fontFamily:"'Sora',sans-serif",fontSize:7,letterSpacing:4,color:T.textMute,textTransform:"uppercase",transition:"color 0.45s ease" }}>React Dev · Chennai · 2024</span>
      </div>

      {/* ════════ HERO ════════ */}
      <section style={{ position:"relative",zIndex:10,minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"80px max(2rem,4vw) 60px" }}>
        {/* Badge */}
        <div style={{ display:"inline-flex",alignItems:"center",gap:9,padding:"7px 18px",borderRadius:24,border:`1px solid ${T.badgeBorder}`,background:T.badgeBg,marginBottom:32,animation:"fadeUp 0.7s ease both",backdropFilter:"blur(12px)" }}>
          <div style={{ width:7,height:7,borderRadius:"50%",background:T.accent1,animation:"pulseDot 2.2s infinite" }}/>
          <span style={{ fontFamily:"'Sora',sans-serif",fontSize:9,letterSpacing:2,color:T.accent1,textTransform:"uppercase" }}>Frontend Engineer · ISC Global Solutions · 2024–Present</span>
        </div>

        <h1 style={{ fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:"clamp(2.6rem,6vw,5rem)",lineHeight:1.04,letterSpacing:-2,color:T.text,animation:"fadeUp 0.7s 0.07s ease both",marginBottom:16,transition:"color 0.45s ease" }}>
          Kohil Abbey Kumar
        </h1>

        <div style={{ fontFamily:"'Sora',sans-serif",fontWeight:600,fontSize:"clamp(1.1rem,2.2vw,1.5rem)",background:T.accentGrad,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:28,animation:"fadeUp 0.7s 0.14s ease both",letterSpacing:-0.3 }}>
          React Developer
        </div>

        <p style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:400,fontSize:"clamp(0.9rem,1.4vw,1.02rem)",color:T.textSub,maxWidth:580,lineHeight:1.9,animation:"fadeUp 0.7s 0.22s ease both",marginBottom:40,transition:"color 0.45s ease" }}>
          Frontend Engineer with 2+ years of experience building scalable, enterprise-grade web
          applications using React.js, JavaScript ES6+, and Redux. Specialized in RBAC systems,
          workflow automation, dynamic form architectures, and map-based solutions.
        </p>

        {/* Stats */}
        <div style={{ display:"flex",gap:48,marginBottom:40,flexWrap:"wrap",justifyContent:"center",animation:"fadeUp 0.7s 0.30s ease both" }}>
          {[["2+","Years Exp"],["11+","Features"],["1","Enterprise App"],["1","Certification"]].map(([v,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:"2.1rem",lineHeight:1,color:T.text,transition:"color 0.45s ease" }}>{v}</div>
              <div style={{ fontFamily:"'Sora',sans-serif",fontSize:8,letterSpacing:2.5,color:T.textMute,textTransform:"uppercase",marginTop:6,transition:"color 0.45s ease" }}>{l}</div>
            </div>
          ))}
        </div>

        {/* CTA Buttons — Preview buttons removed, only Download + Get in Touch */}
        <div style={{ display:"flex",gap:12,marginBottom:44,flexWrap:"wrap",justifyContent:"center",alignItems:"center",animation:"fadeUp 0.7s 0.38s ease both" }}>
          <button type="button" className="btn btn-filled" onClick={downloadResumeBlob}>
            <Download size={15} strokeWidth={2}/> Download Resume
          </button>
          <button onClick={openModal} className="btn btn-ghost">
            Get in Touch <ArrowRight size={15} strokeWidth={2}/>
          </button>
        </div>

        {/* Contact cards */}
        <div style={{ display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center",animation:"fadeUp 0.7s 0.46s ease both",maxWidth:700,width:"100%" }}>
          <ContactCard icon={Mail}         label="Email"    value="abbeyak11@gmail.com" href="mailto:abbeyak11@gmail.com"/>
          <ContactCard icon={LinkedinIcon} label="LinkedIn" value="kohil-abbeykumar-m"  href="https://linkedin.com/in/kohil-abbeykumar-m"/>
          <ContactCard icon={Phone}        label="Phone"    value="+91 79042 39691"      href="tel:+917904239691"/>
        </div>

        {/* Scroll hint */}
        {/* <div style={{ position:"absolute",bottom:32,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:7,fontFamily:"'Sora',sans-serif",fontSize:8,letterSpacing:3,color:T.textMute,textTransform:"uppercase" }}>
          <span>Scroll</span>
          <div style={{ width:1,height:36,background:`linear-gradient(to bottom,${T.accent1},transparent)` }}/>
        </div> */}
      </section>

      <Divider/>

      {/* ════════ SKILLS ════════ */}
      <section style={{ position:"relative",zIndex:10,padding:"96px max(2.5rem,5vw)",maxWidth:1120,margin:"0 auto" }}>
        <Reveal><SLabel n="02" t="Skills" T={T}/><SHeading a="What I" b="bring to the table"/></Reveal>
        <Reveal delay={50}><div style={{ marginBottom:56 }}><SkillIconBar/></div></Reveal>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:64,alignItems:"start" }}>
          <div ref={sbRef}>
            {skillBars.map((s,i)=>(
              <SkillBar key={s.label} label={s.label} pct={s.pct} vis={sbVis} delay={i*70}/>
            ))}
          </div>
          <div ref={rdRef} style={{ display:"flex",flexDirection:"column",alignItems:"center",paddingTop:8 }}>
            <RadarChart vis={rdVis}/>
            <span style={{ fontFamily:"'Sora',sans-serif",fontSize:9,letterSpacing:3,color:T.textMute,textTransform:"uppercase",marginTop:6 }}>Skill Radar</span>
          </div>
        </div>

        {/* Two-column: TechOrbit + live CodeBlock */}
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:48,marginTop:60,alignItems:"center" }}>
          <div ref={orRef} style={{ display:"flex",flexDirection:"column",alignItems:"center" }}>
            <TechOrbit vis={orVis}/>
            <span style={{ fontFamily:"'Sora',sans-serif",fontSize:9,letterSpacing:3,color:T.textMute,textTransform:"uppercase",marginTop:10 }}>Tech Orbit</span>
          </div>
          <div ref={cdRef} style={{ border:`1.5px solid ${T.border}`,borderRadius:12,background:T.codeBg,overflow:"hidden",boxShadow:"0 4px 36px rgba(0,0,0,0.15)",transition:"all 0.45s ease" }}>
            {/* Code editor top bar */}
            <div style={{ padding:"12px 18px",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:8,background:T.bgAlt,backdropFilter:"blur(12px)" }}>
              <div style={{width:11,height:11,borderRadius:"50%",background:"rgba(255,80,80,0.6)"}}/>
              <div style={{width:11,height:11,borderRadius:"50%",background:"rgba(255,190,50,0.6)"}}/>
              <div style={{width:11,height:11,borderRadius:"50%",background:"rgba(50,200,90,0.6)"}}/>
              <span style={{ fontFamily:"'Sora',sans-serif",fontSize:9,color:T.accent1,marginLeft:10,letterSpacing:1 }}>rbac.js</span>
              <span style={{ fontFamily:"'Sora',sans-serif",fontSize:8,color:T.textMute,marginLeft:"auto",letterSpacing:1 }}>JavaScript</span>
            </div>
            <CodeBlock vis={cdVis}/>
          </div>
        </div>
      </section>

      <Divider/>

      {/* ════════ PROJECTS ════════ */}
      <section style={{ position:"relative",zIndex:10,padding:"96px max(2.5rem,5vw)",maxWidth:1120,margin:"0 auto" }}>
        <Reveal><SLabel n="03" t="Projects" T={T}/><SHeading a="What I've" b="built"/></Reveal>

        {/* Real Leaflet Map */}
        <RouteMapCard/>

        {/* Enterprise label */}
        <Reveal>
          <p style={{ fontFamily:"'Sora',sans-serif",fontSize:11,letterSpacing:3,color:T.accent1,textTransform:"uppercase",marginBottom:24,marginTop:8 }}>Enterprise Features — ISC Global Solutions CRM</p>
        </Reveal>

        {/* Real Project Showcase Cards */}
        {REAL_PROJECTS.map((project, i) => (
          <ProjectShowcaseCard key={project.id} project={project} delay={i * 60}/>
        ))}
      </section>

      <Divider/>

      {/* ════════ SERVICES ════════ */}
      <ServicesSection onContact={openModal}/>

      <Divider/>

      {/* ════════ ABOUT ════════ */}
      <section style={{ position:"relative",zIndex:10,padding:"96px max(2.5rem,5vw) 80px",maxWidth:1120,margin:"0 auto" }}>
        <Reveal><SLabel n="04" t="About" T={T}/><SHeading a="The person" b="behind the code"/></Reveal>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:56 }}>
          <Reveal delay={60}>
            <p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:15,color:T.textSub,lineHeight:1.9,marginBottom:18 }}>
              Frontend Engineer at <span style={{ color:T.accent1,fontWeight:600 }}>ISC Global Solutions</span>, building complex enterprise applications — scalable, permission-driven, and performance-optimized within Agile/Scrum teams.
            </p>
            <p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:15,color:T.textSub,lineHeight:1.9,marginBottom:28 }}>
              Recognized as <span style={{ color:T.accent1,fontWeight:600 }}>"Top Contributor"</span> for delivering high-quality React components in a complex enterprise feature rollout.
            </p>
            <div style={{ display:"flex",gap:12,flexWrap:"wrap" }}>
              <button type="button" className="btn btn-filled" onClick={downloadResumeBlob}>
                <Download size={14} strokeWidth={2}/> Download Resume
              </button>
            </div>
          </Reveal>
          <Reveal delay={130}>
            <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
              {[
                { icon:GraduationCap, l:"Education",     v:"B.E. Computer Science\nKLN College of Engineering, Madurai · 2017–2021" },
                { icon:Award,         l:"Certification", v:"React – The Complete Guide\nHooks · React Router · Redux · Udemy Certified" },
                { icon:MapPin,        l:"Location",      v:"Chennai, India" },
              ].map(item=>{
                const Icon=item.icon;
                return (
                  <div key={item.l} className="card" style={{ padding:"18px 20px",display:"flex",gap:14,alignItems:"flex-start" }}>
                    <div style={{ width:38,height:38,borderRadius:9,background:T.accentDim,border:`1px solid ${T.accentRing}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                      <Icon size={16} strokeWidth={1.8} color={T.accent1}/>
                    </div>
                    <div>
                      <div style={{ fontFamily:"'Sora',sans-serif",fontSize:9,letterSpacing:2.5,color:T.textMute,textTransform:"uppercase",marginBottom:6 }}>{item.l}</div>
                      <pre style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:400,fontSize:13.5,color:T.text,lineHeight:1.8,whiteSpace:"pre-wrap" }}>{item.v}</pre>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* CTA */}
        <Reveal delay={180}>
          <div id="contact" style={{ marginTop:72,borderTop:`1px solid ${T.border}`,paddingTop:52,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:24 }}>
            <div style={{ fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:"clamp(2rem,4vw,3rem)",lineHeight:1.1,color:T.text,letterSpacing:-0.5 }}>
              Let's build<br/>
              <span style={{ background:T.accentGrad,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>something great.</span>
            </div>
            <button className="btn btn-filled" onClick={openModal} style={{ fontSize:14,padding:"0 32px" }}>
              Get in Touch <ArrowRight size={15} strokeWidth={2}/>
            </button>
          </div>
        </Reveal>

        {/* Footer */}
        <div style={{ marginTop:52,fontFamily:"'Sora',sans-serif",fontSize:8.5,letterSpacing:2,color:T.textMute,textAlign:"center",textTransform:"uppercase",paddingBottom:36 }}>
          Kohil Abbey Kumar · React Developer · Chennai, India · 2024–Present
        </div>
      </section>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   ROOT — Theme Provider
══════════════════════════════════════════════════════ */
export default function Portfolio() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      return saved === "light" ? LIGHT : DARK;
    } catch { return DARK; }
  });

  const toggle = useCallback(() => {
    setTheme(prev => {
      const next = prev.id === "dark" ? LIGHT : DARK;
      try { localStorage.setItem("portfolio-theme", next.id); } catch {}
      return next;
    });
  }, []);

  return (
    <ThemeCtx.Provider value={{ theme, toggle }}>
      <PortfolioInner/>
    </ThemeCtx.Provider>
  );
}