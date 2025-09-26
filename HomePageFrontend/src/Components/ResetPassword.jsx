import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="resetpassword-main">
      <div className="resetpassword-container">
        <h2>Reset Password</h2>
        {error && <p className="error">{error}</p>}

        <form onSubmit={handleReset}>
          <label>New Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit" className="reset-btn">
            Reset Password
          </button>
        </form>
      </div>
    </main>
  );
}

export default ResetPassword;
