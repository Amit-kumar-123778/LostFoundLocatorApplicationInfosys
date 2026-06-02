import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllStudents, deleteUser } from "../../Services/LoginServices";

const StudentReport = () => {
    const navigate = useNavigate();
    const [lostFoundUser, setLostFoundUser] = useState([]);

    useEffect(() => {
        getAllStudents().then((response) => {
            setLostFoundUser(response.data);
        }).catch((err) => {
            console.error("Error fetching students:", err);
        });
    }, []);

    const removeStudent = (id) => {
        deleteUser(id).then(() => {
            setLostFoundUser(lostFoundUser.filter((student) => student.username !== id));
        });
    }

    return (
        <div style={{ padding: "20px", fontFamily: "Poppins, sans-serif" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <h2>Student Report</h2>
                <button
                    onClick={() => navigate('/admin-menu')}
                    style={{ background: "#f58c3a", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}
                >
                    Back
                </button>
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", borderRadius: "10px", overflow: "hidden" }}>
                <thead>
                    <tr style={{ background: "#f58c3a", color: "white" }}>
                        <th style={{ padding: "12px 16px", textAlign: "left" }}>Username</th>
                        <th style={{ padding: "12px 16px", textAlign: "left" }}>Email</th>
                        <th style={{ padding: "12px 16px", textAlign: "left" }}>Role</th>
                        <th style={{ padding: "12px 16px", textAlign: "left" }}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {lostFoundUser.length === 0 ? (
                        <tr>
                            <td colSpan="4" style={{ textAlign: "center", padding: "20px", color: "#888" }}>No students found</td>
                        </tr>
                    ) : (
                        lostFoundUser.map((student, index) => (
                            <tr key={index} style={{ background: index % 2 === 0 ? "#fff" : "#fff8f3", borderBottom: "1px solid #eee" }}>
                                <td style={{ padding: "12px 16px" }}>{student.username}</td>
                                <td style={{ padding: "12px 16px" }}>{student.email}</td>
                                <td style={{ padding: "12px 16px" }}>{student.role}</td>
                                <td style={{ padding: "12px 16px" }}>
                                    <button
                                        onClick={() => removeStudent(student.username)}
                                        style={{ background: "#e53935", color: "white", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default StudentReport;