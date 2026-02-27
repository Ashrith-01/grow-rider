import React from "react";
import { C, SKIN_REWARDS, REAL_REWARDS } from "../constants";

const RewardStore = ({ coins, onSpend }) => {
  const RewardCard = ({ r }) => (
    <div
      className="reward-card-hover card-hover"
      style={{ background:"#fff", borderRadius:20, boxShadow:"0 4px 24px rgba(41,121,255,0.09)", border:`1.5px solid ${C.border}`, overflow:"hidden", cursor:"pointer" }}
    >
      <div style={{ height:80, display:"flex", alignItems:"center", justifyContent:"center", fontSize:40, background:"linear-gradient(135deg,#e8f0fe,#dbeafe)" }}>
        {r.icon}
      </div>
      <div style={{ padding:"14px 16px" }}>
        <div style={{ fontSize:"0.85rem", fontWeight:800 }}>{r.name}</div>
        <div style={{ fontSize:"0.68rem", color:C.text3, marginTop:3 }}>{r.desc}</div>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:12 }}>
          <div style={{ fontSize:"0.8rem", fontWeight:800, color:C.purple }}>🪙 {r.cost.toLocaleString()}</div>
          <button
            className="redeem-hover"
            disabled={coins < r.cost}
            onClick={() => onSpend(r.name, r.cost)}
            style={{
              padding:"6px 14px", border:"none", borderRadius:8,
              background: coins >= r.cost ? `linear-gradient(135deg,${C.purple},#B388FF)` : "#eee",
              color:       coins >= r.cost ? "#fff" : C.text3,
              fontSize:"0.72rem", fontWeight:700,
              cursor: coins >= r.cost ? "pointer" : "not-allowed",
              transition:"transform 0.2s",
              fontFamily:"'Sora',sans-serif",
            }}
          >
            {coins >= r.cost ? "Redeem" : "Need more"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Balance hero */}
      <div style={{ background:`linear-gradient(135deg,#4A148C,#6A1B9A)`, borderRadius:20, padding:"20px 24px", marginBottom:24, display:"flex", alignItems:"center", gap:16, color:"#fff" }}>
        <div style={{ fontSize:48 }}>🪙</div>
        <div>
          <div style={{ fontSize:"0.75rem", fontWeight:600, opacity:0.8 }}>Your Balance</div>
          <div style={{ fontSize:"2rem", fontWeight:900, color:C.yellow }}>{coins.toLocaleString()} Coins</div>
          <div style={{ fontSize:"0.72rem", opacity:0.7 }}>Earned from deliveries, challenges & streaks</div>
        </div>
        <div style={{ marginLeft:"auto", textAlign:"right" }}>
          <div style={{ fontSize:"0.65rem", opacity:0.7 }}>This month</div>
          <div style={{ fontSize:"1.2rem", fontWeight:800, color:C.yellow }}>+850</div>
        </div>
      </div>

      <h3 style={{ fontSize:"0.78rem", fontWeight:700, color:C.text2, textTransform:"uppercase", letterSpacing:1, marginBottom:14 }}>🎮 Avatar &amp; Skins</h3>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16, marginBottom:28 }}>
        {SKIN_REWARDS.map((r) => <RewardCard key={r.name} r={r} />)}
      </div>

      <h3 style={{ fontSize:"0.78rem", fontWeight:700, color:C.text2, textTransform:"uppercase", letterSpacing:1, marginBottom:14 }}>💰 Real-World Rewards</h3>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16 }}>
        {REAL_REWARDS.map((r) => <RewardCard key={r.name} r={r} />)}
      </div>
    </div>
  );
};

export default RewardStore;
