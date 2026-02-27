import React, { useState } from "react";
import { C, LEADER_DATA } from "../constants";
import { Card, ProgressBar } from "./shared";

const PODIUM = [
  { place:2, av:"🛵", name:"Maria K.", xp:"8,420 XP", medal:"🥈", h:38, border:"#B0BEC5", bg:"linear-gradient(180deg,#90A4AE,#607D8B)" },
  { place:1, av:"🏍️", name:"#1 Rider", xp:"9,800 XP", medal:"🥇", h:52, border:"#FFD600", bg:`linear-gradient(180deg,#FFD600,#FFA000)`, crown:true },
  { place:3, av:"🚲", name:"Sam P.",   xp:"7,950 XP", medal:"🥉", h:28, border:"#A1887F", bg:"linear-gradient(180deg,#A1887F,#795548)" },
];

const Leaderboard = () => {
  const [tab, setTab] = useState("weekly");

  return (
    <Card>
      {/* Header */}
      <div style={{ padding:"20px 20px 0", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
        <div style={{ fontSize:"0.72rem", fontWeight:700, color:C.text2, textTransform:"uppercase", letterSpacing:1 }}>🏆 City Rankings</div>
        <div style={{ display:"flex", background:C.bg, borderRadius:10, overflow:"hidden" }}>
          {["weekly","monthly","alltime"].map((t) => (
            <div
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding:"9px 16px", fontSize:"0.78rem", fontWeight:700, cursor:"pointer",
                borderRadius:10,
                background: tab === t ? C.white : "transparent",
                color:       tab === t ? C.blue  : C.text3,
                boxShadow:   tab === t ? "0 2px 8px rgba(0,0,0,0.06)" : "none",
                transition: "all 0.2s",
              }}
            >
              {t === "alltime" ? "All Time" : t.charAt(0).toUpperCase() + t.slice(1)}
            </div>
          ))}
        </div>
      </div>

      {/* Podium */}
      <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"center", gap:12, padding:"28px 20px", background:`linear-gradient(180deg,${C.bg},${C.white})` }}>
        {PODIUM.map((p) => (
          <div key={p.place} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
            {p.crown && <span style={{ fontSize:16, color:C.yellow }}>👑</span>}
            <div style={{ width: p.place===1?68:56, height: p.place===1?68:56, borderRadius:"50%", background:C.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize: p.place===1?32:26, border:`3px solid ${p.border}`, boxShadow: p.place===1?"0 0 0 4px rgba(255,214,0,0.2)":"none" }}>
              {p.av}
            </div>
            <div style={{ fontSize:"0.72rem", fontWeight: p.place===1?900:700, color: p.place===1?C.blue:C.text }}>{p.name}</div>
            <div style={{ fontSize:"0.65rem", color:C.text3 }}>{p.xp}</div>
            <div style={{ width: p.place===1?72:60, height:p.h, borderRadius:"8px 8px 0 0", background:p.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1rem", fontWeight:800, color:"#fff" }}>
              {p.medal}
            </div>
          </div>
        ))}
      </div>

      {/* List */}
      <div style={{ padding:"0 20px 20px" }}>
        {LEADER_DATA[tab].map((r) => (
          <div
            key={r.rank}
            className="leader-row-hover"
            style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", borderRadius:12, marginBottom:8, cursor:"pointer", transition:"background 0.15s" }}
          >
            <div style={{ fontSize:"0.9rem", fontWeight:800, color:C.text2, width:24, textAlign:"center" }}>#{r.rank}</div>
            <div style={{ width:38, height:38, borderRadius:"50%", background:C.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, border:`2px solid ${C.border}`, flexShrink:0 }}>{r.av}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:"0.82rem", fontWeight:700 }}>{r.name}</div>
              <div style={{ fontSize:"0.62rem", color:C.text3 }}>{r.title}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4 }}>
              <div style={{ fontSize:"0.78rem", fontWeight:800, color:C.blue }}>{r.xp.toLocaleString()} XP</div>
              <div style={{ width:60 }}><ProgressBar pct={r.pct} gradient={`linear-gradient(90deg,${C.blue},#00B0FF)`} height={4} /></div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default Leaderboard;
