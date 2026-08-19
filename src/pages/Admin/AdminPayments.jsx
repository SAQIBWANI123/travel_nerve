import React, { useState } from "react";
import {
  CreditCard,
  CheckCircle2,
  Clock,
  Search,
  Filter,
  Trash2,
  ExternalLink,
  Plus,
  X,
  Phone,
  Calendar,
  AlertCircle
} from "lucide-react";
import { useData } from "../../context/DataContext";

export default function AdminPayments() {
  const { bookings, packages, updateBookingStatus, deleteBooking, addBookingRecord } = useData();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [newBooking, setNewBooking] = useState({
    customerName: "",
    phone: "",
    email: "",
    packageTitle: packages[0]?.title || "Exotic Kashmir Luxury Honeymoon",
    travelDate: "",
    travellers: "2 Adults (Couple)",
    amountPaid: "₹5,000",
    totalAmount: "₹34,999",
    paymentMode: "UPI / PhonePe",
    txRef: "UPI/" + Math.floor(100000000000 + Math.random() * 900000000000)
  });

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.phone.includes(search) ||
      b.packageTitle.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      b.status.toLowerCase().replace(/\s+/g, "-") === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function handleStatusChange(id, newStatus) {
    updateBookingStatus(id, newStatus);
  }

  function handleDelete(b) {
    if (window.confirm(`Delete booking record ${b.id} for "${b.customerName}"?`)) {
      deleteBooking(b.id);
    }
  }

  function handleCreateSubmit(e) {
    e.preventDefault();
    addBookingRecord(newBooking);
    setIsCreateModalOpen(false);
  }

  return (
    <div className="admin-payments-page">
      <div className="admin-page-header">
        <div>
          <h1>Payments & Booking Transactions</h1>
          <p>Verify incoming UPI deposits, manage tour reservations, and update payment verification statuses.</p>
        </div>
        <button onClick={() => setIsCreateModalOpen(true)} className="btn btn-yellow">
          <Plus size={16} /> Add Manual Booking
        </button>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar admin-filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search booking ID, customer name, phone, tx ref..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <button
            className={`filter-btn ${statusFilter === "all" ? "active" : ""}`}
            onClick={() => setStatusFilter("all")}
          >
            All ({bookings.length})
          </button>
          <button
            className={`filter-btn ${statusFilter === "pending-verification" ? "active" : ""}`}
            onClick={() => setStatusFilter("pending-verification")}
          >
            ⏳ Pending ({bookings.filter((b) => b.status === "Pending Verification").length})
          </button>
          <button
            className={`filter-btn ${statusFilter === "deposit-verified" ? "active" : ""}`}
            onClick={() => setStatusFilter("deposit-verified")}
          >
            ✅ Deposit Verified ({bookings.filter((b) => b.status === "Deposit Verified").length})
          </button>
          <button
            className={`filter-btn ${statusFilter === "paid-in-full" ? "active" : ""}`}
            onClick={() => setStatusFilter("paid-in-full")}
          >
            💎 Paid in Full
          </button>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="admin-card">
        <div className="admin-table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer Contact</th>
                <th>Package Booked</th>
                <th>Travel Date</th>
                <th>Deposit Paid</th>
                <th>Payment Status</th>
                <th>Update Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((b) => (
                <tr key={b.id}>
                  <td>
                    <code>{b.id}</code>
                    <small style={{ display: "block", color: "var(--gray)", fontSize: 10 }}>{b.createdAt}</small>
                  </td>
                  <td>
                    <strong>{b.customerName}</strong>
                    <div style={{ fontSize: 12, color: "var(--gray)" }}>
                      <Phone size={11} style={{ verticalAlign: "middle" }} /> {b.phone}
                    </div>
                    {b.email && <small style={{ color: "#0284c7" }}>{b.email}</small>}
                  </td>
                  <td>
                    <strong>{b.packageTitle}</strong>
                    <small style={{ display: "block", color: "var(--gray)" }}>{b.travellers}</small>
                  </td>
                  <td>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{b.travelDate}</span>
                  </td>
                  <td>
                    <strong style={{ color: "#16a34a", fontSize: 16 }}>{b.amountPaid}</strong>
                    <small style={{ display: "block", color: "var(--gray)" }}>Ref: {b.txRef}</small>
                  </td>
                  <td>
                    <span className={`status-pill ${b.status.toLowerCase().replace(/\s+/g, "-")}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    <select
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                      className="status-selector-dropdown"
                    >
                      <option value="Pending Verification">Pending Verification</option>
                      <option value="Deposit Verified">Deposit Verified</option>
                      <option value="Paid in Full">Paid in Full</option>
                      <option value="Cancelled">Cancelled</option>
                      <option value="Refunded">Refunded</option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(b)}
                      className="action-btn delete-btn"
                      title="Delete Record"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Booking Entry Modal */}
      {isCreateModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsCreateModalOpen(false)}>
          <div
            className="modal-card admin-form-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={() => setIsCreateModalOpen(false)}
            >
              <X size={20} />
            </button>

            <h2>Add Manual Booking Entry</h2>
            <p className="subtext">Record an offline or phone-based booking and payment deposit.</p>

            <form onSubmit={handleCreateSubmit} className="admin-editor-form">
              <div className="form-row">
                <label>
                  Customer Full Name *
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={newBooking.customerName}
                    onChange={(e) => setNewBooking({ ...newBooking, customerName: e.target.value })}
                  />
                </label>
                <label>
                  Phone / WhatsApp *
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={newBooking.phone}
                    onChange={(e) => setNewBooking({ ...newBooking, phone: e.target.value })}
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Select Package *
                  <select
                    value={newBooking.packageTitle}
                    onChange={(e) => setNewBooking({ ...newBooking, packageTitle: e.target.value })}
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.price})
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Estimated Travel Date *
                  <input
                    type="date"
                    required
                    value={newBooking.travelDate}
                    onChange={(e) => setNewBooking({ ...newBooking, travelDate: e.target.value })}
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Deposit Received *
                  <input
                    type="text"
                    required
                    placeholder="₹5,000"
                    value={newBooking.amountPaid}
                    onChange={(e) => setNewBooking({ ...newBooking, amountPaid: e.target.value })}
                  />
                </label>
                <label>
                  Payment Mode & Reference ID
                  <input
                    type="text"
                    placeholder="UPI/5092819028/GPay"
                    value={newBooking.txRef}
                    onChange={(e) => setNewBooking({ ...newBooking, txRef: e.target.value })}
                  />
                </label>
              </div>

              <div className="modal-form-actions" style={{ marginTop: 24 }}>
                <button type="button" className="btn btn-outline-dark" onClick={() => setIsCreateModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-yellow">
                  <CheckCircle2 size={16} /> Save Booking Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
