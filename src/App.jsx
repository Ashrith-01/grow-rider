import React, { useState, useCallback, useRef, useEffect } from "react";
import "./styles.css";

import { PAGE_TITLES } from "./constants";

import LoginPage       from "./components/LoginPage";
import RegisterPage    from "./components/RegisterPage";
import { api } from "./api";
import Sidebar         from "./components/Sidebar";
import Header          from "./components/Header";
import Dashboard       from "./components/Dashboard";
import Leaderboard     from "./components/Leaderboard";
import Analytics       from "./components/Analytics";
import CareerJourney   from "./components/CareerJourney";
import RewardStore     from "./components/RewardStore";
import BossChallenge   from "./components/BossChallenge";
import Feedback        from "./components/Feedback";
import Settings        from "./components/Settings";
import AdminDashboard  from "./components/AdminDashboard";
import { AchievementPopup, CelebrationScreen } from "./components/AchievementPopup";
import { Toast } from "./components/shared";

import socket from "./socket";

const App = () => {
  // ── Auth ──────────────────────────────────────────────────────────────────
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: "Rider", avatar: "🏍️" });
  const [token, setToken] = useState(null);
  const [authMode, setAuthMode] = useState("login"); // "login" or "register"

  // Persist login (user + token)
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("auth") || "null");
    if (stored && stored.user && stored.token) {
      // stored.user might be {username,..} or {name,..}
      const u = stored.user;
      const safeUser = {
        name: u.name || u.username || "Rider",
        avatar: u.avatar || "🏍️",
      };
      setUser(safeUser);
      setToken(stored.token);
      setLoggedIn(true);
    }
  }, []);

  // ── Socket ───────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!token) return; // only connect when we have a token
    socket.auth = { token };
    socket.connect();

    const onConnect = () => console.log("🟢 Socket connected:", socket.id);
    const onTaskCreated = (task) => {
      console.log("🔥 Task created:", task);
      showToast(`🆕 New task: ${task.title}`, "success");
    };
    const onTaskUpdated = (task) => {
      console.log("♻️ Task updated:", task);
      showToast(`✅ Task updated: ${task.title}`, "info");
    };

    socket.on("connect", onConnect);
    socket.on("taskCreated", onTaskCreated);
    socket.on("taskUpdated", onTaskUpdated);

    return () => {
      socket.off("connect", onConnect);
      socket.off("taskCreated", onTaskCreated);
      socket.off("taskUpdated", onTaskUpdated);
      socket.disconnect();
    };
  }, [token]);

  // ── Navigation ────────────────────────────────────────────────────────────
  const [page, setPage] = useState("dashboard");

  // ── Coins ─────────────────────────────────────────────────────────────────
  const [coins, setCoins] = useState(3500);

  // ── Toast ─────────────────────────────────────────────────────────────────
  const [toast, setToast] = useState({ visible:false, msg:"", type:"info" });
  const toastRef = useRef(null);

  const showToast = useCallback((msg, type = "info") => {
    setToast({ visible:true, msg, type });
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast((p) => ({ ...p, visible:false })), 3200);
  }, []);

  // ── Popups ────────────────────────────────────────────────────────────────
  const [achievement, setAchievement] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleLogin = useCallback(async (creds) => {
    try {
      const res = await api.login(creds);
      const safeUser = { name: res.user.username, avatar: res.user.avatar };
      setUser(safeUser);
      setToken(res.token);
      setLoggedIn(true);
      localStorage.setItem("auth", JSON.stringify({ user: safeUser, token: res.token }));
      setTimeout(() => showToast(`🎉 Welcome, ${res.user.username}!`, "success"), 400);
    } catch (err) {
      showToast(err.message || "Login failed", "error");
    }
  }, [showToast]);

  const handleLogout = useCallback(() => {
    setLoggedIn(false);
    setPage("dashboard");
    setToken(null);
    localStorage.removeItem("auth");
    showToast("👋 Logged out successfully", "info");
  }, [showToast]);

  const handleNotif = useCallback(() => {
    setAchievement({
      emoji: "🏅",
      name:  "Speed Demon",
      desc:  "Completed 20 deliveries in under 4 hours. Legendary efficiency!",
    });
  }, []);

  const handleClaimAchievement = useCallback(() => {
    setAchievement(null);
    showToast("🎉 Reward claimed! +150 XP added", "success");
    setTimeout(() => setShowCelebration(true), 1500);
  }, [showToast]);

  const handleSpend = useCallback((name, cost) => {
    if (coins >= cost) {
      setCoins((p) => p - cost);
      showToast(`🎉 "${name}" redeemed!`, "success");
    } else {
      showToast("❌ Not enough coins!", "error");
    }
  }, [coins, showToast]);

  // ── Login / Register Screen ─────────────────────────────────────────────
  if (!loggedIn) {
    return (
      <>
        {authMode === "login" ? (
          <LoginPage
            onLogin={handleLogin}
            onSwitch={() => setAuthMode("register")}
          />
        ) : (
          <RegisterPage
            onRegister={async (creds) => {
              try {
                const res = await api.register(creds);
                // directly store returned user/token
                const safeUser = { name: res.user.username, avatar: res.user.avatar };
                setUser(safeUser);
                setToken(res.token);
                setLoggedIn(true);
                localStorage.setItem("auth", JSON.stringify({ user: safeUser, token: res.token }));
                setTimeout(() => showToast(`🎉 Welcome, ${res.user.username}!`, "success"), 400);
              } catch (err) {
                showToast(err.message || "Registration failed", "error");
              }
            }}
            onSwitch={() => setAuthMode("login")}
          />
        )}
        <Toast {...toast} />
      </>
    );
  }

  // ── Main App ──────────────────────────────────────────────────────────────
  return (
    <>
      <div style={{ display:"flex", minHeight:"100vh" }}>
        {/* Sidebar */}
        <Sidebar activePage={page} onNavigate={setPage} user={user} />

        {/* Main content */}
        <div style={{ marginLeft:240, flex:1, display:"flex", flexDirection:"column", minHeight:"100vh" }}>
          <Header
            title={PAGE_TITLES[page]}
            user={user}
            onLogout={handleLogout}
            onNotif={handleNotif}
          />

          {/* Page body */}
          <main
            key={page}
            style={{ flex:1, padding:28, animation:"fadeIn 0.3s ease" }}
          >
            {page === "dashboard"   && <Dashboard    user={user}  onToast={showToast} />}
            {page === "leaderboard" && <Leaderboard />}
            {page === "analytics"   && <Analytics />}
            {page === "career"      && <CareerJourney />}
            {page === "rewards"     && <RewardStore  coins={coins} onSpend={handleSpend} />}
            {page === "boss"        && <BossChallenge onToast={showToast} />}
            {page === "feedback"    && <Feedback      onToast={showToast} />}
            {page === "settings"    && <Settings      user={user} onToast={showToast} onLogout={handleLogout} />}
            {page === "admin" && user.name.toLowerCase() === "admin" && <AdminDashboard />}
          </main>
        </div>
      </div>

      {/* Overlays */}
      {achievement && <AchievementPopup data={achievement} onClose={handleClaimAchievement} />}
      {showCelebration && (
        <CelebrationScreen
          user={user}
          onClose={() => {
            setShowCelebration(false);
            showToast("🚀 Level 13 unlocked! Keep riding!", "success");
          }}
        />
      )}

      <Toast {...toast} />
    </>
  );
};

export default App;