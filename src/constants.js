// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
export const C = {
  blue:      "#2979FF",
  blueLight: "#448AFF",
  blueDark:  "#1565C0",
  green:     "#00E676",
  greenDark: "#00C853",
  orange:    "#FF6D00",
  yellow:    "#FFD600",
  purple:    "#7C4DFF",
  red:       "#FF1744",
  navy:      "#1a237e",
  text:      "#1a1a2e",
  text2:     "#5c6f9a",
  text3:     "#9aabcc",
  bg:        "#f0f4ff",
  white:     "#ffffff",
  border:    "#e0e8ff",
};

// ─── STATIC DATA ──────────────────────────────────────────────────────────────
export const AVATARS = ["🏍️", "🛵", "🚲", "🚛"];

export const WEATHERS = [
  { icon: "🌧️", cond: "Rainy Mode – Bonus Active!",       bonus: "Extra XP for delivering in rain", xp: "+15 XP/hr" },
  { icon: "☀️",  cond: "Sunny Mode – Clear Roads!",        bonus: "Optimal delivery conditions",     xp: "+5 XP/hr"  },
  { icon: "🌤️", cond: "Partly Cloudy – Good Conditions",  bonus: "Standard XP rates apply",         xp: "+8 XP/hr"  },
  { icon: "🚦", cond: "Traffic Alert – Patience Mode",     bonus: "Patience bonus for delays",       xp: "+20 XP/hr" },
];

export const LEADER_DATA = {
  weekly: [
    { rank:4, av:"🛵", name:"Priya M.",  title:"Street Navigator", xp:7100,  pct:73 },
    { rank:5, av:"🚛", name:"Ravi S.",   title:"Rookie Rider",     xp:6200,  pct:63 },
    { rank:6, av:"🏍️", name:"Chen W.",  title:"City Sprinter",    xp:5800,  pct:59 },
    { rank:7, av:"🚲", name:"Dev T.",    title:"Rookie Rider",     xp:4900,  pct:50 },
  ],
  monthly: [
    { rank:4, av:"🏍️", name:"Sam P.",   title:"Urban Champion",   xp:28400, pct:79 },
    { rank:5, av:"🛵", name:"Maria K.",  title:"City Sprinter",    xp:24100, pct:67 },
    { rank:6, av:"🚲", name:"Ravi S.",   title:"Rookie Rider",     xp:19800, pct:55 },
  ],
  alltime: [
    { rank:4, av:"🛵", name:"Pawan J.",  title:"Metro Master",     xp:124000, pct:88 },
    { rank:5, av:"🏍️", name:"Gita R.",  title:"Urban Champion",   xp:98000,  pct:70 },
  ],
};

export const PERFORMANCE_DATA = [
  { month:"Jan", score:72, punctuality:80 },
  { month:"Feb", score:75, punctuality:82 },
  { month:"Mar", score:78, punctuality:85 },
  { month:"Apr", score:74, punctuality:87 },
  { month:"May", score:81, punctuality:88 },
  { month:"Jun", score:85, punctuality:90 },
  { month:"Jul", score:83, punctuality:92 },
  { month:"Aug", score:88, punctuality:94 },
  { month:"Sep", score:91, punctuality:96 },
  { month:"Oct", score:93, punctuality:97 },
  { month:"Nov", score:94, punctuality:98 },
];

export const KPI_DATA = [
  { kpi:"Speed",    current:94, prev:88 },
  { kpi:"Rating",   current:98, prev:95 },
  { kpi:"Punctual", current:96, prev:92 },
  { kpi:"Earnings", current:82, prev:76 },
  { kpi:"XP",       current:89, prev:82 },
];

export const ENGAGE_DATA = [
  { week:"Wk 1", rate:60 }, { week:"Wk 2", rate:65 },
  { week:"Wk 3", rate:70 }, { week:"Wk 4", rate:74 },
  { week:"Wk 5", rate:78 }, { week:"Wk 6", rate:83 },
  { week:"Wk 7", rate:85 }, { week:"Wk 8", rate:87 },
];

export const SKIN_REWARDS = [
  { icon:"🏎️", name:"Turbo Scooter Skin",  desc:"Red lightning bolt design", cost:1200 },
  { icon:"🦺", name:"Neon Rider Jacket",    desc:"Glowing avatar outfit",     cost:800  },
  { icon:"⛑️", name:"Cyber Helmet",         desc:"Futuristic visor look",     cost:600  },
  { icon:"🛸", name:"UFO Delivery Pod",     desc:"Rare vehicle skin",          cost:2500 },
];

