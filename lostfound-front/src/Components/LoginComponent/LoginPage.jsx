
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validateUser } from "../../Services/LoginServices";
import "../../ComponentCSS/LoginPage.css";
//import "../../DisplayView.css";

const LoginPage = () => {
  let navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });
  const [flag, setFlag] = useState(true);

  const validateLogin = (e) => {
    e.preventDefault();
    validateUser(loginData.username, loginData.password).then((response) => {
      let role = String(response.data);
      if (role === "Admin") navigate("/admin-menu");
      else if (role === "Student") navigate("/student-menu");
      else setFlag(false);
    });
  };

  const onChangeHandler = (event) => {
    setFlag(true);
    const { name, value } = event.target;
    setLoginData((values) => ({ ...values, [name]: value }));
  };

  const handleValidation = (event) => {
    event.preventDefault();
    let tempErrors = {};
    let isValid = true;
    if (!loginData.username.trim()) {
      tempErrors.username = "User Name is required";
      isValid = false;
    }
    if (!loginData.password.trim()) {
      tempErrors.password = "Password is required";
      isValid = false;
    }
    setErrors(tempErrors);
    if (isValid) validateLogin(event);
  };

  return (
    <div className="study-page-wrapper">
      <div className="glass-login-container">
        
        {/* LEFT: Branding Area */}
        <div className="academic-visual-panel">
          <div className="brand-header-flex">
             <div className="logo-icon-circle">L</div>
             <span>Lost & Found Locator</span>
          </div>
          
          <div className="illustration-box">
             <span className="floating-search">🔍</span>
             <span className="central-bag">🎒</span>
             <div className="ground-shadow"></div>
          </div>

          <div className="brand-slogan">
            <p>Find What You Lost,</p>
            <p>Return What You Found.</p>
          </div>
        </div>

        {/* RIGHT: Login Form */}
        <div className="login-form-panel">
          <div className="form-inner-wrapper">
            <h2 className="welcome-greet">Welcome Back!</h2>
            
            <form onSubmit={handleValidation}>
              <div className="modern-field-group">
                <span className="field-icon">👤</span>
                <input
                  type="text"
                  placeholder="Username"
                  name="username"
                  value={loginData.username}
                  onChange={onChangeHandler}
                />
              </div>
              {errors.username && <p className="error-hint">{errors.username}</p>}

              <div className="modern-field-group">
                <span className="field-icon">🔒</span>
                <input
                  type="password"
                  placeholder="Password"
                  name="password"
                  value={loginData.password}
                  onChange={onChangeHandler}
                />
              </div>
              {errors.password && <p className="error-hint">{errors.password}</p>}

              <button type="submit" className="login-action-btn">
                Login
              </button>
            </form>

            <div className="footer-navigation">
              <p className="forgot-pwd" onClick={() => navigate("/forgot-password")}>Forgot Password?</p>
              
              {!flag && <p className="error-hint center">Invalid Credentials</p>}

              <div className="ui-divider"></div>

              <p className="signup-prompt">
                New User? <span onClick={() => navigate("/register")}>Register here ›</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;