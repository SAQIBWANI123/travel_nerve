import React from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  MapPin,
  CreditCard,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Menu,
  X,
  FileText
} from "lucide-react";
import { useData } from "../../context/DataContext";

export default function AdminLayout() {
  const { adminAuth, logoutAdmin, bookings } = useData();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Auth Protection Guard
  if (!adminAuth?.isLoggedIn) {
    return (
      <div className="admin-access-denied">
        <div className="card text-center" style={{ padding: 40, maxWidth: 460, margin: "100px auto" }}>
          <ShieldCheck size={48} color="#F5C518" style={{ margin: "0 auto 16px" }} />
          <h2>Admin Authentication Required</h2>
          <p style={{ color: "var(--gray)", marginBottom: 24 }}>
            Please log in with administrator credentials to access package management, payments, and destination controls.
          </p>
          <Link to="/admin/login" className="btn btn-yellow w-full">
            Go to Admin Login
          </Link>
        </div>
      </div>
    );
  }

  const pendingPayments = bookings.filter((b) => b.status === "Pending Verification").length;

  function handleLogout() {
    logoutAdmin();
    navigate("/admin/login");
  }

  return (
    <div className="admin-layout">
      {/* Admin Sidebar */}
      <aside className={`admin-sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="admin-sidebar-header">
          <div className="admin-logo">
            <ShieldCheck size={24} color="#F5C518" />
            <div>
              <strong>Travel Nerve</strong>
              <small>Control Desk v2.0</small>
            </div>
          </div>
          <button
            className="mobile-close-sidebar"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="admin-nav">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileOpen(false)}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/admin/packages"
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileOpen(false)}
          >
            <Package size={18} />
            <span>Tour Packages</span>
          </NavLink>

          <NavLink
            to="/admin/destinations"
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileOpen(false)}
          >
            <MapPin size={18} />
            <span>Destinations</span>
          </NavLink>

          <NavLink
            to="/admin/payments"
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileOpen(false)}
          >
            <CreditCard size={18} />
            <span>Payments & Bookings</span>
            {pendingPayments > 0 && (
              <span className="badge-count-pulse">{pendingPayments}</span>
            )}
          </NavLink>

          <NavLink
            to="/admin/settings"
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileOpen(false)}
          >
            <Settings size={18} />
            <span>UPI & Global Settings</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" target="_blank" className="view-live-site-link">
            <ExternalLink size={15} /> View Live Website
          </Link>
          <button className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main-area">
        <header className="admin-header-bar">
          <button
            className="admin-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <Menu size={22} />
          </button>

          <div className="admin-header-title">
            <span>Himalayan Tour Management System</span>
          </div>

          <div className="admin-header-user">
            <div className="user-avatar">AD</div>
            <div className="user-info">
              <strong>{adminAuth.user?.name || "Administrator"}</strong>
              <small>Super Admin</small>
            </div>
          </div>
        </header>

        <main className="admin-page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
