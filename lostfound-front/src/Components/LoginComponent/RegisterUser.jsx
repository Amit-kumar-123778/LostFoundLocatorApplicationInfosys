import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { registerNewUser } from "../../Services/LoginServices";
import "../../ComponentCSS/RegisterUser.css";

const RegisterUser = () => {
  const [lostFoundUser, setLostFoundUser] = useState({
    username: "",
    password: "",
    personalName: "",
    email: "",
    role: "",
  });

  const [flag, setFlag] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail|yahoo|outlook|hotmail)\.com$/;

  useEffect(() => {
    setFlag(false);
  }, []);

  const onChangeHandler = (event) => {
    event.persist();
    setFlag(false);
    const { name, value } = event.target;
    setLostFoundUser((values) => ({ ...values, [name]: value }));
  };

  const createNewUser = (event) => {
    event.preventDefault();
    if (lostFoundUser.password === confirmPassword) {
      registerNewUser(lostFoundUser).then(() => {
        setFlag(true);
      });
    }
  };

  const handleValidation = (event) => {
    event.preventDefault();
    let tempErrors = {};
    let isValid = true;

    if (!lostFoundUser.username.trim()) {
      tempErrors.username = "Username is required";
      isValid = false;
    }

    if (!lostFoundUser.password.trim()) {
      tempErrors.password = "Password is required";
      isValid = false;
    } else if (lostFoundUser.password.length < 5 || lostFoundUser.password.length > 10) {
      tempErrors.password = "Password must be 5–10 characters";
      isValid = false;
    } else if (lostFoundUser.password !== confirmPassword) {
      tempErrors.password = "Passwords do not match";
      isValid = false;
    }

    if (!confirmPassword.trim()) {
      tempErrors.confirmPassword = "Please confirm your password";
      isValid = false;
    }

    if (!lostFoundUser.personalName.trim()) {
      tempErrors.personalName = "Full name is required";
      isValid = false;
    }

    if (!lostFoundUser.email.trim()) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!emailPattern.test(lostFoundUser.email)) {
      tempErrors.email = "Invalid email format";
      isValid = false;
    }

    if (!lostFoundUser.role.trim()) {
      tempErrors.role = "Role is required";
      isValid = false;
    }

    setErrors(tempErrors);
    if (isValid) createNewUser(event);
  };

  return (
    <div className="reg-page-wrapper">
      <div className="reg-glass-container">

        {/* LEFT: Branding Panel — same as LoginPage */}
        <div className="reg-visual-panel">
          <div className="reg-brand-header">
            <div className="reg-logo-circle">L</div>
            <span className="reg-brand-name">Lost &amp; Found Locator</span>
          </div>

          <div className="reg-illustration-area">
            <div className="reg-illustration-stack">
              <span className="reg-mag-glass">🔍</span>
              <span className="reg-backpack">🎒</span>
              <div className="reg-icon-shadow"></div>
            </div>
          </div>

          <div className="reg-brand-tagline">
            <p>Join the Community.</p>
            <p>Help Reunite Lost Items.</p>
          </div>
        </div>

        {/* RIGHT: Register Form */}
        <div className="reg-form-panel">
          <div className="reg-form-inner">
            <h2 className="reg-welcome-greet">Create Account</h2>

            <form onSubmit={handleValidation}>

              {/* Username */}
              <div className="reg-field-group">
                <span className="reg-field-icon">👤</span>
                <input
                  type="text"
                  placeholder="Username"
                  name="username"
                  value={lostFoundUser.username}
                  onChange={onChangeHandler}
                />
              </div>
              {errors.username && <p className="reg-error-hint">{errors.username}</p>}

              {/* Password */}
              <div className="reg-field-group">
                <span className="reg-field-icon">🔒</span>
                <input
                  type="password"
                  placeholder="Password"
                  name="password"
                  value={lostFoundUser.password}
                  onChange={onChangeHandler}
                />
              </div>
              {errors.password && <p className="reg-error-hint">{errors.password}</p>}

              {/* Confirm Password */}
              <div className="reg-field-group">
                <span className="reg-field-icon">🔑</span>
                <input
                  type="password"
                  placeholder="Confirm Password"
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              {errors.confirmPassword && <p className="reg-error-hint">{errors.confirmPassword}</p>}

              {/* Full Name */}
              <div className="reg-field-group">
                <span className="reg-field-icon">🙍</span>
                <input
                  type="text"
                  placeholder="Full Name"
                  name="personalName"
                  value={lostFoundUser.personalName}
                  onChange={onChangeHandler}
                />
              </div>
              {errors.personalName && <p className="reg-error-hint">{errors.personalName}</p>}

              {/* Email */}
              <div className="reg-field-group">
                <span className="reg-field-icon">📧</span>
                <input
                  type="text"
                  placeholder="Email Address"
                  name="email"
                  value={lostFoundUser.email}
                  onChange={onChangeHandler}
                />
              </div>
              {errors.email && <p className="reg-error-hint">{errors.email}</p>}

              {/* Role */}
              <div className="reg-field-group">
                <span className="reg-field-icon">🎭</span>
                <input
                  list="reg-role-list"
                  placeholder="Select Role"
                  name="role"
                  value={lostFoundUser.role}
                  onChange={onChangeHandler}
                />
                <datalist id="reg-role-list">
                  <option value="Student" />
                  <option value="Admin" />
                </datalist>
              </div>
              {errors.role && <p className="reg-error-hint">{errors.role}</p>}

              <button type="submit" className="reg-action-btn">
                Register
              </button>
            </form>

            <div className="reg-footer-nav">
              <div className="reg-ui-divider"></div>

              {flag && (
                <div className="reg-success-box">
                  <p>🎉 Account created successfully!</p>
                  <button className="reg-go-login-btn" onClick={() => navigate("/")}>
                    Go to Login ›
                  </button>
                </div>
              )}

              <p className="reg-signup-prompt">
                Already have an account?{" "}
                <span onClick={() => navigate("/")}>Login here ›</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RegisterUser;