import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getRole } from "../../Services/LoginServices";
import { getAllLostItems, getLostItemsByUsername } from "../../Services/LostItemService";
import "../../ComponentCSS/LostItemReport.css";

const LostItemReport = () => {
  const [itemList, setItemList] = useState([]);
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getRole().then((response) => {
      setRole(response.data);
      if (response.data === "Admin") {
        getAllLostItems().then((res) => setItemList(res.data));
      } else if (response.data === "Student") {
        getLostItemsByUsername().then((res) => setItemList(res.data));
      }
    });
  }, []);

  const returnBack = () => {
    if (role === "Admin") navigate("/admin-menu");
    else if (role === "Student") navigate("/student-menu");
  };

  return (
    <div className="lir-page-wrapper">

      {/* ── HEADER ── */}
      <header className="lir-header">
        <div className="lir-brand">
          <div className="lir-logo-circle">L</div>
          <span className="lir-brand-text">Lost &amp; Found Locator</span>
          <span className={`lir-badge ${role === "Admin" ? "lir-badge-admin" : "lir-badge-student"}`}>
            {role}
          </span>
        </div>
        <button className="lir-return-btn" onClick={returnBack}>← Return</button>
      </header>

      {/* ── MAIN CARD ── */}
      <main className="lir-main">
        <div className="lir-card">

          <div className="lir-card-header">
            <div className="lir-card-title">
              <span>🔍</span>
              {role === "Admin" ? "Admin Lost Item List" : "Student Lost Item List"}
            </div>
            <span className="lir-count-badge">{itemList.length} records</span>
          </div>

          <div className="lir-table-wrapper">
            <table className="lir-table">
              <thead>
                <tr>
                  <th>Item ID</th>
                  <th>Item Name</th>
                  <th>Category</th>
                  <th>Color</th>
                  <th>Brand</th>
                  <th>Location</th>
                  <th>Lost Date</th>
                  {role !== "Student" && <th>User</th>}
                  <th>Status</th>
                  {role === "Student" && <th>Search</th>}
                </tr>
              </thead>
              <tbody>
                {itemList.length === 0 ? (
                  <tr>
                    <td colSpan={role === "Student" ? 9 : 9} className="lir-empty">
                      No lost items found.
                    </td>
                  </tr>
                ) : (
                  itemList.map((item) => (
                    <tr key={item.lostItemId}>
                      <td><span className="lir-id-pill">#{item.lostItemId}</span></td>
                      <td className="lir-name">{item.lostItemName}</td>
                      <td>{item.category}</td>
                      <td>
                        <span className="lir-color-dot" style={{ background: item.color?.toLowerCase() }}></span>
                        {item.color}
                      </td>
                      <td>{item.brand}</td>
                      <td>📍 {item.location}</td>
                      <td>{item.lostDate}</td>
                      {role !== "Student" && (
                        <td><span className="lir-user-pill">👤 {item.username}</span></td>
                      )}
                      <td>
                        <span className={item.status ? "lir-status-found" : "lir-status-notfound"}>
                          {item.status ? "✔ Found" : "✘ Not Found"}
                        </span>
                      </td>
                      {role === "Student" && (
                        <td>
                          <Link to={`/search/${item.lostItemId}`}>
                            <button className="lir-search-btn">🔎 Search Find Item</button>
                          </Link>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="lir-footer">
            <button className="lir-return-btn" onClick={returnBack}>← Return</button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default LostItemReport;