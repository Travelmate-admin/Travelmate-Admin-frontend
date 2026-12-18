import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  IconDashboard, IconTicket, IconCar, IconFlag, IconUsers, IconLogout, IconMenu, IconX, IconRupee, IconPlan,
} from "./Icons";
import "./Layout.css";

const NAV = [
  { to: "/", label: "Dashboard", icon: IconDashboard, end: true },
  { to: "/income", label: "Income", icon: IconRupee },
  { to: "/plans", label: "Plans & Pricing", icon: IconPlan },
  { to: "/coupons", label: "Coupons", icon: IconTicket },
  { to: "/rides", label: "Rides & Bookings", icon: IconCar },
  { to: "/bus-routes", label: "Bus Routes", icon: IconCar },
  { to: "/reports", label: "Reports", icon: IconFlag },
  { to: "/users", label: "Users", icon: IconUsers },
];

const TITLES = {
  "/": "Dashboard",
  "/income": "Income & Revenue",
  "/plans": "Plans & Pricing",
  "/coupons": "Coupon Management",
  "/rides": "Rides & Bookings",
  "/bus-routes": "Bus Routes",
  "/reports": "User Reports",
  "/users": "Users",
};

export default function Layout() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);

  return (
    <div className="layout">
      {open && <div className="scrim" onClick={() => setOpen(false)} />}

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">
          <img className="brand-mark" src="/favicon.png" alt="Vooggly" />
          <div>
            <div className="brand-name">Vooggly</div>
            <div className="brand-sub">Admin Panel</div>
          </div>
          <button className="sidebar-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <IconX size={20} />
          </button>
        </div>

        <nav className="nav">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="who">
            <div className="who-avatar">{(user || "A")[0].toUpperCase()}</div>
            <div className="who-meta">
              <div className="who-name">{user || "Admin"}</div>
              <div className="who-role">Administrator</div>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm logout" onClick={() => setConfirmLogout(true)}>
            <IconLogout size={16} /> Sign out
          </button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">
            <IconMenu size={22} />
          </button>
          <h1 className="page-title">{TITLES[pathname] || "Admin"}</h1>
          <div className="topbar-right">
            <span className="env-pill">Live</span>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>

      {/* Sign-out confirmation */}
      {confirmLogout && (
        <div
          onClick={() => setConfirmLogout(false)}
          style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(15,15,30,0.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
        >
          <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" style={{
            width: "100%", maxWidth: 380, background: "#fff", borderRadius: 16,
            boxShadow: "0 24px 60px rgba(0,0,0,0.3)", padding: "24px 22px", textAlign: "center",
          }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", margin: "0 auto 14px", background: "#fef2f2", display: "flex", alignItems: "center", justifyContent: "center", color: "#dc2626" }} aria-hidden="true">
              <IconLogout size={24} />
            </div>
            <div style={{ fontSize: 17, fontWeight: 800, color: "#16181f", marginBottom: 6 }}>Sign out?</div>
            <div style={{ fontSize: 14, color: "#5b6070", lineHeight: 1.6, marginBottom: 22 }}>
              Are you sure you want to sign out of the admin panel?
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button type="button" onClick={() => setConfirmLogout(false)} style={{
                flex: 1, background: "#f1f2f6", color: "#16181f", border: "none", borderRadius: 11,
                padding: "12px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit",
              }}>Cancel</button>
              <button type="button" onClick={() => { setConfirmLogout(false); logout(); }} style={{
                flex: 1, background: "#dc2626", color: "#fff", border: "none", borderRadius: 11,
                padding: "12px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit",
              }}>Sign out</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
