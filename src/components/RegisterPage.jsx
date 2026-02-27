import React, { useState } from "react";
import { C, AVATARS } from "../constants";

const RegisterPage = ({ onRegister, onSwitch }) => {
  const [avatar, setAvatar]       = useState("🏍️");
  const [username, setUsername]   = useState("");
  const [password, setPassword]   = useState("");
  const [confirm, setConfirm]     = useState("");
  const [error, setError]         = useState("");

  const handleRegister = () => {
    if (!username.trim() || !password) {
      setError("⚠️ Enter a username and password.");
      return;
    }
    if (password !== confirm) {
      setError("⚠️ Passwords don’t match.");
      return;
    }
    setError("");
    onRegister({ username: username.trim(), password, avatar });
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
      {/* reuse same style as login page but with register fields */}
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
        <h2 style={{ textAlign: "center", marginBottom: 24 }}>Create a New Rider</h2>
        {/* Avatar selection */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 28 }}>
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

        {/* Username */}
        <div style={{ marginBottom: 6 }}>
          <label
            style={{
              fontSize: "0.72rem", fontWeight: 700, color: C.text2,
              display: "block", marginBottom: 8, letterSpacing: "0.3px",
            }}
          >
            Rider Name
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setError(""); }}
            placeholder="username…"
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
          />
        </div>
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
            onKeyDown={(e) => e.key === "Enter" && handleRegister()}
            placeholder="password…"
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
          />
        </div>
        <div style={{ marginBottom: 6 }}>
          <label
            style={{
              fontSize: "0.72rem", fontWeight: 700, color: C.text2,
              display: "block", marginBottom: 8, letterSpacing: "0.3px",
            }}
          >
            Confirm Password
          </label>
          <input
            type="password"
            value={confirm}
            onChange={(e) => { setConfirm(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handleRegister()}
            placeholder="confirm…"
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

        <button
          className="btn-primary-hover"
          onClick={handleRegister}
          style={{
            width: "100%", padding: 14,
            background: `linear-gradient(135deg,${C.blue},#00B0FF)`,
            color: "#fff", border: "none", borderRadius: 12,
            fontSize: "0.9rem", fontWeight: 700,
            boxShadow: "0 4px 20px rgba(41,121,255,0.4)",
            cursor: "pointer", fontFamily:"'Sora', sans-serif",
            transition:"all 0.25s",
          }}
        >
          Register →
        </button>

        <p style={{ textAlign: "center", marginTop: 16, fontSize: "0.75rem", color: C.text3 }}>
          Already have an account?{' '}
          <span style={{ color: C.blue, fontWeight: 700, cursor: "pointer" }} onClick={onSwitch}>
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
