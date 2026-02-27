import React from "react";
import { C, NAV_ITEMS } from "../constants";

const SECTIONS = [...new Set(NAV_ITEMS.map((n) => n.section))];

const Sidebar = ({ activePage, onNavigate, user }) => (
  <nav
    style={{
      width: 240,
      background: C.white,
      borderRight: `1px solid ${C.border}`,
      display: "flex",
      flexDirection: "column",
      position: "fixed",
      top: 0, left: 0, bottom: 0,
      zIndex: 100,
      boxShadow: "2px 0 16px rgba(41,121,255,0.06)",
    }}
  >
    {/* Logo */}
    <div
      style={{
        padding: "24px 20px 16px",
        borderBottom: `1px solid ${C.border}`,
        display: "flex", alignItems: "center", gap: 10,
      }}
    >
      <div
        style={{
          width: 38, height: 38,
          background: `linear-gradient(135deg,${C.blue},#00B0FF)`,
          borderRadius: 11,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18,
        }}
      >
        🛵
      </div>
      <span style={{ fontSize: "0.95rem", fontWeight: 800, letterSpacing: "-0.3px" }}>
        GROW RIDER
      </span>
    </div>

    {/* Nav */}
    <div style={{ flex: 1, padding: "16px 12px", overflowY: "auto" }}>
      {SECTIONS.map((sec) => (
        <div key={sec}>
          <div
            style={{
              fontSize: "0.6rem", fontWeight: 700, color: C.text3,
              letterSpacing: 2, textTransform: "uppercase",
              padding: "12px 8px 6px",
            }}
          >
            {sec}
          </div>
          {NAV_ITEMS.filter((n) => n.section === sec)
              .filter((item) => {
                if (item.id === 'admin' && user.name.toLowerCase() !== 'admin') return false;
                return true;
              })
              .map((item) => {
            const active = activePage === item.id;
            return (
              <div
                key={item.id}
                className={active ? "" : "nav-item-hover"}
                onClick={() => onNavigate(item.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 12px", borderRadius: 12,
                  fontSize: "0.82rem", fontWeight: 600,
                  color: active ? C.blue : C.text2,
                  cursor: "pointer",
                  marginBottom: 2,
                  background: active
                    ? "linear-gradient(135deg,rgba(41,121,255,0.12),rgba(41,121,255,0.06))"
                    : "transparent",
                  position: "relative",
                  transition: "all 0.25s",
                }}
              >
                {active && (
                  <div
                    style={{
                      position: "absolute", left: 0, top: "20%", bottom: "20%",
                      width: 3, borderRadius: "0 3px 3px 0",
                      background: C.blue,
                    }}
                  />
                )}
                <span style={{ fontSize: 18, width: 22, textAlign: "center" }}>{item.icon}</span>
                {item.label}
                {item.badge && (
                  <span
                    style={{
                      marginLeft: "auto",
                      background: C.red, color: "#fff",
                      fontSize: "0.6rem", fontWeight: 800,
                      padding: "2px 7px", borderRadius: 20,
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>

    {/* User */}
    <div
      style={{
        padding: 16,
        borderTop: `1px solid ${C.border}`,
        display: "flex", alignItems: "center", gap: 10,
      }}
    >
      <div
        style={{
          width: 38, height: 38, borderRadius: "50%",
          background: "linear-gradient(135deg,#e8f0fe,#dbeafe)",
          border: `2px solid ${C.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20,
        }}
      >
        {user.avatar}
      </div>
      <div>
        <div style={{ fontSize: "0.8rem", fontWeight: 700 }}>{user.name}</div>
        <div style={{ fontSize: "0.62rem", color: C.text3 }}>🏙️ City Sprinter · Lv.12</div>
      </div>
    </div>
  </nav>
);

export default Sidebar;
