import React from "react";
import { C } from "../constants";

// ─── ACHIEVEMENT POPUP ────────────────────────────────────────────────────────
export const AchievementPopup = ({ data, onClose }) => {
  if (!data) return null;

  const dots = Array.from({ length: 14 }, (_, i) => ({
    color: [C.yellow, C.green, C.blue, C.orange][i % 4],
    left:  `${8 + Math.random() * 84}%`,
    top:   `${8 + Math.random() * 84}%`,
    size:  6 + Math.random() * 8,
    delay: `${(Math.random() * 2).toFixed(2)}s`,
  }));

  return (
    <div
      style={{
        position:"fixed", inset:0,
        background:"rgba(10,10,30,0.78)",
        zIndex:9000,
        display:"flex", alignItems:"center", justifyContent:"center",
        backdropFilter:"blur(4px)",
        animation:"fadeIn 0.3s ease",
      }}
    >
      <div
        style={{
          background:"linear-gradient(135deg,#1a1a2e,#0d1b4e)",
          border:"1px solid rgba(255,255,255,0.12)",
          borderRadius:28, padding:"40px 36px",
          textAlign:"center", maxWidth:360, width:"90%",
          position:"relative", overflow:"hidden",
          animation:"popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        {dots.map((d, i) => (
          <div key={i} style={{ position:"absolute", width:d.size, height:d.size, borderRadius:"50%", background:d.color, left:d.left, top:d.top, animation:`confettiFall 2s ${d.delay} ease-in infinite`, pointerEvents:"none" }} />
        ))}

        <span style={{ fontSize:72, display:"block", animation:"pulse 1.5s infinite", filter:"drop-shadow(0 0 16px rgba(255,214,0,0.8))", position:"relative", zIndex:1 }}>
          {data.emoji}
        </span>
        <div style={{ fontSize:"0.7rem", fontWeight:700, color:C.yellow, letterSpacing:3, textTransform:"uppercase", marginTop:12, position:"relative", zIndex:1 }}>
          Achievement Unlocked!
        </div>
        <div style={{ fontSize:"1.5rem", fontWeight:900, color:"#fff", margin:"8px 0", position:"relative", zIndex:1 }}>
          {data.name}
        </div>
        <div style={{ fontSize:"0.8rem", color:"rgba(255,255,255,0.6)", lineHeight:1.6, position:"relative", zIndex:1 }}>
          {data.desc}
        </div>
        <div style={{ display:"flex", gap:12, justifyContent:"center", margin:"20px 0", position:"relative", zIndex:1 }}>
          <div style={{ background:"rgba(255,255,255,0.1)", borderRadius:12, padding:"10px 18px" }}>
            <div style={{ fontSize:"1rem", fontWeight:800, color:C.green }}>+150 XP</div>
            <div style={{ fontSize:"0.62rem", color:"rgba(255,255,255,0.5)" }}>Experience</div>
          </div>
          <div style={{ background:"rgba(255,255,255,0.1)", borderRadius:12, padding:"10px 18px" }}>
            <div style={{ fontSize:"1rem", fontWeight:800, color:C.yellow }}>🪙 500</div>
            <div style={{ fontSize:"0.62rem", color:"rgba(255,255,255,0.5)" }}>Coins</div>
          </div>
        </div>
        <button
          className="btn-primary-hover"
          onClick={onClose}
          style={{
            width:"100%", padding:14, border:"none", borderRadius:14,
            background:`linear-gradient(135deg,${C.yellow},${C.orange})`,
            color:"#fff", fontSize:"0.92rem", fontWeight:800,
            cursor:"pointer",
            boxShadow:"0 4px 20px rgba(255,109,0,0.4)",
            fontFamily:"'Sora',sans-serif",
            position:"relative", zIndex:1,
          }}
        >
          Claim Reward 🎉
        </button>
      </div>
    </div>
  );
};

// ─── CELEBRATION SCREEN ───────────────────────────────────────────────────────
export const CelebrationScreen = ({ user, onClose }) => (
  <div
    style={{
      position:"fixed", inset:0, zIndex:8000,
      background:"linear-gradient(135deg,#0d1b4e,#1a1a2e)",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      textAlign:"center", color:"#fff",
    }}
  >
    <div style={{ position:"absolute", inset:0, background:"conic-gradient(from 0deg at 50% 50%,rgba(41,121,255,0.15),rgba(0,230,118,0.1),rgba(255,109,0,0.1),rgba(255,214,0,0.15),rgba(41,121,255,0.15))", pointerEvents:"none" }} />

    <div style={{ position:"relative", zIndex:1 }}>
      <div style={{ fontSize:"0.8rem", fontWeight:800, color:C.green, letterSpacing:4, textTransform:"uppercase" }}>⬆ Level Up!</div>
      <div style={{ fontSize:"2.2rem", fontWeight:900, margin:"8px 0", lineHeight:1.1 }}>GROW RIDER<br />LEVEL 13</div>

      <span style={{ fontSize:80, display:"block", margin:"20px 0", animation:"bounce 0.8s ease infinite alternate" }}>
        {user.avatar}
      </span>

      <div style={{ display:"flex", gap:10, justifyContent:"center", margin:"16px 0" }}>
        {["🪙","🪙","⭐","🪙","🪙"].map((c, i) => (
          <span key={i} style={{ fontSize:28, animation:`coinFloat 1.5s ${i * 0.2}s ease infinite` }}>{c}</span>
        ))}
      </div>

      <div style={{ fontSize:"0.9rem", color:"rgba(255,255,255,0.6)" }}>
        New Title: <strong style={{ color:C.yellow }}>Urban Champion</strong>
      </div>
      <div style={{ fontSize:"0.85rem", color:"rgba(255,255,255,0.5)", marginTop:4 }}>
        +1,000 Bonus Coins · Metro Zone Unlocked!
      </div>

      <button
        className="btn-primary-hover"
        onClick={onClose}
        style={{
          marginTop:24, padding:"14px 40px", border:"none", borderRadius:14,
          background:`linear-gradient(135deg,${C.green},${C.blue})`,
          color:"#fff", fontSize:"0.95rem", fontWeight:800,
          cursor:"pointer",
          boxShadow:"0 6px 24px rgba(0,230,118,0.3)",
          fontFamily:"'Sora',sans-serif",
          transition:"all 0.25s",
        }}
      >
        Continue Riding →
      </button>
    </div>
  </div>
);
