import React from "react";
import { C } from "../constants";

const Header = ({ title, user, onLogout, onNotif }) => (
  <header
    style={{
      height: 64,
      background: C.white,
      borderBottom: `1px solid ${C.border}`,
      display: "flex", alignItems: "center",
      padding: "0 28px", gap: 16,
      position: "sticky", top: 0, zIndex: 50,
      boxShadow: "0 2px 12px rgba(41,121,255,0.05)",
    }}
  >
    <div style={{ flex: 1, fontSize: "1.1rem", fontWeight: 800 }}>{title}</div>

    {/* Search */}
    <div
      style={{
        display: "flex", alignItems: "center", gap: 8,
        background: C.bg, border: `1px solid ${C.border}`,
        borderRadius: 10, padding: "8px 14px",
      }}
    >
      <span>🔍</span>
      <input
        placeholder="Search…"
        style={{
          border: "none", background: "transparent", outline: "none",
          fontSize: "0.8rem", color: C.text, width: 140,
          fontFamily: "'Sora', sans-serif",
        }}
      />
    </div>

    {/* Bell */}
    <div
      onClick={onNotif}
      style={{
        width: 38, height: 38, borderRadius: 10,
        background: C.bg, border: `1px solid ${C.border}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18, cursor: "pointer", position: "relative",
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(41,121,255,0.08)"; e.currentTarget.style.borderColor = C.blue; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = C.bg; e.currentTarget.style.borderColor = C.border; }}
    >
      🔔
      <span
        style={{
          position: "absolute", top: 6, right: 6,
          width: 8, height: 8, borderRadius: "50%",
          background: C.red, border: `2px solid ${C.white}`,
        }}
      />
    </div>

    {/* Logout */}
    <div
      onClick={onLogout}
      title="Logout"
      style={{
        width: 38, height: 38, borderRadius: 10,
        background: C.bg, border: `1px solid ${C.border}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18, cursor: "pointer", transition: "all 0.2s",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,23,68,0.08)"; e.currentTarget.style.borderColor = C.red; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = C.bg; e.currentTarget.style.borderColor = C.border; }}
    >
      🚪
    </div>

    {/* Avatar */}
    <div
      style={{
        width: 38, height: 38, borderRadius: "50%",
        background: "linear-gradient(135deg,#e8f0fe,#dbeafe)",
        border: `2px solid ${C.border}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 22,
      }}
    >
      {user.avatar}
    </div>
  </header>
);

export default Header;
