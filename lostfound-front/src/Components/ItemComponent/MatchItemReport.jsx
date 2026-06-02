import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllMatchItems } from "../../Services/MatchItemService";
import "../../ComponentCSS/MatchItemReport.css";

const MatchItemReport = () => {
  const [list, setList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllMatchItems().then((res) => setList(res.data));
  }, []);

  return (
    <div className="mir-page-wrapper">

      {/* ── HEADER ── */}
      <header className="mir-header">
        <div className="mir-brand">
          <div className="mir-logo-circle">L</div>
          <span className="mir-brand-text">Lost &amp; Found Locator</span>
          <span className="mir-badge">Matched Items</span>
        </div>
        <button className="mir-return-btn" onClick={() => navigate(-1)}>← Return</button>
      </header>

      {/* ── MAIN CARD ── */}
      <main className="mir-main">
        <div className="mir-card">

          <div className="mir-card-header">
            <div className="mir-card-title">
              <span>🔗</span> Matched Items Report
            </div>
            <span className="mir-count-badge">{list.length} records</span>
          </div>

          <div className="mir-table-wrapper">
            <table className="mir-table">
              <thead>
                <tr>
                  <th>Lost Item ID</th>
                  <th>Found Item ID</th>
                  <th>Item Name</th>
                  <th>Category</th>
                  <th>Lost User</th>
                  <th>Found User</th>
                  <th>Match</th>
                </tr>
              </thead>
              <tbody>
                {list.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="mir-empty">
                      No matched items found.
                    </td>
                  </tr>
                ) : (
                  list.map((item, index) => (
                    <tr key={index}>
                      <td><span className="mir-id-pill mir-lost-pill">Lost #{item.lostItemId}</span></td>
                      <td><span className="mir-id-pill mir-found-pill">Found #{item.foundItemId}</span></td>
                      <td className="mir-name">{item.itemName}</td>
                      <td><span className="mir-cat-pill">{item.category}</span></td>
                      <td><span className="mir-user-pill">👤 {item.lostUsername}</span></td>
                      <td><span className="mir-user-pill">👤 {item.foundUsername}</span></td>
                      <td><span className="mir-match-pill">✔ Matched</span></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mir-footer">
            <button className="mir-return-btn" onClick={() => navigate(-1)}>← Return</button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default MatchItemReport;