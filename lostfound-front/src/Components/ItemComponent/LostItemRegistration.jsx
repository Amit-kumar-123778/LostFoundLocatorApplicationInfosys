import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUserId } from "../../Services/LoginServices";
import { generateId, saveLostItem } from "../../Services/LostItemService";
import "../../ComponentCSS/LostItemRegistration.css";

const LostItemRegistration = () => {
  const navigate = useNavigate();

  const [flag,   setFlag]   = useState(false);
  const [errors, setErrors] = useState({});
  const [newId,  setNewId]  = useState("");
  const [userId, setUserId] = useState("");
  const [ldate,  setLdate]  = useState(new Date().toISOString().split("T")[0]);

  const [lostItem, setLostItem] = useState({
    lostItemName: "",
    category: "",
    color: "",
    brand: "",
    location: "",
    status: false,
  });

  useEffect(() => {
    generateId().then((res) => setNewId(res.data));
    getUserId().then((res) => setUserId(res.data));
    setFlag(false);
  }, []);

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setLostItem((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const lostItemSubmit = () => {
    saveLostItem({ ...lostItem, lostItemId: newId, username: userId, lostDate: ldate })
      .then(() => {
        setFlag(true);
        setLostItem({ lostItemName: "", category: "", color: "", brand: "", location: "", status: false });
        setErrors({});
      });
  };

  const handleValidation = (e) => {
    e.preventDefault();
    let tempErrors = {};
    let isValid = true;

    ["lostItemName", "category", "color", "brand", "location"].forEach((f) => {
      if (!lostItem[f].trim()) {
        tempErrors[f] = `${f === "lostItemName" ? "Item name" : f.charAt(0).toUpperCase() + f.slice(1)} is required`;
        isValid = false;
      }
    });

    setErrors(tempErrors);
    if (isValid) lostItemSubmit();
  };

  const fields = [
    { name: "lostItemName", placeholder: "Lost Item Name",  icon: "📦" },
    { name: "category",     placeholder: "Category",        icon: "🏷️" },
    { name: "color",        placeholder: "Color",           icon: "🎨" },
    { name: "brand",        placeholder: "Brand",           icon: "🔖" },
    { name: "location",     placeholder: "Lost Location",   icon: "📍" },
  ];

  return (
    <div className="li-page-wrapper">
      <div className="li-glass-container">

        {/* LEFT — same blue gradient as login */}
        <div className="li-visual-panel">
          <div className="li-brand-header">
            <div className="li-logo-circle">L</div>
            <span className="li-brand-name">Lost &amp; Found Locator</span>
          </div>

          <div className="li-illustration-area">
            <div className="li-illustration-stack">
              <span className="li-floating-search">🔍</span>
              <span className="li-central-bag">🎒</span>
              <div className="li-ground-shadow"></div>
            </div>
          </div>

          <div className="li-brand-slogan">
            <p>Lost Something?</p>
            <p>We'll Help You Find It.</p>
          </div>

          <div className="li-id-pill">
            <span className="li-id-label">Auto ID :</span>
            <span className="li-id-value">{newId || "..."}</span>
          </div>
        </div>

        {/* RIGHT — same white form panel as login */}
        <div className="li-form-panel">
          <div className="li-form-inner">
            <h2 className="li-welcome-greet">Report Lost Item</h2>

            <form onSubmit={handleValidation}>

              {fields.map((f) => (
                <div key={f.name}>
                  <div className={`li-field-group ${errors[f.name] ? "li-field-error" : ""}`}>
                    <span className="li-field-icon">{f.icon}</span>
                    <input
                      type="text"
                      name={f.name}
                      placeholder={f.placeholder}
                      value={lostItem[f.name]}
                      onChange={onChangeHandler}
                    />
                  </div>
                  {errors[f.name] && (
                    <p className="li-error-hint">{errors[f.name]}</p>
                  )}
                </div>
              ))}

              {/* Date */}
              <div className="li-field-group">
                <span className="li-field-icon">📅</span>
                <input
                  type="date"
                  value={ldate}
                  onChange={(e) => setLdate(e.target.value)}
                />
              </div>

              {/* Buttons */}
              <button type="submit" className="li-action-btn">
                Submit Report
              </button>
              <button
                type="button"
                className="li-return-btn"
                onClick={() => navigate("/student-menu")}
              >
                ← Return to Dashboard
              </button>
            </form>

            {/* Success */}
            {flag && (
              <div className="li-success-box">
                <p>✔ Lost item reported successfully!</p>
                <button className="li-go-btn" onClick={() => navigate("/student-menu")}>
                  Go to Dashboard ›
                </button>
              </div>
            )}

            <div className="li-ui-divider"></div>
            <p className="li-signup-prompt">
              Found something instead?{" "}
              <span onClick={() => navigate("/found-entry")}>Report Found Item ›</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LostItemRegistration;