import React, { useState } from "react";
import { ShieldCheck, Lock, User, ArrowRight, Sparkles, KeyRound, AlertCircle } from "lucide-react";
import { useData } from "../../context/DataContext";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const { loginAdmin, adminAuth } = useData();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  if (adminAuth?.isLoggedIn) {
    navigate("/admin/dashboard");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const result = loginAdmin(username, password);
    if (result.success) {
      navigate("/admin/dashboard");
    } else {
      setError(result.message);
    }
  }

  function handleDemoLogin() {
    loginAdmin("admin", "admin123");
    navigate("/admin/dashboard");
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <div className="admin-brand-icon">
            <ShieldCheck size={28} color="#F5C518" />
          </div>
          <h2>Travel Nerve Kashmir</h2>
          <p>Administrator Portal & Payment Control Panel</p>
        </div>

        {error && (
          <div className="admin-error-box">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label>
              <User size={14} /> Username
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>
              <Lock size={14} /> Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-yellow w-full login-submit-btn">
            Sign In to Control Panel <ArrowRight size={16} />
          </button>
        </form>

        <div className="demo-login-divider">
          <span>or use instant access</span>
        </div>

        <button
          type="button"
          onClick={handleDemoLogin}
          className="btn btn-outline-dark w-full demo-login-btn"
        >
          <Sparkles size={16} color="#F5C518" /> One-Click Demo Admin Login
        </button>

        <div className="admin-credentials-hint">
        </div>
      </div>
    </div>
  );
}
