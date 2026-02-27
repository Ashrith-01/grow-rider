import React, { useState, useEffect } from "react";
import { C } from "../constants";
import { Card, CardHeader, ToggleSwitch } from "./shared";

import { api } from "../api";

const Settings = ({ user, onToast, onLogout }) => {
  const [toggles, setToggles] = useState({
    light:true, dark:false, notifs:true, challenges:true,
    leaderboard:true, rewards:false, location:true, biometric:true,
  });

  // load saved preferences from server when component mounts
  useEffect(() => {
    api.getProfile()
      .then((data) => {
        if (data.preferences) setToggles((p) => ({ ...p, ...data.preferences }));
      })
      .catch(() => {});
  }, []);

  const toggle = (key) => {
    const next = !toggles[key];
    const updated = { ...toggles, [key]: next };
    setToggles(updated);
    // persist
    api
      .updateProfile({ preferences: updated })
      .catch(() => {});
    onToast(`${next ? "✅" : "❌"} Setting updated`, "info");
  };

  const Section = ({ title, items }) => (
    <div style={{ marginBottom:24 }}>
      <div style={{ fontSize:"0.7rem", fontWeight:700, color:C.text3, textTransform:"uppercase", letterSpacing:2, marginBottom:10 }}>
        {title}
      </div>
      <div style={{ background:C.white, borderRadius:20, boxShadow:"0 4px 24px rgba(41,121,255,0.09)", overflow:"hidden" }}>
        {items.map((item, i) => (
          <div
            key={i}
            onClick={
              item.toggle
                ? () => toggle(item.toggle)
                : item.action
                ? item.action
                : item.arrow
                ? () => onToast("🔜 Feature coming soon", "info")
                : undefined
            }
            style={{
              display:"flex", alignItems:"center", gap:14,
              padding:"14px 20px",
              borderBottom: i < items.length - 1 ? `1px solid ${C.bg}` : "none",
              cursor:"pointer", transition:"background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = C.bg)}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <span style={{ fontSize:20, width:28, textAlign:"center" }}>{item.icon}</span>
            <span style={{ fontSize:"0.85rem", fontWeight:600, flex:1, color: item.danger ? C.red : C.text }}>{item.label}</span>
            {item.value  && <span style={{ fontSize:"0.75rem", color:C.text3 }}>{item.value}</span>}
            {item.toggle && <ToggleSwitch on={toggles[item.toggle]} onToggle={() => toggle(item.toggle)} />}
            {item.arrow  && <span style={{ color:C.text3 }}>›</span>}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 0.42fr", gap:20 }}>
      <div>
        <Section title="Appearance" items={[
          { icon:"☀️", label:"Light Mode",  toggle:"light" },
          { icon:"🌙", label:"Dark Mode",   toggle:"dark"  },
          { icon:"🔤", label:"Language",    value:"English (EN)", arrow:true },
        ]} />
        <Section title="Notifications" items={[
          { icon:"🔔", label:"Push Notifications",   toggle:"notifs"      },
          { icon:"⚡", label:"Challenge Alerts",      toggle:"challenges"  },
          { icon:"🏆", label:"Leaderboard Updates",  toggle:"leaderboard" },
          { icon:"🪙", label:"Reward Notifications", toggle:"rewards"     },
        ]} />
        <Section title="Privacy & Security" items={[
          { icon:"📍", label:"Location Services", toggle:"location"  },
          { icon:"👆", label:"Biometric Login",   toggle:"biometric" },
          { icon:"🔒", label:"Privacy Policy",    arrow:true         },
          { icon:"🚪", label:"Sign Out",           danger:true, action:onLogout },
        ]} />
      </div>

      <div>
        {/* Profile card */}
        <div style={{ background:C.white, borderRadius:20, boxShadow:"0 4px 24px rgba(41,121,255,0.09)", padding:28, textAlign:"center", marginBottom:20 }}>
          <div style={{ width:80, height:80, borderRadius:"50%", background:"linear-gradient(135deg,#e8f0fe,#dbeafe)", border:`3px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:42, margin:"0 auto 12px" }}>
            {user.avatar}
          </div>
          <div style={{ fontSize:"1.2rem", fontWeight:800 }}>{user.name}</div>
          <div style={{ fontSize:"0.75rem", color:C.text3, marginTop:3 }}>
            {user.name.toLowerCase().replace(/\s+/g,".")}@growrider.com
          </div>
          <button
            className="edit-btn-hover"
            onClick={() => onToast("Profile editor coming soon!", "info")}
            style={{
              marginTop:14, padding:"9px 24px", borderRadius:10,
              border:`1.5px solid ${C.blue}`, background:"transparent",
              color:C.blue, fontSize:"0.8rem", fontWeight:700,
              cursor:"pointer", transition:"all 0.25s", fontFamily:"'Sora',sans-serif",
            }}
          >
            Edit Profile
          </button>
        </div>

        <Card>
          <CardHeader title="📱 App Info" />
          <div style={{ padding:"16px 20px 20px", fontSize:"0.75rem", color:C.text2 }}>
            {[["Version","2.4.1"],["Build","240227"],["Platform","React App"],["Env","Production"]].map(([k,v]) => (
              <div key={k} style={{ marginBottom:8 }}>{k}: <strong>{v}</strong></div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