export const REAL_REWARDS = [
  { icon:"🎫", name:"₹200 Fuel Coupon",     desc:"Valid at partner stations", cost:2000 },
  { icon:"📱", name:"₹100 Recharge",        desc:"Any mobile network",        cost:1000 },
  { icon:"🍔", name:"Free Meal Voucher",    desc:"10 restaurants available",  cost:800  },
  { icon:"🎮", name:"Gaming Subscription",  desc:"1 month premium gaming",    cost:1500 },
];

export const TOP_PERFORMERS = [
  { av:"🏍️", name:"Maria K.",  role:"Urban Champion",   score:94, color:"#2979FF", bar:"linear-gradient(90deg,#2979FF,#00B0FF)" },
  { av:"🛵",  name:"Sam P.",    role:"Street Navigator", score:91, color:"#00C853", bar:"linear-gradient(90deg,#00E676,#69FF47)" },
  { av:"🚲",  name:"Priya M.", role:"City Sprinter",    score:88, color:"#7C4DFF", bar:"linear-gradient(90deg,#7C4DFF,#B388FF)" },
  { av:"🚛",  name:"Ravi S.",   role:"Rookie Rider",     score:82, color:"#FF6D00", bar:"linear-gradient(90deg,#FF6D00,#FFD600)" },
];

export const LOW_PERFORMERS = [
  { av:"🛵",  name:"Dev T.",    role:"Rookie Rider",     score:52, color:"#FF1744", bar:"linear-gradient(90deg,#FF1744,#FF6D00)" },
  { av:"🏍️", name:"Ravi M.",   role:"Rookie Rider",     score:61, color:"#FF6D00", bar:"linear-gradient(90deg,#FF6D00,#FFD600)" },
  { av:"🚲",  name:"Kiran S.", role:"Street Navigator", score:67, color:"#FFD600", bar:"linear-gradient(90deg,#FFD600,#FF9800)" },
];

export const HEAT_VALS = [0,0,1,2,3,4,3,2,4,4,3,4,4,2,0,3,2,4,3,1,3,0,4,4,3,2,4,1];

export const CAREER_STEPS = [
  { icon:"🏁", title:"Rookie Rider",      desc:"First 50 deliveries completed",        status:"done"    },
  { icon:"🛵", title:"Street Navigator",  desc:"Downtown Zone unlocked · 200 rides",   status:"done"    },
  { icon:"⚡", title:"City Sprinter",     desc:"Top 20% in delivery speed",            status:"done"    },
  { icon:"🏍️",title:"Urban Champion",    desc:"Unlock Metro Zone · 68% progress",     status:"current" },
  { icon:"🌆", title:"Metro Master",      desc:"All city zones unlocked · 1,000 rides",status:"locked"  },
  { icon:"👑", title:"Logistics Legend",  desc:"The ultimate rank · Elite status",     status:"locked"  },
];

export const NAV_ITEMS = [
  { id:"dashboard",   icon:"📊", label:"Dashboard",       section:"Main"    },
  { id:"leaderboard", icon:"🏆", label:"Leaderboard",     section:"Main"    },
  { id:"analytics",   icon:"📈", label:"Analytics",       section:"Main"    },
  { id:"career",      icon:"🗺️", label:"Career Journey",  section:"Main"    },
  { id:"rewards",     icon:"🎁", label:"Reward Store",    section:"Rewards" },
  { id:"boss",        icon:"⚡", label:"Boss Challenge",  section:"Rewards", badge:"Live" },
  { id:"feedback",    icon:"⭐", label:"Feedback",        section:"Rewards" },
  { id:"settings",    icon:"⚙️", label:"Settings",        section:"Account" },
  { id:"admin",       icon:"👔", label:"Admin View",      section:"Account" },
];

export const PAGE_TITLES = {
  dashboard:   "Dashboard",
  leaderboard: "Leaderboard",
  analytics:   "Performance Analytics",
  career:      "Career Journey",
  rewards:     "Reward Store",
  boss:        "Boss Challenge",
  feedback:    "Customer Feedback",
  settings:    "Settings",
  admin:       "Admin Dashboard",
};
