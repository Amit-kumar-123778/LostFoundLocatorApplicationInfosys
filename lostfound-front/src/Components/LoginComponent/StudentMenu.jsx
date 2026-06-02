import React from "react";
import { useNavigate } from "react-router-dom";
import * as LoginServices from "../../Services/LoginServices";
import "../../ComponentCSS/StudentMenu.css";

const StudentMenu = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    LoginServices.logout().then(() => {
      localStorage.clear();
      sessionStorage.clear();
      navigate("/");
    });
  };

  const navItems = [
    {
      icon: "👤",
      label: "Personal",
      subItems: [
        { label: "Personal Details", path: "/personal-details" },
      ],
    },
    {
      icon: "📦",
      label: "Lost Item",
      subItems: [
        { label: "Lost Item Submission", path: "/lost-entry" },
        { label: "Lost Item List",       path: "/lost-list"  },
      ],
    },
    {
      icon: "📍",
      label: "Found Item",
      subItems: [
        { label: "Found Item Submission", path: "/found-entry" },
        { label: "Found Item List",       path: "/found-list"  },
      ],
    },
    {
      icon: "💬",
      label: "Chat",
      path: "/chat",
    },
  ];

  const dashCards = [
    {
      icon: "📦",
      title: "Report Lost Item",
      desc: "Submit details of your lost belongings quickly.",
      path: "/lost-entry",
      color: "card-blue",
    },
    {
      icon: "📍",
      title: "Submit Found Item",
      desc: "Help someone by reporting what you found.",
      path: "/found-entry",
      color: "card-teal",
    },
    {
      icon: "🔗",
      title: "View Matches",
      desc: "See possible matches for your lost items.",
      path: "/lost-list",
      color: "card-indigo",
    },
    {
      icon: "💬",
      title: "Connect & Chat",
      desc: "Chat securely with the item owner.",
      path: "/chat",
      color: "card-purple",
    },
  ];

  return (
    <div className="sm-wrapper">

      {/* ── HEADER ── */}
      <header className="sm-header">
        <div className="sm-brand">
          <div className="sm-logo-circle">L</div>
          <span className="sm-brand-text">Lost &amp; Found Locator</span>
          <span className="sm-badge">Student</span>
        </div>
        <button className="sm-logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </header>

      {/* ── NAVBAR ── */}
      <nav className="sm-navbar">
        {navItems.map((item) =>
          item.subItems ? (
            <div className="sm-nav-item" key={item.label}>
              <button className="sm-nav-btn">
                {item.icon} {item.label}
                <span className="sm-caret">▾</span>
              </button>
              <div className="sm-dropdown">
                {item.subItems.map((sub) => (
                  <span
                    key={sub.label}
                    className="sm-dropdown-item"
                    onClick={() => navigate(sub.path)}
                  >
                    {sub.label}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="sm-nav-item" key={item.label}>
              <button className="sm-nav-btn" onClick={() => navigate(item.path)}>
                {item.icon} {item.label}
              </button>
            </div>
          )
        )}
      </nav>

      {/* ── HERO ── */}
      <div className="sm-hero">
        <div className="sm-hero-text">
          <h1 className="sm-hero-title">Student Dashboard</h1>
          <p className="sm-hero-sub">Manage your lost &amp; found items in one place</p>
        </div>
        <div className="sm-hero-illustration">
          <span className="sm-hero-mag">🔍</span>
          <span className="sm-hero-bag">🎒</span>
          <div className="sm-hero-shadow"></div>
        </div>
      </div>

      {/* ── DASHBOARD CARDS ── */}
      <main className="sm-main">
        <div className="sm-section-title">Quick Actions</div>
        <div className="sm-cards-grid">
          {dashCards.map((card) => (
            <div
              key={card.title}
              className={`sm-card ${card.color}`}
              onClick={() => navigate(card.path)}
            >
              <div className="sm-card-icon">{card.icon}</div>
              <div className="sm-card-title">{card.title}</div>
              <div className="sm-card-desc">{card.desc}</div>
              <div className="sm-card-arrow">→</div>
            </div>
          ))}
        </div>
      </main>

    </div>
  );
};

export default StudentMenu;