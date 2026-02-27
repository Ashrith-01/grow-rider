import React, { useState } from "react";
import { C } from "../constants";
import { Card, CardHeader } from "./shared";

const EMOJIS = [["😡","Awful"],["😐","Meh"],["🙂","Good"],["🤩","Amazing"]];
const STAR_LABELS = ["","Awful – 1.0","Poor – 2.0","Okay – 3.0","Good – 4.0","Excellent – 5.0"];

const Feedback = ({ onToast }) => {
  const [stars, setStars] = useState(5);
  const [emoji, setEmoji] = useState(3);

  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>

      {/* Left */}
      <Card>
        <CardHeader title="😊 Customer Satisfaction" badge="Latest Review" />
        <div style={{ padding:"16px 20px 20px" }}>
          <div style={{ textAlign:"center", marginBottom:8, fontSize:"0.8rem", color:C.text2 }}>
            Delivery #8821 · Rated by Priya M.
          </div>

          {/* Stars */}
          <div style={{ display:"flex", gap:6, justifyContent:"center", marginBottom:6 }}>
            {[1,2,3,4,5].map((n) => (
              <span
                key={n}
                className="star-hover"
                onClick={() => setStars(n)}
                style={{ fontSize:32, cursor:"pointer", filter: n <= stars ? "none" : "grayscale(1) opacity(0.3)", transition:"all 0.15s" }}
              >
                ⭐
              </span>
            ))}
          </div>
          <div style={{ textAlign:"center", fontSize:"0.85rem", fontWeight:700, marginBottom:16 }}>
            {STAR_LABELS[stars]} / 5.0
          </div>

          {/* Emojis */}
          <div style={{ display:"flex", justifyContent:"space-around" }}>
            {EMOJIS.map(([face, label], i) => (
              <div
                key={i}
                className="emoji-opt-hover"
                onClick={() => { setEmoji(i); onToast(`Feedback: ${label} ${face}`, "info"); }}
                style={{
                  display:"flex", flexDirection:"column", alignItems:"center", gap:5,
                  cursor:"pointer", padding:10,
                  background: emoji === i ? "rgba(41,121,255,0.1)" : "transparent",
                  borderRadius:12,
                  transition:"all 0.2s",
                }}
              >
                <span style={{ fontSize:32, display:"block", transform: emoji === i ? "scale(1.2)" : "scale(1)", transition:"transform 0.2s" }}>{face}</span>
                <span style={{ fontSize:"0.65rem", fontWeight:600, color:C.text3 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Right */}
      <Card>
        <CardHeader title="📊 Satisfaction Meter" />
        <div style={{ padding:"16px 20px 20px" }}>
          <div style={{ fontSize:"0.78rem", color:C.text2, marginBottom:8 }}>Overall Satisfaction Score</div>
          <div style={{ height:14, background:C.bg, borderRadius:7, overflow:"hidden" }}>
            <div style={{ height:14, borderRadius:7, width:`${stars * 20}%`, background:`linear-gradient(90deg,${C.red},${C.orange},${C.yellow},${C.green})`, transition:"width 0.8s ease" }} />
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:"0.65rem", color:C.text3, marginTop:5 }}>
            <span>Poor</span><span>Average</span><span>Excellent</span>
          </div>
          <div style={{ textAlign:"center", marginTop:16, fontSize:"1.5rem", fontWeight:900, color:C.greenDark }}>
            {stars * 20}%
          </div>
          <div style={{ textAlign:"center", fontSize:"0.72rem", color:C.text3 }}>
            Based on 247 reviews this month
          </div>

          <div style={{ marginTop:20, background:"linear-gradient(135deg,#e8f5e9,#f0fff4)", borderRadius:12, padding:12, borderLeft:`3px solid ${C.green}` }}>
            <div style={{ fontSize:"0.75rem", fontWeight:700, color:"#2E7D32" }}>💬 Latest Comment</div>
            <div style={{ fontSize:"0.72rem", color:"#1B5E20", marginTop:4, fontStyle:"italic" }}>
              "Super fast delivery, very polite! Arrived 5 mins early. Highly recommended! 🙌"
            </div>
            <div style={{ fontSize:"0.62rem", color:C.text3, marginTop:4 }}>
              — Priya M. · Today 3:42 PM · +20 XP earned
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Feedback;
