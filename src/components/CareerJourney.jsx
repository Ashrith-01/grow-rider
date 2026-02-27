import React from "react";
import { C, CAREER_STEPS } from "../constants";
import { Card, CardHeader, ProgressBar } from "./shared";

const CareerJourney = () => (
  <div style={{ display:"grid", gridTemplateColumns:"1fr 0.55fr", gap:20 }}>
    <Card>
      <CardHeader title="🗺️ Your Career Path" />
      <div style={{ padding:"16px 20px 20px" }}>
        {CAREER_STEPS.map((step, i) => {
          const isLast  = i === CAREER_STEPS.length - 1;
          const isDone  = step.status === "done";
          const isCurr  = step.status === "current";

          const nodeBg = isDone
            ? "linear-gradient(135deg,#4CAF50,#81C784)"
            : isCurr
            ? `linear-gradient(135deg,${C.blue},#00B0FF)`
            : "transparent";

          return (
            <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:14, paddingBottom: isLast ? 0 : 20 }}>
              {/* Left spine */}
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                <div
                  style={{
                    width:44, height:44, borderRadius:"50%",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:20, zIndex:1, flexShrink:0,
                    background: nodeBg,
                    border: step.status === "locked" ? `2px solid ${C.border}` : "none",
                    boxShadow: isDone ? "0 4px 14px rgba(76,175,80,0.4)" : isCurr ? "0 4px 14px rgba(41,121,255,0.5)" : "none",
                    animation: isCurr ? "glowPulse 2s infinite" : "none",
                  }}
                >
                  {step.icon}
                </div>
                {!isLast && (
                  <div style={{ width:2, flex:1, marginTop:4, background: isDone ? `linear-gradient(180deg,#4CAF50,${C.blue})` : C.border }} />
                )}
              </div>

              {/* Info */}
              <div style={{ flex:1, paddingTop:8 }}>
                <div style={{ fontSize:"0.88rem", fontWeight:800 }}>{step.title}</div>
                <div style={{ fontSize:"0.7rem", color:C.text3, marginTop:3 }}>{step.desc}</div>
                <span
                  style={{
                    display:"inline-block", marginTop:6,
                    fontSize:"0.65rem", fontWeight:700,
                    padding:"2px 10px", borderRadius:20,
                    background: isDone ? "#e8f5e9" : isCurr ? "#e3f2fd" : C.bg,
                    color:       isDone ? "#2E7D32" : isCurr ? C.blueDark  : C.text3,
                  }}
                >
                  {isDone ? "✓ Completed" : isCurr ? "⬆ In Progress" : "🔒 Locked"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>

    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <Card>
        <CardHeader title="📍 Current Stage" />
        <div style={{ padding:"16px 20px 20px", textAlign:"center" }}>
          <div style={{ fontSize:48, marginBottom:10 }}>🏍️</div>
          <div style={{ fontSize:"1.1rem", fontWeight:800, marginBottom:4 }}>Urban Champion</div>
          <div style={{ fontSize:"0.75rem", color:C.text3 }}>Stage 4 of 6</div>
          <div style={{ margin:"16px 0" }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:"0.72rem", marginBottom:6 }}>
              <span>Progress to Metro Master</span>
              <span style={{ fontWeight:700, color:C.blue }}>68%</span>
            </div>
            <ProgressBar pct={68} gradient={`linear-gradient(90deg,${C.blue},#00B0FF)`} height={8} />
          </div>
          <div style={{ fontSize:"0.72rem", color:C.text3 }}>320 XP needed to advance</div>
        </div>
      </Card>

      <Card>
        <CardHeader title="🏅 Unlocked Zones" />
        <div style={{ padding:"16px 20px 20px" }}>
          {[
            ["🏘️","Old City",       "✓ Unlocked",     C.greenDark, 1  ],
            ["🏢","Downtown",       "✓ Unlocked",     C.greenDark, 1  ],
            ["🌆","Metro Zone",     "⬆ In Progress",  C.orange,    1  ],
            ["🌃","Night District", "🔒 Locked",       C.text3,     0.5],
          ].map(([ic, name, st, color, op]) => (
            <div key={name} style={{ display:"flex", alignItems:"center", gap:10, padding:8, background:C.bg, borderRadius:10, marginBottom:8, opacity:op }}>
              <span style={{ fontSize:18 }}>{ic}</span>
              <span style={{ fontSize:"0.8rem", fontWeight:600 }}>{name}</span>
              <span style={{ marginLeft:"auto", fontSize:"0.65rem", fontWeight:700, color }}>{st}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </div>
);

export default CareerJourney;
