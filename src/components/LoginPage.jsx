import React, { useState } from "react";
import { C, AVATARS } from "../constants";

const LoginPage = ({ onLogin, onSwitch }) => {
  const [avatar, setAvatar]       = useState("🏍️");
  const [username, setUsername]   = useState("");
  const [password, setPassword]   = useState("");
  const [error, setError]         = useState("");

  const handleLogin = () => {
    if (!username.trim() || !password) {
      setError("⚠️ Please enter your rider name and password to continue.");
      return;
    }
    setError("");
    onLogin({ username: username.trim(), password, avatar });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(145deg,#e8f0fe 0%,#dbeafe 40%,#f0f4ff 100%)",
        position: "relative",
        overflow: "hidden",
        padding: 20,
      }}
    >
      {/* Decorative blobs */}
      <div style={{ position:"absolute", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle,rgba(41,121,255,0.12),transparent 70%)", top:-200, right:-100, pointerEvents:"none" }} />
      <div style={{ position:"absolute", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,230,118,0.08),transparent 70%)", bottom:-100, left:-100, pointerEvents:"none" }} />

      <div
        style={{
          background: C.white,
          borderRadius: 28,
          boxShadow: "0 8px 40px rgba(41,121,255,0.13),0 0 0 1px rgba(41,121,255,0.06)",
          padding: "40px 36px",
          width: "100%",
          maxWidth: 440,
          position: "relative",
          zIndex: 1,
          animation: "slideUp 0.5s ease",
        }}
      >
        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:32, justifyContent:"center" }}>
          <div
            style={{
              width: 52, height: 52,
              background: `linear-gradient(135deg,${C.blue},#00B0FF)`,
              borderRadius: 16,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 26,
              boxShadow: "0 4px 16px rgba(41,121,255,0.35)",
            }}
          >
            🛵
          </div>
          <div>
            <h1
              style={{
                fontSize: "1.5rem", fontWeight: 900, letterSpacing: "-0.5px",
                background: `linear-gradient(135deg,${C.navy},${C.blue})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              GROW RIDER
            </h1>
            <p style={{ fontSize:"0.65rem", fontWeight:600, letterSpacing:"2.5px", color:C.text3, textTransform:"uppercase", marginTop:1 }}>
              Performance Unlocked
            </p>
          </div>
        </div>

        {/* Avatar selection */}
        <p style={{ fontSize:"0.75rem", fontWeight:700, color:C.text2, marginBottom:12, textAlign:"center" }}>
          Choose Your Rider Avatar
        </p>
        <div style={{ display:"flex", gap:12, justifyContent:"center", marginBottom:28 }}>
          {AVATARS.map((av) => (
            <div
              key={av}
              className="avatar-opt-hover"
              onClick={() => setAvatar(av)}
              style={{
                width: 62, height: 62,
                borderRadius: "50%",
                border: `2.5px solid ${avatar === av ? C.blue : C.border}`,
                background: avatar === av ? "linear-gradient(135deg,#e8f0fe,#dbeafe)" : C.bg,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28,
                cursor: "pointer",
                boxShadow: avatar === av ? "0 0 0 4px rgba(41,121,255,0.15)" : "none",
                transform: avatar === av ? "scale(1.12)" : "scale(1)",
                transition: "all 0.25s ease",
                position: "relative",
              }}
            >
              {av}
              {avatar === av && (
                <div
                  style={{
                    position: "absolute", bottom: -2, right: -2,
                    width: 18, height: 18, borderRadius: "50%",
                    background: C.blue, color: "#fff",
                    fontSize: 10,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700,
                  }}
                >
                  ✓
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Rider Name input */}
        <div style={{ marginBottom: 6 }}>
          <label
            style={{
              fontSize: "0.72rem", fontWeight: 700, color: C.text2,
              display: "block", marginBottom: 8, letterSpacing: "0.3px",
            }}
          >
            Your Rider Name
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            placeholder="Enter your rider name…"
            style={{
              width: "100%",
              padding: "13px 16px",
              border: `1.5px solid ${error ? "#ffaaaa" : C.border}`,
              borderRadius: 12,
              fontSize: "0.88rem",
              color: C.text,
              background: "#f7f9ff",
              fontFamily: "'Sora', sans-serif",
              outline: "none",
              transition: "all 0.25s",
            }}
            onFocus={(e) => { e.target.style.borderColor = C.blue; e.target.style.background = "#fff"; e.target.style.boxShadow = "0 0 0 3px rgba(41,121,255,0.1)"; }}
            onBlur={(e)  => { e.target.style.borderColor = error ? "#ffaaaa" : C.border; e.target.style.background = "#f7f9ff"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        {/* Password input */}
        <div style={{ marginBottom: 6 }}>
          <label
            style={{
              fontSize: "0.72rem", fontWeight: 700, color: C.text2,
              display: "block", marginBottom: 8, letterSpacing: "0.3px",
            }}
          >
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            placeholder="Enter your password…"
            style={{
              width: "100%",
              padding: "13px 16px",
              border: `1.5px solid ${error ? "#ffaaaa" : C.border}`,
              borderRadius: 12,
              fontSize: "0.88rem",
              color: C.text,
              background: "#f7f9ff",
              fontFamily: "'Sora', sans-serif",
              outline: "none",
              transition: "all 0.25s",
            }}
            onFocus={(e) => { e.target.style.borderColor = C.blue; e.target.style.background = "#fff"; e.target.style.boxShadow = "0 0 0 3px rgba(41,121,255,0.1)"; }}
            onBlur={(e)  => { e.target.style.borderColor = error ? "#ffaaaa" : C.border; e.target.style.background = "#f7f9ff"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              background: "#fff0f0", border: "1px solid #ffcccc",
              borderRadius: 8, padding: "8px 12px",
              fontSize: "0.72rem", color: "#cc0000",
              marginBottom: 12, marginTop: 6,
            }}
          >
            {error}
          </div>
        )}

        {/* Spacer */}
        <div style={{ height: 16 }} />

        {/* Biometric (placeholder) */}
        <button
          onClick={() => setError("⚠️ Biometric login not supported – enter password below.")}
          style={{
            width: "100%", padding: 11,
            border: `1.5px dashed ${C.border}`,
            borderRadius: 12, background: "transparent",
            color: C.text2, fontSize: "0.78rem", fontWeight: 600,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            marginBottom: 12, cursor: "pointer",
            transition: "all 0.25s", fontFamily: "'Sora', sans-serif",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.blue; e.currentTarget.style.color = C.blue; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.text2; }}
        >
          👆 Sign in with Biometrics (Touch ID / Face ID)
        </button>

        {/* Sign In */}
        <button
          className="btn-primary-hover"
          onClick={handleLogin}
          style={{
            width: "100%", padding: 14,
            background: `linear-gradient(135deg,${C.blue},#00B0FF)`,
            color: "#fff", border: "none", borderRadius: 12,
            fontSize: "0.9rem", fontWeight: 700,
            boxShadow: "0 4px 20px rgba(41,121,255,0.4)",
            cursor: "pointer", fontFamily: "'Sora', sans-serif",
            transition: "all 0.25s",
          }}
        >
          Sign In →
        </button>

        <p style={{ textAlign: "center", marginTop: 16, fontSize: "0.75rem", color: C.text3 }}>
          New rider?{" "}
          <span style={{ color: C.blue, fontWeight: 700, cursor: "pointer" }} onClick={onSwitch}>Register Here</span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
