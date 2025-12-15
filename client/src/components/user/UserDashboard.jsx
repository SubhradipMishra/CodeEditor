/* --- ⭐ ONLY STYLING IMPROVED. NO LOGIC CHANGED ⭐ --- */

import React, { useContext, useEffect, useState } from "react";
import { Layout, Menu, Card, Button, Badge, Switch } from "antd";
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  RocketOutlined,
} from "@ant-design/icons";
import {
  Home,
  Code2,
  Trophy,
  History,
  LogOut,
  UserCircle2,
  BarChart3,
  CheckCircle,
  ListOrdered,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Context from "../../utils/Context";

const { Header, Sider, Content } = Layout;

// --------- STATS, LEADERBOARD, RECENT DATA (UNCHANGED) ---------- //
const statsData = [
  {
    title: "Problems Solved",
    value: 245,
    delta: "+12%",
    icon: <CheckCircle size={38} className="text-green-500 bg-green-50 rounded-full p-1" />,
    color: "#DFF5E6"
  },
  {
    title: "Total Submissions",
    value: 456,
    delta: "+30%",
    icon: <ListOrdered size={38} className="text-blue-500 bg-blue-50 rounded-full p-1" />,
    color: "#E4F0FF"
  },
  {
    title: "Global Rank",
    value: 21,
    delta: "-2",
    icon: <BarChart3 size={38} className="text-orange-500 bg-orange-50 rounded-full p-1" />,
    color: "#FFEFE3"
  },
];

const recentActivity = [
  { time: "2 min ago", desc: "Solved 'Matrix Chain Multiplication'" },
  { time: "10 min ago", desc: "Got +7 leaderboard points" },
  { time: "Today", desc: "Submitted problem: 'Activity Selection'" },
  { time: "Yesterday", desc: "Streak extended to 18 days" }
];

const leaderboardData = [
  { rank: 1, name: "Alice", score: 1200 },
  { rank: 2, name: "Bob", score: 1160 },
  { rank: 3, name: "You", score: 1142 },
];

export default function UserDashboard() {
  const { session, sessionLoading, setSession } = useContext(Context);
  const [collapsed, setCollapsed] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [theme, setTheme] = useState("light");
  const [calendarDate, setCalendarDate] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    if (!sessionLoading && (!session || session?.role !== "user"))
      navigate("/login");
  }, [sessionLoading, session, navigate]);

  const handleLogout = async () => {
    await axios.get("http://localhost:4000/api/auth/logout", {
      withCredentials: true,
    });
    setSession(null);
    navigate("/login");
  };

  const menuItems = [
    {
      key: "1",
      icon: <RocketOutlined style={{ color: "#7876F7" }} />,
      label: <span style={{ fontWeight: "bold", color: "#7876F7" }}>Live Dashboard</span>,
      onClick: () => navigate("/dashboard"),
    },
    { key: "2", icon: <Home size={18} />, label: "Home", onClick: () => navigate("/home") },
    { key: "3", icon: <Home size={18} />, label: "Problems", onClick: () => navigate("/problems") },
    { key: "4", icon: <Code2 size={18} />, label: "Playground", onClick: () => navigate("/playground") },
    { key: "5", icon: <Trophy size={18} />, label: "Leaderboard", onClick: () => navigate("/leaderboard") },
    { key: "6", icon: <History size={18} />, label: "Submissions", onClick: () => navigate("/submissions") },
  ];

  return (
    <Layout
      style={{
        minHeight: "100vh",
        background: theme === "light" ? "#F3F5F9" : "#18191A",
        transition: "all .25s ease",
      }}
    >
      {/* SIDEBAR */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={250}
        style={{
          height: "100vh",
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 50,
          background: theme === "light" ? "#ffffffaa" : "#202020cc",
          backdropFilter: "blur(14px)",
          borderRight: theme === "light" ? "1px solid #eee" : "1px solid #333",
          transition: "all .25s ease",
        }}
        className="shadow-lg"
      >
        {/* LOGO */}
        <div
          className="flex items-center px-6 py-5"
          style={{
            gap: 8,
            borderBottom: theme === "light" ? "1px solid #eee" : "1px solid #2a2a2a",
          }}
        >
          <img
            src="/logo.svg"
            style={{
              width: 38,
              height: 38,
              filter: theme === "dark" ? "brightness(0.9)" : "none",
            }}
            alt="Logo"
          />
          {!collapsed && (
            <span
              style={{
                color: theme === "light" ? "#0a0a17" : "#fff",
                fontWeight: 800,
                fontSize: "1.55rem",
                letterSpacing: "-1px",
              }}
            >
              CODE <span style={{ color: "#7876F7" }}>HELP</span>
            </span>
          )}
        </div>

        {/* Sidebar Menu */}
        <Menu
          mode="inline"
          style={{
            background: "transparent",
            fontSize: "1.08rem",
            marginTop: 14,
            padding: "4px 10px",
          }}
          defaultSelectedKeys={["1"]}
          items={menuItems}
        />

        {/* Logout Button */}
        <div className="w-full px-5 pb-6 mt-auto">
          <Button
            block
            style={{
              background: "#7876F7",
              color: "white",
              borderRadius: 10,
              border: "none",
              fontWeight: 600,
              padding: "8px 0",
              letterSpacing: 0.4,
              transition: "all .2s",
            }}
            className="hover:opacity-90"
            icon={<LogOut size={18} />}
            onClick={handleLogout}
          >
            {!collapsed && "Logout"}
          </Button>
        </div>

        {/* Theme Switch */}
        <div className="w-full px-5 pb-5">
          <Switch
            checked={theme === "light"}
            onChange={() => setTheme(theme === "light" ? "dark" : "light")}
            checkedChildren="Light"
            unCheckedChildren="Dark"
            style={{ marginTop: 20 }}
          />
        </div>
      </Sider>

      {/* MAIN LAYOUT */}
      <Layout
        style={{
          marginLeft: collapsed ? 80 : 250,
          transition: "all .25s ease",
          background: theme === "light" ? "#F3F5F9" : "#18191A",
        }}
      >
        {/* HEADER */}
        <Header
          style={{
            background: theme === "light" ? "#ffffffcc" : "#202020dd",
            backdropFilter: "blur(10px)",
            borderBottom: theme === "light" ? "1px solid #e8e8e8" : "1px solid #333",
            boxShadow: theme === "light"
              ? "0 2px 8px rgba(0,0,0,.05)"
              : "0 2px 8px rgba(0,0,0,.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
            position: "sticky",
            top: 0,
            zIndex: 40,
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: 22,
              color: theme === "light" ? "#222" : "#fff",
            }}
          />

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <UserCircle2 size={28} color="#7876F7" />
            <span
              style={{
                color: theme === "light" ? "#222" : "#ddd",
                fontWeight: 600,
                fontSize: "1.05rem",
              }}
            >
              {session?.fullname}
            </span>
          </div>
        </Header>

        {/* CONTENT */}
        <Content
          style={{
            padding: 30,
            paddingTop: 60,
            transition: "all .25s ease",
            minHeight: "calc(100vh - 62px)",
          }}
        >
          {/* ------- ANNOUNCEMENT POPUP (unchanged, styled better) ------- */}
          {showAnnouncement && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 80,
                transform: "translateX(-50%)",
                width: "760px",
                background: theme === "light" ? "#ffffffdd" : "#1f1f1fdd",
                backdropFilter: "blur(10px)",
                borderRadius: 24,
                display: "flex",
                overflow: "hidden",
                boxShadow:
                  theme === "light"
                    ? "0 10px 35px rgba(0,0,0,.08)"
                    : "0 10px 35px rgba(0,0,0,.5)",
                animation: "fadeIn .35s ease",
              }}
            >
              {/* Left */}
              <div
                style={{
                  background:
                    "linear-gradient(95deg,#202020 75%,#383838 100%)",
                  color: "white",
                  padding: "36px 30px",
                  minWidth: 360,
                }}
              >
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    marginBottom: 18,
                    letterSpacing: "-1px",
                  }}
                >
                  SUPREME <span style={{ color: "#FF4747" }}>4.0</span> is LIVE
                </div>

                <ul style={{ lineHeight: 1.7, fontSize: 15 }}>
                  <li>✔ One-stop solution for DSA</li>
                  <li>✔ Detailed analytics</li>
                  <li>✔ Integrated coding environment</li>
                  <li>✔ Best doubt solving</li>
                </ul>
              </div>

              {/* Right */}
              <div
                style={{
                  background: theme === "light" ? "#fff" : "#2a2a2a",
                  minWidth: 240,
                  padding: "28px 20px",
                  position: "relative",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    background: "#FF4747",
                    padding: "3px 14px",
                    borderRadius: 8,
                    fontWeight: 700,
                    color: "white",
                    width: "max-content",
                    margin: "0 auto",
                  }}
                >
                  NEW
                </div>

                <img
                  src="/your-image-path.jpg"
                  alt="Promo"
                  style={{
                    width: 160,
                    height: 110,
                    objectFit: "cover",
                    borderRadius: 12,
                    marginTop: 20,
                    boxShadow: "0 4px 14px rgba(0,0,0,.15)",
                  }}
                />

                <div
                  style={{
                    marginTop: 20,
                    color: theme === "light" ? "#222" : "#ddd",
                    fontSize: "1.07rem",
                    fontWeight: 700,
                  }}
                >
                  Data Structures & Algorithms  
                  <br />[SUPREME 4.0]
                </div>
              </div>

              <Button
                size="small"
                shape="round"
                style={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  background: "#ececec",
                  border: "none",
                }}
                onClick={() => setShowAnnouncement(false)}
              >
                Hide
              </Button>
            </div>
          )}

          {/* --------- MAIN GRID --------- */}
          <div
            className="grid gap-8"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
              marginTop: 60,
            }}
          >
            {/* Stats */}
            <div>
              <div
                style={{
                  marginBottom: 20,
                  fontWeight: 800,
                  fontSize: 24,
                  color: theme === "light" ? "#222" : "#fff",
                }}
              >
                Stats Overview
              </div>

              <div style={{ display: "flex", gap: 22 }}>
                {statsData.map((stat) => (
                  <Card
                    key={stat.title}
                    style={{
                      flex: 1,
                      background: stat.color,
                      borderRadius: 18,
                      padding: 16,
                      transition: "transform .18s ease",
                      boxShadow: "0 4px 12px rgba(0,0,0,.06)",
                      border: "none",
                    }}
                    className="hover:scale-[1.03]"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      {stat.icon}
                      <div style={{ fontSize: 26, fontWeight: 800 }}>{stat.value}</div>
                    </div>
                    <div style={{ marginTop: 6, fontWeight: 600 }}>{stat.title}</div>
                    <div style={{ marginTop: 3, fontSize: 13, opacity: 0.7 }}>
                      {stat.delta} from last week
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Leaderboard */}
            <div>
              <div
                style={{
                  marginBottom: 20,
                  fontWeight: 800,
                  fontSize: 24,
                  color: theme === "light" ? "#222" : "#fff",
                }}
              >
                Leaderboard
              </div>

              <Card
                style={{
                  borderRadius: 18,
                  padding: 20,
                  background: theme === "light" ? "#ffffff" : "#222",
                  boxShadow: "0 4px 12px rgba(0,0,0,.06)",
                  border: "none",
                }}
              >
                <table style={{ width: "100%", fontSize: 15 }}>
                  <thead>
                    <tr style={{ color: "#999" }}>
                      <th>Rank</th>
                      <th>Name</th>
                      <th>Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboardData.map((row) => (
                      <tr
                        key={row.rank}
                        style={{
                          color: row.name === "You" ? "#7876F7" : theme === "light" ? "#222" : "#ddd",
                          fontWeight: row.name === "You" ? "bold" : 500,
                        }}
                      >
                        <td>{row.rank}</td>
                        <td>{row.name}</td>
                        <td>{row.score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>

            {/* Recent Activity */}
            <div>
              <div
                style={{
                  marginBottom: 20,
                  fontWeight: 800,
                  fontSize: 24,
                  color: theme === "light" ? "#222" : "#fff",
                }}
              >
                Recent Activity
              </div>

              <Card
                style={{
                  borderRadius: 18,
                  padding: 20,
                  background: theme === "light" ? "#ffffff" : "#222",
                  boxShadow: "0 4px 12px rgba(0,0,0,.06)",
                  border: "none",
                }}
              >
                <ul style={{ paddingLeft: 8, fontSize: 15 }}>
                  {recentActivity.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        marginBottom: 13,
                        color: theme === "light" ? "#222" : "#ddd",
                        fontSize: 15,
                      }}
                    >
                      <span
                        style={{
                          color: "#7876F7",
                          fontWeight: 700,
                          marginRight: 4,
                        }}
                      >
                        {item.time}
                      </span>
                      – {item.desc}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Calendar */}
            <div>
              <div
                style={{
                  marginBottom: 20,
                  fontWeight: 800,
                  fontSize: 24,
                  color: theme === "light" ? "#222" : "#fff",
                }}
              >
                Calendar
              </div>

              <Card
                style={{
                  borderRadius: 18,
                  padding: 16,
                  background: theme === "light" ? "#ffffff" : "#222",
                  boxShadow: "0 4px 12px rgba(0,0,0,.06)",
                  border: "none",
                }}
              >
                <Calendar
                  value={calendarDate}
                  onChange={setCalendarDate}
                />
              </Card>
            </div>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
