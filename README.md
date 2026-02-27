# 🛵 GROW RIDER – Gamified HR Performance Dashboard

A fully interactive React app for delivery & frontline worker performance management.

## Setup

```bash
cd grow-rider
npm install
# start backend + front-end (same port usage assumes proxy or separate terminals)
node server.js   # runs Express API on port 5000
npm start        # launches React development server on 3000
```

Backend expects a running MongoDB instance at `mongodb://127.0.0.1:27017/realtime_tasks`.
You can override the JWT secret with `JWT_SECRET` in a `.env` file (default is `secret`).

## Features added

- **Authentication** via JWT (register/login).  New endpoints:
  - `POST /auth/register` – create rider account
  - `POST /auth/login` – obtain token & user info
  - `GET /auth/me` – fetch profile
  - `PUT /auth/me` – update avatar/preferences
- **Protected API**: `/tasks` endpoints now require a token.  Tasks are scoped to whichever user created them; users can only see and modify their own items.
- **Socket authentication**: clients must send token when connecting.
- **User roles**: the admin view is only visible when logged in with username `admin`.
- **Settings persistence**: user preferences saved to server.
- **Task manager**: admin UI to create/update tasks; real‑time notifications broadcast to all connected users.

All buttons now trigger appropriate behavior (some still use toast placeholders).  Logged‑in state is persisted with token in `localStorage`.

---

## 🚀 Quick Start in VS Code

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npm start
```

The app will open at **http://localhost:3000**

---

## 📁 Project Structure

```
grow-rider/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── LoginPage.jsx          # Login with avatar + name input
│   │   ├── Sidebar.jsx            # Navigation sidebar
│   │   ├── Header.jsx             # Top header bar
│   │   ├── Dashboard.jsx          # Main dashboard (live data)
│   │   ├── Leaderboard.jsx        # Rankings with podium
│   │   ├── Analytics.jsx          # Charts + heatmap
│   │   ├── CareerJourney.jsx      # Career progression map
│   │   ├── RewardStore.jsx        # Coin-based reward store
│   │   ├── BossChallenge.jsx      # Live countdown boss challenge
│   │   ├── Feedback.jsx           # Star & emoji rating system
│   │   ├── Settings.jsx           # Toggle settings + profile
│   │   ├── AdminDashboard.jsx     # HR analytics view
│   │   ├── AchievementPopup.jsx   # Badge popup + celebration screen
│   │   └── shared.jsx             # Reusable: Card, StatCard, Toast, etc.
│   ├── App.jsx                    # Root app with navigation & state
│   ├── constants.js               # Design tokens + all static data
│   ├── styles.css                 # Global CSS + animations
│   └── index.js                  # React entry point
├── package.json
└── README.md
```

---

## 🔐 Login

- **Enter any rider name** you like — no restrictions
- **Choose your avatar** (🏍️ 🛵 🚲 🚛)
- Click **Sign In** or the Biometrics button

---

## ✨ Features

| Screen | Features |
|---|---|
| Login | Free-text rider name, avatar selection, biometric button |
| Dashboard | Live delivery counter, weather cycle, XP bar, challenges, minimap |
| Leaderboard | Gold/silver/bronze podium, Weekly/Monthly/All Time tabs |
| Analytics | Recharts area + bar charts, interactive heatmap, live KPIs |
| Career Journey | Animated path with done/current/locked stages |
| Reward Store | Coin balance, spend coins to redeem skins & real rewards |
| Boss Challenge | Live countdown timer (days/hrs/mins/secs) |
| Feedback | Interactive star rating + emoji meter |
| Settings | All toggles functional, dynamic profile email |
| Admin | HR KPI stats, top/low performers, engagement bar chart |
| Achievement Popup | Confetti, glow animation, claim flow → celebration |
| Celebration | Full-screen level-up with bouncing avatar & coin rain |

---

## 🛠 Tech Stack

- **React 18** – functional components, hooks
- **Recharts** – AreaChart, BarChart, responsive containers
- **CSS Animations** – keyframes for all motion effects
- **No Redux** – all state via useState / useCallback
