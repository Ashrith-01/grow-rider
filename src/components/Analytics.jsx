import React, { useState, useEffect } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { C, PERFORMANCE_DATA, KPI_DATA, HEAT_VALS } from "../constants";
import { Card, CardHeader } from "./shared";

const TOOLTIP_STYLE = {
  contentStyle: { borderRadius: 10, border: `1px solid ${C.border}`, fontSize: "0.72rem", fontFamily: "Sora, sans-serif" },
};

const Analytics = () => {
  const [liveDelivery, setLiveDelivery] = useState(147);

  useEffect(() => {
    const t = setInterval(() => setLiveDelivery((p) => p + Math.floor(Math.random() * 3)), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      {/* Charts row */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:24 }}>

        {/* Line chart */}
        <Card>
          <CardHeader title="📈 Monthly Performance Growth" />
          <div style={{ padding:"16px 20px 20px" }}>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={PERFORMANCE_DATA}>
                <defs>
                  <linearGradient id="gScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={C.blue}  stopOpacity={0.15} />
                    <stop offset="95%" stopColor={C.blue}  stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="gPunc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={C.green} stopOpacity={0.12} />
                    <stop offset="95%" stopColor={C.green} stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
                <XAxis dataKey="month" tick={{ fontSize:10, fontFamily:"Sora,sans-serif" }} axisLine={false} tickLine={false} />
                <YAxis domain={[60,100]}  tick={{ fontSize:10, fontFamily:"Sora,sans-serif" }} axisLine={false} tickLine={false} />
                <Tooltip {...TOOLTIP_STYLE} />
                <Legend wrapperStyle={{ fontSize:"0.72rem", fontFamily:"Sora,sans-serif" }} />
                <Area type="monotone" dataKey="score"       name="Performance" stroke={C.blue}  strokeWidth={2.5} fill="url(#gScore)" dot={{ r:4, fill:C.blue }}  activeDot={{ r:7 }} />
                <Area type="monotone" dataKey="punctuality" name="Punctuality"  stroke={C.green} strokeWidth={2}   fill="url(#gPunc)"  dot={{ r:3, fill:C.green }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Bar chart */}
        <Card>
          <CardHeader title="📊 KPI Comparison" />
          <div style={{ padding:"16px 20px 20px" }}>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={KPI_DATA} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
                <XAxis dataKey="kpi"     tick={{ fontSize:10, fontFamily:"Sora,sans-serif" }} axisLine={false} tickLine={false} />
                <YAxis domain={[60,105]} tick={{ fontSize:10, fontFamily:"Sora,sans-serif" }} axisLine={false} tickLine={false} />
                <Tooltip {...TOOLTIP_STYLE} />
                <Legend wrapperStyle={{ fontSize:"0.72rem", fontFamily:"Sora,sans-serif" }} />
                <Bar dataKey="current" name="This Month" fill={C.blue}           radius={[6,6,0,0]} />
                <Bar dataKey="prev"    name="Last Month"  fill="rgba(0,0,0,0.08)" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Heatmap + KPIs */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 0.42fr", gap:20 }}>

        {/* Heatmap */}
        <Card>
          <CardHeader title="🗓️ Performance Heatmap · November 2025" />
          <div style={{ padding:"16px 20px 20px" }}>
            <div style={{ display:"flex", justifyContent:"space-around", marginBottom:8 }}>
              {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => (
                <span key={d} style={{ fontSize:"0.65rem", color:C.text3, fontWeight:600 }}>{d}</span>
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4 }}>
              {HEAT_VALS.map((v, i) => {
                const bg = ["#e8f0fe","#90CAF9","#42A5F5","#1E88E5","#1565C0"][v];
                return (
                  <div
                    key={i}
                    title={`Day ${i+1}: Performance Level ${v}`}
                    style={{ aspectRatio:1, borderRadius:4, background:bg, cursor:"pointer", transition:"transform 0.15s" }}
                    onMouseEnter={(e) => (e.target.style.transform = "scale(1.3)")}
                    onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                  />
                );
              })}
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:10 }}>
              <span style={{ fontSize:"0.65rem", color:C.text3, fontWeight:600 }}>Low</span>
              {["#e8f0fe","#90CAF9","#42A5F5","#1E88E5","#1565C0"].map((c,i) => (
                <div key={i} style={{ width:14, height:14, borderRadius:3, background:c }} />
              ))}
              <span style={{ fontSize:"0.65rem", color:C.text3, fontWeight:600 }}>High</span>
            </div>
          </div>
        </Card>

        {/* Live KPIs */}
        <Card>
          <CardHeader title="⚡ Live KPIs" />
          <div style={{ padding:"16px 20px 20px" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {[
                ["94%",         C.blue,      "Productivity"],
                ["98%",         C.greenDark, "Punctuality"],
                ["4.9",         C.orange,    "Rating"],
                [liveDelivery,  C.purple,    "Deliveries"],
              ].map(([val, color, lbl]) => (
                <div
                  key={lbl}
                  style={{ background:C.bg, borderRadius:12, padding:12, textAlign:"center", border:`1.5px solid ${C.border}`, transition:"border-color 0.25s", cursor:"default" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = C.blue)}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = C.border)}
                >
                  <div style={{ fontSize:"1.3rem", fontWeight:900, color }}>{val}</div>
                  <div style={{ fontSize:"0.6rem", color:C.text3, fontWeight:600, marginTop:2 }}>{lbl}</div>
                  <div style={{ fontSize:"0.65rem", fontWeight:700, color:C.greenDark, marginTop:3 }}>↑ Live</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop:16, fontSize:"0.68rem", color:C.text3, textAlign:"center" }}>
              🟢 Updating every 5 seconds
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
