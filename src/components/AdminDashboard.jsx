import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { C, TOP_PERFORMERS, LOW_PERFORMERS, ENGAGE_DATA } from "../constants";
import { StatCard, Card, CardHeader, ProgressBar } from "./shared";
import TaskManager from "./TaskManager";

const TOOLTIP_STYLE = {
  contentStyle:{ borderRadius:10, border:`1px solid ${C.border}`, fontSize:"0.72rem", fontFamily:"Sora,sans-serif" },
};

const PerformerRow = ({ p }) => (
  <div style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:`1px solid ${C.bg}` }}>
    <div style={{ width:36, height:36, borderRadius:"50%", background:C.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{p.av}</div>
    <div style={{ flex:1 }}>
      <div style={{ fontSize:"0.82rem", fontWeight:700 }}>{p.name}</div>
      <div style={{ fontSize:"0.62rem", color:C.text3 }}>{p.role}</div>
    </div>
    <div style={{ width:80 }}><ProgressBar pct={p.score} gradient={p.bar} height={6} /></div>
    <div style={{ fontSize:"0.8rem", fontWeight:800, color:p.color, minWidth:36, textAlign:"right" }}>{p.score}%</div>
  </div>
);

const AdminDashboard = () => (
  <div>
    {/* Header banner */}
    <div style={{ background:`linear-gradient(135deg,${C.navy},${C.blueDark})`, borderRadius:20, padding:"24px 28px", marginBottom:24, color:"#fff", display:"flex", alignItems:"center", gap:20 }}>
      <div>
        <div style={{ background:"rgba(255,255,255,0.15)", padding:"3px 12px", borderRadius:20, fontSize:"0.65rem", fontWeight:700, display:"inline-block", marginBottom:6 }}>
          👔 HR Admin View
        </div>
        <div style={{ fontSize:"1.3rem", fontWeight:800 }}>Company Analytics</div>
        <div style={{ fontSize:"0.75rem", color:"rgba(255,255,255,0.7)", marginTop:3 }}>Real-time workforce performance overview</div>
      </div>
      <div style={{ marginLeft:"auto", textAlign:"right" }}>
        <div style={{ fontSize:"0.7rem", opacity:0.7 }}>Last updated</div>
        <div style={{ fontSize:"0.9rem", fontWeight:700 }}>Just now 🟢</div>
      </div>
    </div>

    {/* KPI stats */}
    <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
      <StatCard icon="👥" value="248"   label="Active Riders"    trend="12 this week"            color={C.blue}      gradient={`linear-gradient(90deg,${C.blue},#00B0FF)`}       />
      <StatCard icon="📊" value="94.2%" label="Avg Performance"  trend="2.1% MoM"                color={C.greenDark} gradient={`linear-gradient(90deg,${C.green},#69FF47)`}      />
      <StatCard icon="⭐" value="4.8★"  label="Company Rating"   trend="0.3 this month"          color={C.orange}    gradient={`linear-gradient(90deg,${C.orange},${C.yellow})`} />
      <StatCard icon="🎮" value="87%"   label="Engagement Rate"  trend="5% since gamification"   color={C.purple}    gradient={`linear-gradient(90deg,${C.purple},#B388FF)`}     />
    </div>

    {/* Performers */}
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
      <Card>
        <CardHeader title="🏆 Top Performers" badge="This Month" />
        <div style={{ padding:"16px 20px 20px" }}>
          {TOP_PERFORMERS.map((p) => <PerformerRow key={p.name} p={p} />)}
        </div>
      </Card>
      <Card>
        <CardHeader title="⚠️ Needs Attention" badge="Action Required" badgeColor={C.red} />
        <div style={{ padding:"16px 20px 20px" }}>
          {LOW_PERFORMERS.map((p) => <PerformerRow key={p.name} p={p} />)}
        </div>
      </Card>
    </div>

    {/* Engagement chart */}
    <Card>
      <CardHeader title="📈 8-Week Engagement Trend" />
      <div style={{ padding:"16px 20px 20px" }}>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={ENGAGE_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
            <XAxis dataKey="week" tick={{ fontSize:10, fontFamily:"Sora,sans-serif" }} axisLine={false} tickLine={false} />
            <YAxis domain={[40,100]}  tick={{ fontSize:10, fontFamily:"Sora,sans-serif" }} axisLine={false} tickLine={false} />
            <Tooltip {...TOOLTIP_STYLE} />
            <Bar dataKey="rate" name="Engagement %" fill={C.blue} radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>

    {/* Task manager for admin quick testing */}
    <TaskManager />
  </div>
);

export default AdminDashboard;
