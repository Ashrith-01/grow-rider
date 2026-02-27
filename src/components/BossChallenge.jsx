import React, { useState, useEffect } from "react";
import { C } from "../constants";

const BossChallenge = ({ onToast }) => {
  const [time, setTime] = useState({ d:2, h:14, m:33, s:7 });

  useEffect(() => {
    const t = setInterval(() => {
      setTime((prev) => {
        let { d, h, m, s } = prev;
        s--; if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; d--; }
        return { d:Math.max(0,d), h:Math.max(0,h), m:Math.max(0,m), s:Math.max(0,s) };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      <div style={{ background:"linear-gradient(135deg,#0d0d1a,#1a1a2e)", borderRadius:20, padding:28, color:"#fff", marginBottom:24, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,0.015) 0,rgba(255,255,255,0.015) 1px,transparent 1px,transparent 16px)" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ fontSize:"0.65rem", fontWeight:700, letterSpacing:3, color:"rgba(255,255,255,0.5)", textTransform:"uppercase" }}>⚡ Weekly Boss Challenge</div>
          <div style={{ fontSize:"1.5rem", fontWeight:900, margin:"4px 0 16px" }}>THE STORM SPRINT</div>
          <div style={{ fontSize:48, marginBottom:16 }}>⚡🏍️🌩️</div>

          {/* Countdown */}
          <div style={{ display:"flex", gap:10, marginBottom:20 }}>
            {[["d","Days"],["h","Hours"],["m","Mins"],["s","Secs"]].map(([k,l]) => (
              <div key={k} style={{ background:"rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 14px", textAlign:"center", minWidth:60 }}>
                <div style={{ fontSize:"1.4rem", fontWeight:900 }}>{String(time[k]).padStart(2,"0")}</div>
                <div style={{ fontSize:"0.55rem", color:"rgba(255,255,255,0.5)", textTransform:"uppercase", letterSpacing:1 }}>{l}</div>
              </div>
            ))}
          </div>

          <div style={{ fontSize:"0.8rem", color:"rgba(255,255,255,0.7)", marginBottom:12, lineHeight:1.6 }}>
            Complete <strong style={{color:"#fff"}}>100 deliveries</strong> this week with a customer rating above{" "}
            <strong style={{color:"#fff"}}>4.7</strong> during peak hours (6–9 PM).
          </div>

          {/* Progress */}
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:"0.72rem", marginBottom:6 }}>
            <span style={{ color:"rgba(255,255,255,0.6)" }}>Progress: 58 / 100 deliveries</span>
            <span style={{ color:C.orange, fontWeight:700 }}>58%</span>
          </div>
          <div style={{ height:10, background:"rgba(255,255,255,0.1)", borderRadius:5, marginBottom:20 }}>
            <div style={{ width:"58%", height:10, borderRadius:5, background:`linear-gradient(90deg,${C.red},${C.orange})`, boxShadow:"0 0 12px rgba(255,23,68,0.5)" }} />
          </div>

          {/* Rewards */}
          <div style={{ display:"flex", gap:10 }}>
            {[["🪙","5,000","Coins"],["⚡","+500","XP Bonus"],["🏆","Badge","Exclusive"],["🎖️","Title","Storm Rider"]].map(([ic,val,lbl]) => (
              <div key={lbl} style={{ flex:1, background:"rgba(255,255,255,0.08)", borderRadius:10, padding:10, textAlign:"center" }}>
                <div style={{ fontSize:22, display:"block", marginBottom:4 }}>{ic}</div>
                <div style={{ fontSize:"0.88rem", fontWeight:800, color:C.yellow }}>{val}</div>
                <div style={{ fontSize:"0.58rem", color:"rgba(255,255,255,0.5)" }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        className="btn-primary-hover"
        onClick={() => onToast("⚡ Challenge accepted! Good luck Storm Rider!","success")}
        style={{
          display:"block", margin:"0 auto",
          padding:"14px 48px", border:"none", borderRadius:12,
          background:`linear-gradient(135deg,${C.red},${C.orange})`,
          color:"#fff", fontSize:"0.9rem", fontWeight:700,
          cursor:"pointer", boxShadow:"0 4px 20px rgba(255,23,68,0.35)",
          transition:"all 0.25s", fontFamily:"'Sora',sans-serif",
        }}
      >
        Accept Boss Challenge →
      </button>
    </div>
  );
};

export default BossChallenge;
