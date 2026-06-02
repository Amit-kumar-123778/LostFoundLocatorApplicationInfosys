import React, { useState, useEffect } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import { getRole, getUserDetails } from "../../Services/LoginServices";
import "./ChatMessage.css";
import { useNavigate } from "react-router-dom";

let stompClient = null;

const ChatMessage = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState("");
    const [username, setUsername] = useState("");
    const [messages, setMessages] = useState(() => {
        const saved = localStorage.getItem("chatMessages");
        return saved ? JSON.parse(saved) : [];
    });
    const [input, setInput] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchUserRole = () => {
        getRole()
            .then((response) => setRole(response.data))
            .catch((err) => console.error("Role fetch failed:", err));
    };

    useEffect(() => {
        localStorage.setItem("chatMessages", JSON.stringify(messages));
    }, [messages]);

    useEffect(() => {
        let cancelled = false;

        const timeout = setTimeout(() => {
            if (!cancelled) {
                setLoading(false);
                setError("Request timed out. Is your backend running on port 9595?");
            }
        }, 5000);

        fetchUserRole();

        const fetchUserDetails = async () => {
            try {
                const response = await getUserDetails();
                const user = response.data?.username || response.data?.name || response.data;
                if (!cancelled) {
                    if (user) {
                        setUsername(user);
                        connect(user);
                    } else {
                        setError("Username not found in API response.");
                    }
                }
            } catch (err) {
                if (!cancelled) {
                    setError("Failed to fetch user details: " + (err.message || "Unknown error"));
                }
            } finally {
                if (!cancelled) {
                    clearTimeout(timeout);
                    setLoading(false);
                }
            }
        };

        fetchUserDetails();

        return () => {
            cancelled = true;
            clearTimeout(timeout);
            if (stompClient) {
                stompClient.deactivate();
                stompClient = null;
            }
        };
    }, []);

    const connect = (autoName) => {
        if (!autoName || !autoName.trim()) return;
        if (stompClient && stompClient.active) return;

        const socket = new SockJS("http://localhost:9595/lostfound/ws");

        stompClient = new Client({
            webSocketFactory: () => socket,
            reconnectDelay: 5000,
            onConnect: () => {
                stompClient.publish({
                    destination: "/app/register",
                    body: JSON.stringify({ sender: autoName }),
                });
                stompClient.subscribe("/topic/messages", (payload) => {
                    const msg = JSON.parse(payload.body);
                    setMessages((prev) => [...prev, msg]);
                });
                stompClient.subscribe("/topic/users", (payload) => {
                    const list = JSON.parse(payload.body);
                    setUsers(list);
                });
            },
            onStompError: (frame) => {
                console.error("Broker error:", frame.headers["message"]);
            },
        });

        stompClient.activate();
    };

    const sendMessage = () => {
        if (!stompClient || !stompClient.connected) return;
        if (!input.trim()) return;
        stompClient.publish({
            destination: "/app/sendMessage",
            body: JSON.stringify({ sender: username, content: input }),
        });
        setInput("");
    };

    const returnBack = () => {
        if (role === "Admin") navigate("/admin-menu");
        else navigate("/student-menu");
    };

    if (loading) {
        return (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", flexDirection: "column", gap: "12px" }}>
                <div style={{ width: "40px", height: "40px", border: "4px solid #f58c3a", borderTop: "4px solid transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
                <p style={{ color: "#555", fontFamily: "Poppins, sans-serif" }}>Loading user details...</p>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", flexDirection: "column", gap: "16px", fontFamily: "Poppins, sans-serif" }}>
                <div style={{ background: "#fff3f3", border: "1px solid #f58c3a", borderRadius: "12px", padding: "30px 40px", textAlign: "center", maxWidth: "400px" }}>
                    <h3 style={{ color: "#e53935" }}>Something went wrong</h3>
                    <p style={{ color: "#555" }}>{error}</p>
                    <button onClick={() => window.location.reload()} style={{ marginTop: "12px", background: "#f58c3a", color: "white", border: "none", padding: "10px 24px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="chat-container">
            <div className="chat-room">
                <div className="sidebar">
                    <h3>Online Users</h3>
                    <ul>
                        {users.map((u, index) => (
                            <li key={index} className="user-item">{u}</li>
                        ))}
                    </ul>
                </div>

                <div className="chat-content">
                    <div className="chat-header">
                        <span>Chat Room</span>
                        <button onClick={returnBack}>Back</button>
                    </div>

                    <div className="messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`message ${msg.sender === username ? "self" : "other"}`}>
                                <strong>{msg.sender}:</strong> {msg.content}
                            </div>
                        ))}
                    </div>

                    <div className="input-area">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type a message..."
                            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                        />
                        <button onClick={sendMessage}>Send</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatMessage;

