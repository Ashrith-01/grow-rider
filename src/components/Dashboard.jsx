import React, { useState, useEffect } from "react";
import { C, WEATHERS } from "../constants";
import { Card, CardHeader, StatCard, ProgressBar } from "./shared";

const Dashboard = ({ user, onToast }) => {
  // metric states
  const [deliveries, setDeliveries] = useState(147);
  const [weather, setWeather]       = useState(WEATHERS[0]);
  const [wi, setWi]                 = useState(0);
  // no manual editor toggle; CSV upload only

  const [challenges, setChallenges] = useState([
    { icon:"📦", name:"Complete 15 Deliveries",   desc:"11 / 15 completed",       pct:73,  gradient:`linear-gradient(90deg,${C.blue},#00B0FF)`,      reward:"+50 XP"  },
    { icon:"⭐", name:"Achieve 4.8+ Rating",       desc:"Current: 4.9 ★",          pct:100, gradient:`linear-gradient(90deg,${C.yellow},${C.orange})`, done:true        },
    { icon:"⏱️", name:"Zero Late Deliveries",      desc:"0 late today · Keep it up!",pct:100,gradient:`linear-gradient(90deg,${C.green},#69FF47)`,     done:true        },
    { icon:"🔥", name:"Maintain 14-Day Streak",    desc:"Day 14 of 14 · Legendary!",pct:100,gradient:`linear-gradient(90deg,${C.purple},#B388FF)`,    reward:"+100 XP" },
  ]);

  const [scores, setScores] = useState([
    { label:"Productivity",    pct:94,  color:C.blue,      grad:`linear-gradient(90deg,${C.blue},#00B0FF)`,       display:"94%"    },
    { label:"Punctuality",     pct:98,  color:C.greenDark, grad:`linear-gradient(90deg,${C.green},#69FF47)`,      display:"98%"    },
    { label:"Customer Rating", pct:98,  color:C.orange,    grad:`linear-gradient(90deg,${C.orange},${C.yellow})`, display:"4.9 ★"  },
    { label:"Earnings",        pct:82,  color:C.purple,    grad:`linear-gradient(90deg,${C.purple},#B388FF)`,     display:"₹1,240" },
  ]);

  // no automatic updates; user must edit values manually
  useEffect(() => {
    // intentionally left empty
  }, []);

  // handleField no longer needed

  return (
    <div>
      {/* CSV uploader */}
      <div style={{ background: C.bg, padding: 12, borderRadius: 12, marginBottom: 20 }}>
          <div style={{ marginBottom: 8 }}>
            <label style={{fontSize:"0.85rem", fontWeight:600}}>Load from CSV: </label>
            <span style={{fontSize:"0.75rem", color:C.text3, marginLeft:8}}>(format: deliveries,N; weather,index; challenge1,desc; score-Label,percent)</span>
            <input type="file" accept=".csv" onChange={(e)=>{
              const file = e.target.files[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => {
                const text = reader.result;
                const lines = text.split(/\r?\n/).filter(l=>l.trim());
                lines.forEach((ln)=>{
                  const [key, ...rest] = ln.split(",");
                  const val = rest.join(",").trim();
                  switch(key.trim().toLowerCase()){
                    case "deliveries": setDeliveries(parseInt(val,10)||0); break;
                    case "weather": {
                      const idx = parseInt(val,10);
                      if(!isNaN(idx) && WEATHERS[idx]){ setWi(idx); setWeather(WEATHERS[idx]); }
                    } break;
                    default: {
                      if(key.startsWith("challenge")){
                        const i = parseInt(key.replace(/[^0-9]/g,"")||"0",10)-1;
                        setChallenges((prev)=>{
                          const arr=[...prev];
                          if(arr[i]) arr[i].desc = val;
                          return arr;
                        });
                      } else if(key.startsWith("score-")){
                        const label = key.slice(6);
                        setScores((prev)=>{
                          const arr=[...prev];
                          const item = arr.find((s)=>s.label.toLowerCase()===label.toLowerCase());
                          if(item) { item.pct=parseInt(val,10)||item.pct; item.display = item.pct + (item.label==="Customer Rating"?" ★": item.label==="Earnings"?"":"%"); }
                          return arr;
                        });
                      }
                    }
                  }
                });
              };
              reader.readAsText(file);
            }} style={{fontSize:"0.85rem"}} />
          </div>
        </div>

      {/* ── Hero Banner ────────────────────────────────────────────── */}
      <div
        style={{
          background: `linear-gradient(135deg,${C.blue} 0%,${C.blueDark} 60%,${C.navy} 100%)`,
          borderRadius: 20, padding: 28, marginBottom: 24,
          position: "relative", overflow: "hidden",
          boxShadow: "0 8px 32px rgba(41,121,255,0.35)",
        }}
      >
        <div style={{ position:"absolute", right:-10, bottom:-20, fontSize:120, opacity:0.1 }}>🏙️</div>
        <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,0.02) 0,rgba(255,255,255,0.02) 1px,transparent 1px,transparent 20px)" }} />

        <div style={{ position:"relative", zIndex:1 }}>
          {/* Top row */}
          <div style={{ display:"flex", alignItems:"flex-start", gap:16, marginBottom:20 }}>
            <div style={{ width:64, height:64, borderRadius:"50%", background:"rgba(255,255,255,0.2)", border:"2.5px solid rgba(255,255,255,0.4)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:32, flexShrink:0 }}>
              {user.avatar}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:"0.72rem", color:"rgba(255,255,255,0.7)" }}>Good afternoon,</div>
              <div style={{ fontSize:"1.4rem", fontWeight:800, color:"#fff", margin:"2px 0" }}>{user.name}</div>
              <div style={{ fontSize:"0.78rem", color:"rgba(255,255,255,0.8)" }}>🏙️ City Sprinter</div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginTop:6 }}>
                {[["LVL 12", C.orange, "0 2px 8px rgba(255,109,0,0.4)"], ["🔥 14 Day Streak","rgba(255,255,255,0.2)","none"], ["Urban Elite","rgba(0,230,118,0.2)","none"]].map(([t,bg,sh]) => (
                  <span key={t} style={{ padding:"3px 10px", borderRadius:20, fontSize:"0.65rem", fontWeight:700, background:bg, color:"#fff", boxShadow:sh }}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* XP Bar */}
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
            <span style={{ fontSize:"0.7rem", color:"rgba(255,255,255,0.8)", fontWeight:600, minWidth:90 }}>XP Progress</span>
            <div style={{ flex:1, height:8, borderRadius:4, background:"rgba(255,255,255,0.2)" }}>
              <div style={{ width:"68%", height:8, borderRadius:4, background:`linear-gradient(90deg,${C.green},#69FF47)`, boxShadow:"0 0 10px rgba(0,230,118,0.5)" }} />
            </div>
            <span style={{ fontSize:"0.7rem", color:"#fff", fontWeight:700, minWidth:90, textAlign:"right" }}>6,800 / 10,000</span>
          </div>

          {/* Weather */}
          <div style={{ display:"flex", alignItems:"center", gap:10, background:"rgba(255,255,255,0.12)", borderRadius:12, padding:"10px 14px" }}>
            <span style={{ fontSize:24 }}>{weather.icon}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:"0.8rem", fontWeight:700, color:"#fff" }}>{weather.cond}</div>
              <div style={{ fontSize:"0.65rem", color:"rgba(255,255,255,0.7)" }}>{weather.bonus}</div>
            </div>
            <div style={{ fontSize:"0.85rem", fontWeight:800, color:C.green }}>{weather.xp}</div>
          </div>
        </div>
      </div>

      {/* ── Stats ──────────────────────────────────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
        <StatCard icon="📦" value={deliveries}  label="Deliveries Today"  trend="12% from yesterday" color={C.blue}      gradient={`linear-gradient(90deg,${C.blue},#00B0FF)`}       />
        <StatCard icon="⭐" value="4.9"          label="Avg Rating"        trend="0.2 this week"      color={C.greenDark}  gradient={`linear-gradient(90deg,${C.green},#69FF47)`}      />
        <StatCard icon="⏱️" value="98%"          label="On-Time Rate"      trend="3% this month"      color={C.orange}     gradient={`linear-gradient(90deg,${C.orange},${C.yellow})`} />
        <StatCard icon="🪙" value="3,500"        label="Rider Coins"       trend="450 earned today"   color={C.purple}     gradient={`linear-gradient(90deg,${C.purple},#B388FF)`}     />
      </div>

      {/* ── Two columns ────────────────────────────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 0.42fr", gap:20 }}>

        {/* Left */}
        <div style={{ display:"flex", flexDirection:"column", gap:20 }}>

          {/* Challenges */}
          <Card>
            <CardHeader title="⚡ Daily Challenges" badge="3 Active" />
            <div style={{ padding:"16px 20px 20px" }}>
              {challenges.map((c, i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 0", borderBottom: i < challenges.length - 1 ? `1px solid ${C.bg}` : "none" }}>
                  <div style={{ width:36, height:36, background:C.bg, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{c.icon}</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:"0.82rem", fontWeight:700 }}>{c.name}</div>
                    <div style={{ fontSize:"0.65rem", color:C.text3, marginTop:2 }}>{c.desc}</div>
                    <div style={{ marginTop:6 }}><ProgressBar pct={c.pct} gradient={c.gradient} height={5} /></div>
                  </div>
                  <div style={{ fontSize:"0.72rem", fontWeight:800, color: c.done ? C.greenDark : C.blue, whiteSpace:"nowrap" }}>
                    {c.done ? "✓ Done" : c.reward}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* AI tip */}
          <div style={{ background:"linear-gradient(135deg,#e8f0fe,#f0f4ff)", border:`1.5px solid rgba(41,121,255,0.15)`, borderRadius:20, padding:"16px 20px", display:"flex", gap:12 }}>
            <span style={{ fontSize:24, flexShrink:0 }}>🤖</span>
            <div style={{ fontSize:"0.8rem", lineHeight:1.6 }}>
              <strong style={{ color:C.blue }}>AI Performance Tip:</strong> You're 4 deliveries away from unlocking the{" "}
              <strong style={{ color:C.blue }}>"Speed Demon"</strong> badge! Peak demand hits at 6 PM — you're in the top 5% of riders this week! 🚀
            </div>
          </div>

          {/* Scores */}
          <Card>
            <CardHeader title="📊 Score Breakdown" badge="This Week" />
            <div style={{ padding:"16px 20px 20px" }}>
              {scores.map((s, i) => (
                <div key={i} style={{ marginBottom: i < scores.length - 1 ? 14 : 0 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                    <span style={{ fontSize:"0.78rem", fontWeight:600 }}>{s.label}</span>
                    <span style={{ fontSize:"0.78rem", fontWeight:800, color:s.color }}>{s.display}</span>
                  </div>
                  <ProgressBar pct={s.pct} gradient={s.grad} height={8} />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right */}
        <div style={{ display:"flex", flexDirection:"column", gap:20 }}>

          {/* Badges */}
          <Card>
            <CardHeader title="🏆 Badges" />
            <div style={{ padding:"16px 20px 20px" }}>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:8 }}>
                {["🌟","🔥","⚡","🥇","🎯"].map((b) => (
                  <div key={b} className="badge-hover" style={{ aspectRatio:1, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, background:"linear-gradient(135deg,#fffde7,#fff8e1)", boxShadow:"0 2px 8px rgba(255,214,0,0.25)", cursor:"pointer", transition:"transform 0.2s" }}>{b}</div>
                ))}
                {["👑","💎","🚀","🏅","🎖️"].map((b) => (
                  <div key={b} style={{ aspectRatio:1, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, background:C.bg, filter:"grayscale(1)", opacity:0.4 }}>{b}</div>
                ))}
              </div>
            </div>
          </Card>

          {/* Live Tracker */}
          <Card>
            <CardHeader title="📍 Live Tracker" />
            <div style={{ padding:"16px 20px 20px" }}>
              <div style={{ background:"linear-gradient(135deg,#c8d8ff,#dbe8ff)", borderRadius:12, height:100, position:"relative", overflow:"hidden" }}>
                <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:48, opacity:0.12 }}>🏙️</div>
                <div style={{ position:"absolute", top:"50%", left:0, right:0, height:2, background:"rgba(41,121,255,0.5)", transform:"translateY(-50%) rotate(-5deg)" }} />
                <div style={{ position:"absolute", top:"50%", left:"45%", transform:"translate(-50%,-50%)" }}>
                  <div style={{ width:14, height:14, borderRadius:"50%", background:C.blue, animation:"mapPulse 2s infinite" }} />
                </div>
              </div>
              <div style={{ marginTop:10, fontSize:"0.72rem", color:C.text2 }}>
                📍 <strong>Sector 12, Hyderabad</strong> · Route: Active
              </div>
              <div style={{ display:"flex", gap:10, marginTop:12 }}>
                <button className="fab-hover" onClick={() => onToast("🚨 Emergency alert sent!","error")} style={{ flex:1, padding:10, borderRadius:12, border:"none", background:`linear-gradient(135deg,${C.red},${C.orange})`, color:"#fff", fontSize:"0.78rem", fontWeight:700, cursor:"pointer", transition:"all 0.25s", fontFamily:"'Sora',sans-serif" }}>
                  🚨 Emergency
                </button>
                <button className="fab-hover" onClick={() => onToast("📝 Complaint Box opened","info")} style={{ flex:1, padding:10, borderRadius:12, border:`1.5px solid ${C.border}`, background:C.bg, color:C.blue, fontSize:"0.78rem", fontWeight:700, cursor:"pointer", transition:"all 0.25s", fontFamily:"'Sora',sans-serif" }}>
                  📝 Complaint
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
