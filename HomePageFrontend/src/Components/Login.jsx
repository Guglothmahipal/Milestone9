import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style.css";

function Login() {
  const [activeTab, setActiveTab] = useState("email"); // default login tab
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(0);

  // countdown effect
  useEffect(() => {
    let interval = null;
    if (otpSent && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [otpSent, timer]);

  // format timer mm:ss
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // handle send otp
  const handleSendOtp = () => {
    setOtpSent(true);
    setTimer(120); // 2 mins countdown
  };

  return (
    <section className="login-main">
      <div className="login-card-main">
        <div className="login-card">
          <div className="login-card-container">
            <h2>Login</h2>

            {/* Tabs */}
            <ul className="nav nav-tabs">
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "email" ? "active" : ""}`}
                  onClick={() => setActiveTab("email")}
                >
                  Email + Password
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "mobilePass" ? "active" : ""}`}
                  onClick={() => setActiveTab("mobilePass")}
                >
                  Mobile + Password
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "mobileOtp" ? "active" : ""}`}
                  onClick={() => setActiveTab("mobileOtp")}
                >
                  Mobile + OTP
                </button>
              </li>
            </ul>

            <div className="tab-content p-3">
              {/* Email + Password */}
              {activeTab === "email" && (
                <form className="login-form">
                  <label>Email Address</label>
                  <input type="email" placeholder="Enter your email" />

                  <label>Password</label>
                  <input type="password" placeholder="Enter password" />

                  {/* Forgot password link */}
                  <div className="mb-3">
                    <Link to="/forgot-password" className="text-warning">
                      Forgot your password?
                    </Link>
                  </div>

                  <button type="submit" className="create-account-btn">
                    Login
                  </button>
                </form>
              )}

              {/* Mobile + Password */}
              {activeTab === "mobilePass" && (
                <form className="login-form">
                  <label>Mobile Number</label>
                  <input type="text" placeholder="Enter your mobile number" />

                  <label>Password</label>
                  <input type="password" placeholder="Enter password" />

                  {/* Forgot password link */}
                  <div className="mb-3">
                    <Link to="/forgot-password" className="text-warning">
                      Forgot your password?
                    </Link>
                  </div>

                  <button type="submit" className="create-account-btn">
                    Login
                  </button>
                </form>
              )}

              {/* Mobile + OTP */}
              {activeTab === "mobileOtp" && (
                <form className="login-form">
                  <label>Mobile Number</label>
                  <input type="text" placeholder="Enter your mobile number" />

                  {!otpSent ? (
                    <button
                      type="button"
                      className="create-account-btn mt-2"
                      onClick={handleSendOtp}
                    >
                      Send OTP
                    </button>
                  ) : (
                    <>
                      <label className="mt-3">Enter OTP</label>
                      <input type="text" placeholder="Enter received OTP" />

                      <button type="submit" className="create-account-btn">
                        Verify OTP
                      </button>

                      <div className="mt-2 text-muted">
                        {timer > 0 ? (
                          <>⏳ Expires in {formatTime(timer)}</>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-link p-0"
                            onClick={handleSendOtp}
                          >
                            Resend OTP
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </form>
              )}
            </div>

            {/* Signup Link */}
            <div className="signup-link mt-3">
              Don't have an Account? <Link to="/signupchoice">Signup</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;
