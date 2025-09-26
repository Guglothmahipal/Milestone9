// src/Components/UserSignup.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style.css";

export default function UserSignup() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    setMsg("");
    if (!phone) return setMsg("Please enter phone number first.");
    try {
      const res = await fetch("http://localhost:5000/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpSent(true);
        setMsg(data.message || "OTP sent to your mobile.");
      } else {
        setMsg(data.error || "Failed to send OTP.");
      }
    } catch (err) {
      setMsg("Network error: " + (err.message || err));
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setMsg("");

    if (!otpSent) return setMsg("Please send OTP to your mobile first.");
    if (!otp) return setMsg("Please enter the OTP you received.");
    if (!name || !phone || !password || !confirm) return setMsg("Please fill required fields.");
    if (password !== confirm) return setMsg("Passwords do not match.");

    try {
      const res = await fetch("http://localhost:5000/signup/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: name,
          phone,
          email: email || null, // optional
          password,
          otp, // backend should verify OTP
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg(data.message || "Account created. Redirecting to login...");
        setTimeout(() => navigate("/login"), 1200);
      } else {
        setMsg(data.error || "Signup failed");
      }
    } catch (err) {
      setMsg("Network error: " + (err.message || err));
    }
  };

  return (
    <main className="usersignup-main">
      <section className="content-right">
        <div className="user-form-main">
          <div className="user-form-container">
            <h2>User Signup</h2>

            <form className="user-form" onSubmit={handleSignup}>
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />

              <label>Mobile Number</label>
              <input type="tel" placeholder="+91xxxxxxxxxx" value={phone} onChange={(e) => setPhone(e.target.value)} required />

              {!otpSent ? (
                <button type="button" className="create-account-btn mt-2" onClick={handleSendOtp}>Send OTP</button>
              ) : (
                <>
                  <label>Enter OTP</label>
                  <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
                </>
              )}

              <label>Email (optional)</label>
              <input type="email" placeholder="Enter email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} />

              <label>Password</label>
              <input type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required />

              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />

              <button type="submit" className="create-account-btn mt-3">Create Account</button>

              {msg && <div style={{ marginTop: 12 }}>{msg}</div>}

              <div className="signup-link" style={{ marginTop: 12 }}>
                Already registered? <Link to="/login">Login</Link>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
