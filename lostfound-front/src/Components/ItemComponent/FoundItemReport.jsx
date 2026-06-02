import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllFoundItems } from "../../Services/FoundItemService";
import "../../ComponentCSS/FoundItemReport.css";

const FoundItemReport = () => {
  const [itemList, setItemList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllFoundItems().then((res) => setItemList(res.data));
  }, []);

  return (
    <div className="fir-page-wrapper">

      {/* ── HEADER ── */}
      <header className="fir-header">
        <div className="fir-brand">
          <div className="fir-logo-circle">L</div>
          <span className="fir-brand-text">Lost &amp; Found Locator</span>
          <span className="fir-badge">Found Items</span>
        </div>
        <button className="fir-return-btn" onClick={() => navigate(-1)}>
          ← Return
        </button>
      </header>

      {/* ── MAIN CARD ── */}
      <main className="fir-main">
        <div className="fir-card">

          {/* Card Title */}
          <div className="fir-card-header">
            <div className="fir-card-title">
              <span className="fir-title-icon">📍</span>
              Found Item List
            </div>
            <span className="fir-count-badge">{itemList.length} records</span>
          </div>

          {/* Table */}
          <div className="fir-table-wrapper">
            <table className="fir-table">
              <thead>
                <tr>
                  <th>Item ID</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Color</th>
                  <th>Brand</th>
                  <th>Location</th>
                  <th>Found Date</th>
                  <th>User</th>
                </tr>
              </thead>
              <tbody>
                {itemList.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="fir-empty">
                      No found items recorded yet.
                    </td>
                  </tr>
                ) : (
                  itemList.map((item) => (
                    <tr key={item.foundItemId}>
                      <td><span className="fir-id-pill">{item.foundItemId}</span></td>
                      <td className="fir-name">{item.foundItemName}</td>
                      <td>{item.category}</td>
                      <td>
                        <span className="fir-color-dot" style={{ background: item.color?.toLowerCase() }}></span>
                        {item.color}
                      </td>
                      <td>{item.brand}</td>
                      <td>📍 {item.location}</td>
                      <td>{item.foundDate}</td>
                      <td><span className="fir-user-pill">👤 {item.username}</span></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </main>

    </div>
  );
};

export default FoundItemReport;