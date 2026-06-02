import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUserDetails } from "../../Services/LoginServices";
import "../../ComponentCSS/StudentMenu.css";

const PersonalDetails = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        getUserDetails().then((response) => {
            setUser(response.data);
        }).catch((err) => {
            console.error("Error fetching user details:", err);
        });
    }, []);

    return (
        <div className="sm-wrapper">

            <header className="sm-header">
                <div className="sm-brand">
                    <div className="sm-logo-circle">L</div>
                    <span className="sm-brand-text">Lost &amp; Found Locator</span>
                    <span className="sm-badge">Student</span>
                </div>
                <button className="sm-logout-btn" onClick={() => navigate('/student-menu')}>
                    ← Back
                </button>
            </header>

            <div style={{ padding: "40px 36px" }}>

                <div className="sm-hero" style={{ marginBottom: "32px", marginTop: "0" }}>
                    <div className="sm-hero-text">
                        <h1 className="sm-hero-title">Personal Details</h1>
                        <p className="sm-hero-sub">View your account information</p>
                    </div>
                    <div className="sm-hero-illustration">
                        <span className="sm-hero-bag">👤</span>
                        <span className="sm-hero-mag">✨</span>
                    </div>
                </div>

                {user ? (
                    <div style={{
                        background: "rgba(255,255,255,0.92)",
                        backdropFilter: "blur(8px)",
                        borderRadius: "20px",
                        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                        padding: "36px 40px",
                        width: "100%",
                        boxSizing: "border-box",
                        borderTop: "4px solid #4c6ef5"
                    }}>
                        {[
                            { icon: "👤", label: "Username", value: user.username },
                            { icon: "📧", label: "Email",    value: user.email },
                            { icon: "🎓", label: "Role",     value: user.role },
                        ].map((item, index, arr) => (
                            <div key={item.label} style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "20px",
                                padding: "20px 0",
                                borderBottom: index !== arr.length - 1 ? "1px solid #f1f3f5" : "none"
                            }}>
                                <div style={{
                                    width: "48px",
                                    height: "48px",
                                    background: "#e7f5ff",
                                    borderRadius: "12px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "22px",
                                    flexShrink: 0
                                }}>
                                    {item.icon}
                                </div>

                                <div style={{ flex: 1, textAlign: "left" }}>
                                    <div style={{
                                        fontSize: "11px",
                                        fontWeight: "700",
                                        color: "#868e96",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.8px",
                                        marginBottom: "6px"
                                    }}>
                                        {item.label}
                                    </div>
                                    <div style={{
                                        fontSize: "16px",
                                        fontWeight: "600",
                                        color: "#212529"
                                    }}>
                                        {item.value}
                                    </div>
                                </div>
                            </div>
                        ))}

                        <div style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "20px",
                            padding: "20px 0"
                        }}>
                            <div style={{
                                width: "48px",
                                height: "48px",
                                background: "#fff5f5",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "22px",
                                flexShrink: 0
                            }}>
                                🔒
                            </div>
                            <div style={{ flex: 1, textAlign: "left" }}>
                                <div style={{
                                    fontSize: "11px",
                                    fontWeight: "700",
                                    color: "#868e96",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.8px",
                                    marginBottom: "6px"
                                }}>
                                    Password
                                </div>
                                <div style={{ fontSize: "15px", color: "#868e96" }}>
                                    Password is stored securely and cannot be displayed
                                </div>
                            </div>
                        </div>

                    </div>
                ) : (
                    <div style={{
                        background: "rgba(255,255,255,0.92)",
                        borderRadius: "20px",
                        padding: "60px",
                        textAlign: "center",
                        color: "#868e96",
                        fontSize: "16px",
                        width: "100%",
                        boxSizing: "border-box"
                    }}>
                        Loading personal details...
                    </div>
                )}
            </div>
        </div>
    );
};

export default PersonalDetails;
