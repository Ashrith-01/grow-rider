import React from "react";
import { C } from "../constants";

// ─── CARD ──────────────────────────────────────────────────────────────────
export const Card = ({ children, style = {}, className = "" }) => (
  <div
    className={`card-hover ${className}`}
    style={{
      background: C.white,
      borderRadius: 20,
      boxShadow: "0 4px 24px rgba(41,121,255,0.09),0 1px 4px rgba(0,0,0,0.05)",
      border: "1px solid rgba(41,121,255,0.04)",
      overflow: "hidden",
      ...style,
    }}
  >
    {children}
  </div>
);

// ─── CARD HEADER ──────────────────────────────────────────────────────────
export const CardHeader = ({ title, badge, badgeColor }) => (
  <div
    style={{
      padding: "18px 20px 0",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    <div
      style={{
        fontSize: "0.72rem",
        fontWeight: 700,
        color: C.text2,
        textTransform: "uppercase",
        letterSpacing: "1px",
      }}
    >
      {title}
    </div>
    {badge && (
      <span
        style={{
          fontSize: "0.65rem",
          fontWeight: 700,
          padding: "3px 10px",
          borderRadius: 20,
          background: badgeColor ? badgeColor : "rgba(41,121,255,0.1)",
          color: badgeColor ? "#fff" : C.blue,
        }}
      >
        {badge}
      </span>
    )}
  </div>
);

// ─── STAT CARD ────────────────────────────────────────────────────────────
export const StatCard = ({ icon, value, label, trend, color, gradient }) => (
  <div
    className="card-hover"
    style={{
      background: C.white,
      borderRadius: 20,
      padding: 20,
      boxShadow: "0 4px 24px rgba(41,121,255,0.09)",
      border: "1px solid rgba(41,121,255,0.04)",
      position: "relative",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: 3,
        background: gradient,
      }}
    />
    <div style={{ fontSize: 28, marginBottom: 12 }}>{icon}</div>
    <div style={{ fontSize: "1.9rem", fontWeight: 900, letterSpacing: "-1px", lineHeight: 1, color }}>
      {value}
    </div>
    <div style={{ fontSize: "0.72rem", color: C.text2, fontWeight: 600, marginTop: 4 }}>{label}</div>
    <div style={{ fontSize: "0.68rem", fontWeight: 700, color: C.greenDark, marginTop: 6 }}>↑ {trend}</div>
  </div>
);

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────
export const ProgressBar = ({ pct, gradient, height = 6 }) => (
  <div style={{ height, background: C.bg, borderRadius: height / 2 }}>
    <div
      style={{
        height,
        borderRadius: height / 2,
        width: `${pct}%`,
        background: gradient,
        transition: "width 1.2s ease",
      }}
    />
  </div>
);

// ─── TOAST ────────────────────────────────────────────────────────────────
export const Toast = ({ msg, type, visible }) => {
  if (!visible) return null;
  const bg = { success: C.greenDark, error: C.red, info: C.blue }[type] || C.text;
  return (
    <div
      style={{
        position: "fixed",
        bottom: 28, right: 28,
        background: bg,
        color: "#fff",
        borderRadius: 14,
        padding: "14px 20px",
        fontSize: "0.82rem",
        fontWeight: 600,
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        zIndex: 9999,
        maxWidth: 320,
        animation: "slideInRight 0.3s ease",
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      {msg}
    </div>
  );
};

// ─── TOGGLE SWITCH ────────────────────────────────────────────────────────
export const ToggleSwitch = ({ on, onToggle }) => (
  <div
    onClick={onToggle}
    style={{
      width: 42, height: 24,
      background: on ? C.blue : "#dde",
      borderRadius: 12,
      position: "relative",
      cursor: "pointer",
      transition: "background 0.2s",
      flexShrink: 0,
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 3,
        left: on ? 21 : 3,
        width: 18, height: 18,
        borderRadius: "50%",
        background: "#fff",
        boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
        transition: "left 0.2s",
      }}
    />
  </div>
);
