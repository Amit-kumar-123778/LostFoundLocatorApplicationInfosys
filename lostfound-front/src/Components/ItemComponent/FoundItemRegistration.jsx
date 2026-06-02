import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUserId } from "../../Services/LoginServices";
import { generateFoundId, saveFoundItem } from "../../Services/FoundItemService";
import "../../ComponentCSS/FoundItemRegistration.css";

const FoundItemRegistration = () => {
  const navigate = useNavigate();

  const [newId,   setNewId]   = useState("");
  const [userId,  setUserId]  = useState("");
  const [flag,    setFlag]    = useState(false);
  const [fdate,   setFdate]   = useState(new Date().toISOString().split("T")[0]);
  const [errors,  setErrors]  = useState({});

  const [foundItem, setFoundItem] = useState({
    foundItemName: "",
    category: "",
    color: "",
    brand: "",
    location: "",
  });

  useEffect(() => {
    generateFoundId().then((res) => setNewId(res.data));
    getUserId().then((res) => setUserId(res.data));
  }, []);

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFoundItem((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    let tempErrors = {};
    let isValid = true;
    ["foundItemName", "category", "color", "brand", "location"].forEach((f) => {
      if (!foundItem[f].trim()) {
        tempErrors[f] = "This field is required";
        isValid = false;
      }
    });
    setErrors(tempErrors);
    return isValid;
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (!validate()) return;
    saveFoundItem({ ...foundItem, foundItemId: newId, username: userId, foundDate: fdate })
      .then(() => setFlag(true));
  };

  const fields = [
    { name: "foundItemName", placeholder: "Item Name",      icon: "📦" },
    { name: "category",      placeholder: "Category",       icon: "🏷️" },
    { name: "color",         placeholder: "Color",          icon: "🎨" },
    { name: "brand",         placeholder: "Brand",          icon: "🔖" },
    { name: "location",      placeholder: "Location Found", icon: "📍" },
  ];

  return (
    <div className="fi-page-wrapper">
      <div className="fi-glass-container">

        {/* LEFT: Branding — same gradient as login */}
        <div className="fi-visual-panel">
          <div className="fi-brand-header">
            <div className="fi-logo-circle">L</div>
            <span className="fi-brand-name">Lost &amp; Found Locator</span>
          </div>

          <div className="fi-illustration-area">
            <div className="fi-illustration-stack">
              <span className="fi-floating-search">🔍</span>
              <span className="fi-central-bag">📦</span>
              <div className="fi-ground-shadow"></div>
            </div>
          </div>

          <div className="fi-brand-slogan">
            <p>Found Something?</p>
            <p>Help Reunite It Today.</p>
          </div>

          {/* Auto-generated ID shown on left panel */}
          <div className="fi-id-pill">
            <span className="fi-id-label">Auto ID :</span>
            <span className="fi-id-value">{newId || "..."}</span>
          </div>
        </div>

        {/* RIGHT: Form — same white panel as login */}
        <div className="fi-form-panel">
          <div className="fi-form-inner">
            <h2 className="fi-welcome-greet">Report Found Item</h2>

            <form onSubmit={submitForm}>

              {fields.map((f) => (
                <div key={f.name}>
                  <div className="fi-field-group">
                    <span className="fi-field-icon">{f.icon}</span>
                    <input
                      type="text"
                      name={f.name}
                      placeholder={f.placeholder}
                      value={foundItem[f.name]}
                      onChange={onChangeHandler}
                    />
                  </div>
                  {errors[f.name] && (
                    <p className="fi-error-hint">{errors[f.name]}</p>
                  )}
                </div>
              ))}

              {/* Date */}
              <div className="fi-field-group">
                <span className="fi-field-icon">📅</span>
                <input
                  type="date"
                  value={fdate}
                  onChange={(e) => setFdate(e.target.value)}
                />
              </div>

              {/* Buttons */}
              <button type="submit" className="fi-action-btn">
                Submit Report
              </button>

              <button
                type="button"
                className="fi-return-btn"
                onClick={() => navigate("/student-menu")}
              >
                ← Return to Dashboard
              </button>
            </form>

            {/* Success */}
            {flag && (
              <div className="fi-success-box">
                <p>✔ Item submitted successfully!</p>
                <button className="fi-go-btn" onClick={() => navigate("/student-menu")}>
                  Go to Dashboard ›
                </button>
              </div>
            )}

            <div className="fi-ui-divider"></div>
            <p className="fi-signup-prompt">
              Wrong page?{" "}
              <span onClick={() => navigate("/lost-entry")}>Report Lost Item ›</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FoundItemRegistration;