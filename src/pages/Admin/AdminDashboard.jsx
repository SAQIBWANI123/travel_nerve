import React from "react";
import { Link } from "react-router-dom";
import {
  Package,
  MapPin,
  CreditCard,
  TrendingUp,
  DollarSign,
  Users,
  CheckCircle2,
  Clock,
  ArrowRight,
  Plus,
  QrCode,
  Sparkles,
  RotateCcw
} from "lucide-react";
import { useData } from "../../context/DataContext";

export default function AdminDashboard() {
  const { packages, destinations, bookings, paymentSettings, resetToDefaultData } = useData();

  const totalBookings = bookings.length;
  const verifiedBookings = bookings.filter((b) => b.status === "Deposit Verified" || b.status === "Paid in Full").length;
  const pendingBookings = bookings.filter((b) => b.status === "Pending Verification").length;
  
  // Calculate total revenue from verified deposits (assuming 5000 per verified booking)
  const totalRevenue = verifiedBookings * parseInt(paymentSettings.depositAmount || 5000);

  function handleReset() {
    if (window.confirm("Are you sure you want to reset all packages and destinations back to initial website defaults?")) {
      resetToDefaultData();
    }
  }

  return (
    <div className="admin-dashboard-page">
      <div className="admin-page-header">
        <div>
          <h1>Dashboard & System Overview</h1>
          <p>Real-time analytics for Kashmir & Ladakh bookings, packages, and payments.</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Link to="/admin/packages" className="btn btn-yellow">
            <Plus size={16} /> Add New Package
          </Link>
          <button onClick={handleReset} className="btn btn-outline-dark" title="Reset LocalStorage to original defaults">
            <RotateCcw size={15} /> Reset Data
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="admin-metrics-grid">
        <div className="metric-card">
          <div className="metric-icon" style={{ background: "rgba(245, 197, 24, 0.15)", color: "#d97706" }}>
            <DollarSign size={24} />
          </div>
          <div className="metric-data">
            <small>ESTIMATED REVENUE COLLECTED</small>
            <strong>₹{totalRevenue.toLocaleString()}</strong>
            <span className="metric-sub text-green">
              <TrendingUp size={12} /> {verifiedBookings} Verified Deposits
            </span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ background: "rgba(59, 130, 246, 0.15)", color: "#2563eb" }}>
            <CreditCard size={24} />
          </div>
          <div className="metric-data">
            <small>TOTAL BOOKINGS & QUOTES</small>
            <strong>{totalBookings}</strong>
            <span className="metric-sub">
              {pendingBookings > 0 ? (
                <strong style={{ color: "#eab308" }}>{pendingBookings} Pending Action</strong>
              ) : (
                "All Pending Cleared"
              )}
            </span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#059669" }}>
            <Package size={24} />
          </div>
          <div className="metric-data">
            <small>ACTIVE TOUR PACKAGES</small>
            <strong>{packages.length}</strong>
            <span className="metric-sub">
              {packages.filter((p) => p.region === "Ladakh").length} Ladakh • {packages.filter((p) => p.region === "Kashmir").length} Kashmir
            </span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ background: "rgba(168, 85, 247, 0.15)", color: "#7e22ce" }}>
            <MapPin size={24} />
          </div>
          <div className="metric-data">
            <small>CURATED DESTINATIONS</small>
            <strong>{destinations.length}</strong>
            <span className="metric-sub">
              High-Passes & Valleys
            </span>
          </div>
        </div>
      </div>

      {/* Quick Status & Recent Bookings */}
      <div className="dashboard-grid-two">
        {/* Recent Bookings Table */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3><CreditCard size={18} /> Recent Customer Bookings & Deposits</h3>
            <Link to="/admin/payments" className="view-all-link">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="admin-table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Package</th>
                  <th>Deposit</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(0, 5).map((b) => (
                  <tr key={b.id}>
                    <td><code>{b.id}</code></td>
                    <td>
                      <strong>{b.customerName}</strong>
                      <small style={{ display: "block", color: "var(--gray)" }}>{b.phone}</small>
                    </td>
                    <td>{b.packageTitle}</td>
                    <td><strong style={{ color: "var(--black)" }}>{b.amountPaid}</strong></td>
                    <td>
                      <span className={`status-pill ${b.status.toLowerCase().replace(/\s+/g, "-")}`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Config & Active Payment QR Settings */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3><QrCode size={18} /> Active UPI Payment Configuration</h3>
            <Link to="/admin/settings" className="view-all-link">
              Edit UPI Settings
            </Link>
          </div>

          <div className="payment-preview-box">
            <div className="upi-preview-row">
              <span>UPI Payee ID:</span>
              <code>{paymentSettings.upiId}</code>
            </div>
            <div className="upi-preview-row">
              <span>Payee Name:</span>
              <strong>{paymentSettings.upiName}</strong>
            </div>
            <div className="upi-preview-row">
              <span>Default Token Deposit:</span>
              <strong style={{ color: "#16a34a", fontSize: 18 }}>₹{parseInt(paymentSettings.depositAmount).toLocaleString()}</strong>
            </div>
            <div className="upi-preview-row">
              <span>Support WhatsApp:</span>
              <strong>{paymentSettings.whatsappNumber}</strong>
            </div>

            <div className="system-sync-notice">
              <Sparkles size={16} color="#F5C518" />
              <span>
                Changes saved in Admin Panel immediately update the live QR Code generator across all customer package modals!
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
