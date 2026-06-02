import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getLostItemById } from "../../Services/LostItemService";
import { getFoundItemsByLostItem } from "../../Services/FoundItemService";
import { saveMatchItem } from "../../Services/MatchItemService";
import "../../ComponentCSS/MatchItemSearch.css";

const MatchItemSearch = () => {
  const navigate = useNavigate();
  const param = useParams();
  const [flag, setFlag] = useState(false);
  const [claimedId, setClaimedId] = useState(null);

  const [lostItem, setLostItem] = useState({
    lostItemId: "", lostItemName: "", color: "", brand: "",
    category: "", location: "", username: "", lostDate: "", status: false,
  });

  const [foundItemDTOList, setFoundItemDTOList] = useState([]);

  useEffect(() => {
    getLostItemById(param.pid).then((res) => setLostItem(res.data));
    getFoundItemsByLostItem(param.pid).then((res) => setFoundItemDTOList(res.data));
  }, [param.pid]);

  const claimItem = (foundItemId, foundUser) => {
    const newMatchItem = {
      lostItemId: lostItem.lostItemId,
      foundItemId,
      itemName: lostItem.lostItemName,
      category: lostItem.category,
      lostUsername: lostItem.username,
      foundUsername: foundUser,
    };
    saveMatchItem(newMatchItem).then(() => {
      setClaimedId(foundItemId);
      setFlag(true);
    });
  };

  return (
    <div className="mis-page-wrapper">

      {/* ── HEADER ── */}
      <header className="mis-header">
        <div className="mis-brand">
          <div className="mis-logo-circle">L</div>
          <span className="mis-brand-text">Lost &amp; Found Locator</span>
          <span className="mis-badge">Item Search</span>
        </div>
        <button className="mis-return-btn" onClick={() => navigate("/lost-list")}>← Return</button>
      </header>

      <main className="mis-main">

        {/* ── SUCCESS BANNER ── */}
        {flag && (
          <div className="mis-success-banner">
            ✅ Item claimed successfully! The match has been recorded.
          </div>
        )}

        {/* ── LOST ITEM CARD ── */}
        <div className="mis-card">
          <div className="mis-card-header lost-header">
            <div className="mis-card-title">🔴 Student's Lost Item</div>
            <span className="mis-header-badge">Lost Item</span>
          </div>
          <div className="mis-table-wrapper">
            <table className="mis-table">
              <thead>
                <tr>
                  <th>Item ID</th><th>Item Name</th><th>Category</th>
                  <th>Color</th><th>Brand</th><th>Location</th>
                  <th>Lost Date</th><th>User</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="mis-id-pill mis-lost-id">#{lostItem.lostItemId}</span></td>
                  <td className="mis-name">{lostItem.lostItemName}</td>
                  <td>{lostItem.category}</td>
                  <td>
                    <span className="mis-color-dot" style={{ background: lostItem.color?.toLowerCase() }}></span>
                    {lostItem.color}
                  </td>
                  <td>{lostItem.brand}</td>
                  <td>📍 {lostItem.location}</td>
                  <td>{lostItem.lostDate}</td>
                  <td><span className="mis-user-pill">👤 {lostItem.username}</span></td>
                  <td><span className="mis-status-notfound">✘ Not Found</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ── FOUND ITEMS CARD ── */}
        <div className="mis-card">
          <div className="mis-card-header found-header">
            <div className="mis-card-title">🔵 Probable Matching Found Items</div>
            <span className="mis-header-badge">{foundItemDTOList.length} records</span>
          </div>
          <div className="mis-table-wrapper">
            <table className="mis-table">
              <thead>
                <tr>
                  <th>Item ID</th><th>Item Name</th><th>Category</th>
                  <th>Color</th><th>Brand</th><th>Location</th>
                  <th>Found Date</th><th>User</th><th>Status</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {foundItemDTOList.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="mis-empty">No matching found items.</td>
                  </tr>
                ) : (
                  foundItemDTOList.map((item) => (
                    <tr key={item.foundItemId}>
                      <td><span className="mis-id-pill mis-found-id">#{item.foundItemId}</span></td>
                      <td className="mis-name">{item.foundItemName}</td>
                      <td>{item.category}</td>
                      <td>
                        <span className="mis-color-dot" style={{ background: item.color?.toLowerCase() }}></span>
                        {item.color}
                      </td>
                      <td>{item.brand}</td>
                      <td>📍 {item.location}</td>
                      <td>{item.foundDate}</td>
                      <td><span className="mis-user-pill">👤 {item.username}</span></td>
                      <td>
                        {claimedId === item.foundItemId
                          ? <span className="mis-status-claimed">✔ Claimed</span>
                          : <span className="mis-status-notreturned">⏳ Not Returned</span>
                        }
                      </td>
                      <td>
                        <button
                          className="mis-claim-btn"
                          disabled={claimedId !== null}
                          onClick={() => claimItem(item.foundItemId, item.username)}
                        >
                          🤝 Claim
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="mis-footer">
            <button className="mis-return-btn" onClick={() => navigate("/lost-list")}>← Return</button>
          </div>
        </div>

      </main>
    </div>
  );
};

export default MatchItemSearch;