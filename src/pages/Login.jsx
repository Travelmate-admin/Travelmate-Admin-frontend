import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { IconLoader, IconAlert } from "../components/Icons";
import "./Login.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      await login(form.username.trim(), form.password);
      navigate("/", { replace: true });
    } catch (e2) {
      const api = import.meta.env.VITE_API_URL || "http://localhost:5000";
      let msg;
      if (e2.response) {
        if (e2.response.status === 401) msg = "Invalid username or password.";
        else if (e2.response.status === 404)
          msg = `Login route not found at ${api}. Restart the backend server so it loads the new /api/admin routes.`;
        else msg = e2.response.data?.message || `Server error (${e2.response.status}).`;
      } else {
        msg = `Can't reach the backend at ${api}. Make sure the server is running and that VITE_API_URL is correct.`;
      }
      setErr(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="login-split">
        {/* ── Left brand panel ── */}
        <aside className="login-aside">
          <div className="login-aside__top">
            <div className="login-brand">
              <img className="login-logo" src="/favicon.png" alt="Vooggly" />
              <div className="login-brand-text">
                <span className="login-brand-name">Vooggly</span>
                <span className="login-brand-sub">Admin Panel</span>
              </div>
            </div>
          </div>

          <div className="login-aside__mid">
            <h1 className="login-aside__headline">
              Run your carpool network with confidence.
            </h1>
            <p className="login-aside__lead">
              Monitor rides, verify users and manage routes — all from one secure console.
            </p>

            <ul className="login-aside__list">
              <li><span className="login-dot" /> Live ride &amp; booking overview</li>
              <li><span className="login-dot" /> User and payment management</li>
              <li><span className="login-dot" /> Bus-route and corridor control</li>
            </ul>
          </div>

          <div className="login-aside__foot">
            <span className="login-lock">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
            </span>
            Secured access · Authorized administrators only
          </div>
        </aside>

        {/* ── Right form panel ── */}
        <section className="login-main">
          <div className="login-main__inner">
            <div className="login-brand login-brand--mobile">
              <img className="login-logo" src="/favicon.png" alt="Vooggly" />
              <div className="login-brand-text">
                <span className="login-brand-name">Vooggly</span>
                <span className="login-brand-sub">Admin Panel</span>
              </div>
            </div>

            <span className="login-eyebrow">Admin console</span>
            <h2 className="login-title">Welcome back</h2>
            <p className="login-subtitle">Sign in to continue to your dashboard.</p>

            <form className="login-form" onSubmit={submit}>
              {err && (
                <div className="login-error">
                  <IconAlert size={17} /> {err}
                </div>
              )}

              <div className="field">
                <label>Username</label>
                <div className="login-input">
                  <input
                    autoFocus
                    autoComplete="username"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                    placeholder="Enter your username"
                  />
                </div>
              </div>

              <div className="field">
                <label>Password</label>
                <div className="login-input">
                  <input
                    className="has-eye"
                    type={showPw ? "text" : "password"}
                    autoComplete="current-password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    className="login-input__eye"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    title={showPw ? "Hide password" : "Show password"}
                  >
                    {showPw ? (
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
                    ) : (
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                    )}
                  </button>
                </div>
              </div>

              <button className="btn btn-primary login-btn" disabled={loading}>
                {loading ? <IconLoader size={18} /> : "Sign in"}
              </button>
            </form>

            <p className="login-foot">Authorized access only · Vooggly Admin</p>
          </div>
        </section>
      </div>
    </div>
  );
}
