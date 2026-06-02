import React from "react";
import { useNavigate } from "react-router-dom";
import * as LoginServices from "../../Services/LoginServices";
import "../../ComponentCSS/AdminMenu.css";

const AdminMenu = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    LoginServices.logout().then(() => {
      localStorage.clear();
      sessionStorage.clear();
      navigate("/");
    });
  };

  // All routes match exactly what is defined in App.js
  const navItems = [
    { label: "Student Report", path: "/student-repo" },
    // {
    //   //icon: "🎓",
    //   //label: "Students",
    //   // subItems: [
    //   //   { label: "Student List", path: "/student-list" }, // placeholder — not yet in App.js
    //   // ],
    // },
    {
      icon: "📦",
      label: "Items",
      subItems: [
        { label: "Found Item List", path: "/found-list" },   // ✅ FoundItemReport
        { label: "Lost Item List",  path: "/lost-list" },    // ✅ LostItemReport
        { label: "Match Item List", path: "/match-list" },   // ✅ MatchItemReport
      ],
    },
    {
      icon: "💬",
      label: "Chatting",
      path: "/chat",  // placeholder — not yet in App.js
    },
  ];

  const quickActions = [
    { icon: "🎓", label: "Student Report", path: "/student-repo" },
    { icon: "🔎", label: "Found Items",  path: "/found-list"   },
    { icon: "❓", label: "Lost Items",   path: "/lost-list"    },
    { icon: "🔗", label: "Match Items",  path: "/match-list"   },
    { icon: "💬", label: "Chatting",     path: "/chat"         },
  ];

  return (
    <div className="admin-wrapper">

      {/* ── HEADER ── */}
      <header className="admin-header">
        <div className="admin-brand">
          <div className="admin-logo-circle">L</div>
          <span className="admin-brand-text">Lost &amp; Found Locator</span>
          <span className="admin-badge">Admin</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </header>

      {/* ── NAVBAR ── */}
      <nav className="admin-navbar">
        {navItems.map((item) =>
          item.subItems ? (
            <div className="nav-item" key={item.label}>
              <button className="nav-btn">
                {item.icon} {item.label}
                <span className="caret">▾</span>
              </button>
              <div className="dropdown-menu-custom">
                {item.subItems.map((sub) => (
                  <span
                    key={sub.label}
                    className="dropdown-item-custom"
                    onClick={() => navigate(sub.path)}
                  >
                    {sub.label}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="nav-item" key={item.label}>
              <button className="nav-btn" onClick={() => navigate(item.path)}>
                {item.icon} {item.label}
              </button>
            </div>
          )
        )}
      </nav>

      {/* ── MAIN ── */}
      <main className="admin-main">

        {/* Welcome */}
        <div className="welcome-section">
          <span className="welcome-icon">🔍</span>
          <div>
            <div className="welcome-title">Admin Dashboard</div>
            <div className="welcome-sub">
              Manage students, items, and communications
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          {[
            { icon: "🎒", label: "Lost Items",    value: "—" },
            { icon: "📦", label: "Found Items",   value: "—" },
            { icon: "✅", label: "Matched Items", value: "—" },
            { icon: "🎓", label: "Students",      value: "—" },
          ].map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-info">
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="section-title">Quick Actions</div>
        <div className="actions-grid">
          {quickActions.map((a) => (
            <div
              className="action-card"
              key={a.label}
              onClick={() => navigate(a.path)}
            >
              <div className="ac-icon">{a.icon}</div>
              <div className="ac-label">{a.label}</div>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
};

export default AdminMenu;