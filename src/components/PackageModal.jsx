import React, { useState } from "react";
import { X, Clock, Star, CheckCircle2, Calendar, Users, Phone, Send, ArrowRight, ShieldCheck, QrCode } from "lucide-react";
import QRCodeGenerator from "./QRCodeGenerator";
import { useData } from "../context/DataContext";

export default function PackageModal({ pkg, onClose, initialTab = "itinerary" }) {
  const { addBookingRecord, paymentSettings } = useData();
  const [activeTab, setActiveTab] = useState(initialTab); // "itinerary", "qr-booking", "inquire"
  
  // Custom Booking Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    travellers: "2 Adults (Couple)",
    hotelChoice: "3-Star Deluxe Hotels & Camps",
    message: ""
  });
  
  const [createdBooking, setCreatedBooking] = useState(null);

  if (!pkg) return null;

  function handleBookingSubmit(e) {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const depositAmount = paymentSettings?.depositAmount || "5000";

    const newRecord = addBookingRecord({
      packageId: pkg.id,
      packageTitle: pkg.title,
      customerName: formData.name,
      phone: formData.phone,
      email: formData.email,
      travelDate: formData.date || "Not Specified",
      travellers: formData.travellers,
      amountPaid: `₹${parseInt(depositAmount).toLocaleString()}`,
      totalAmount: pkg.price,
      status: "Pending Verification",
      paymentMode: "Custom Quote Form",
      txRef: "FORM-REF-" + Math.floor(1000 + Math.random() * 9000)
    });

    setCreatedBooking(newRecord);
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card package-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="modal-hero">
          <img src={pkg.image} alt={pkg.title} />
          <div className="modal-hero-overlay" />
          <div className="modal-hero-content">
            <div className="modal-tags">
              <span className="modal-badge">{pkg.tag || pkg.region}</span>
              {pkg.rating && (
                <span className="modal-rating">
                  <Star size={12} fill="#F5C518" color="#F5C518" /> {pkg.rating} ({pkg.reviews} reviews)
                </span>
              )}
            </div>
            <h2>{pkg.title}</h2>
            <div className="modal-duration-line">
              <Clock size={16} /> <span>{pkg.duration}</span>
            </div>
          </div>
        </div>

        {/* Modal Nav Tabs */}
        <div className="modal-tabs">
          <button
            className={`tab-btn ${activeTab === "itinerary" ? "active" : ""}`}
            onClick={() => setActiveTab("itinerary")}
          >
            Day-Wise Itinerary & Details
          </button>
          <button
            className={`tab-btn ${activeTab === "qr-booking" ? "active" : ""}`}
            onClick={() => setActiveTab("qr-booking")}
          >
            ⚡ Scan QR to Book
          </button>
          <button
            className={`tab-btn ${activeTab === "inquire" ? "active" : ""}`}
            onClick={() => setActiveTab("inquire")}
          >
            📝 Free Custom Quote
          </button>
        </div>

        <div className="modal-body">
          {activeTab === "itinerary" && (
            <>
              <div className="modal-price-bar">
                <div>
                  <small>PACKAGE PRICE</small>
                  <div className="price-display">
                    <strong>{pkg.price}</strong>
                    {pkg.originalPrice && <span className="strike">{pkg.originalPrice}</span>}
                    <small style={{ marginLeft: 6 }}>/ person</small>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="btn btn-yellow"
                    onClick={() => setActiveTab("qr-booking")}
                  >
                    <QrCode size={16} /> Book Now with QR
                  </button>
                  <button
                    className="btn btn-black"
                    onClick={() => setActiveTab("inquire")}
                  >
                    Custom Quote
                  </button>
                </div>
              </div>

              {pkg.inclusions && (
                <div className="modal-section">
                  <h3>What's Included</h3>
                  <div className="inclusions-grid">
                    {pkg.inclusions.map(inc => (
                      <div className="inclusion-pill" key={inc}>
                        <CheckCircle2 size={15} color="#F5C518" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {pkg.itinerary && (
                <div className="modal-section">
                  <h3>Day-Wise Detailed Itinerary</h3>
                  <div className="itinerary-timeline">
                    {pkg.itinerary.map(item => (
                      <div className="timeline-item" key={item.day}>
                        <div className="timeline-badge">{item.day}</div>
                        <div className="timeline-content">
                          <h4>{item.title}</h4>
                          <p>{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="modal-footer-cta">
                <p>Ready to reserve your seats for this tour?</p>
                <button className="btn btn-yellow" onClick={() => setActiveTab("qr-booking")}>
                  <QrCode size={16} /> Scan QR Code & Reserve <ArrowRight size={16} />
                </button>
              </div>
            </>
          )}

          {activeTab === "qr-booking" && (
            <QRCodeGenerator
              pkgTitle={pkg.title}
              price={pkg.price}
              packageId={pkg.id}
            />
          )}

          {activeTab === "inquire" && (
            <div className="modal-inquiry-form-wrap">
              <h3>Customise & Book "{pkg.title}"</h3>
              <p className="subtext">
                Fill in your details below. Our Kashmir & Ladakh travel experts will contact you within 2 hours with customized hotel options and dates.
              </p>

              {createdBooking ? (
                <div className="modal-success-box" style={{ textCenter: "center", padding: 24 }}>
                  <CheckCircle2 size={48} color="#22c55e" style={{ display: "block", margin: "0 auto 12px" }} />
                  <h4 style={{ fontSize: 20, fontWeight: 900, marginBottom: 6 }}>Booking Request Submitted!</h4>
                  <p style={{ fontSize: 14, color: "var(--gray)", marginBottom: 12 }}>
                    Your Booking Ref is <strong style={{ color: "var(--black)", fontSize: 16 }}>{createdBooking.id}</strong>.
                    Our travel manager will call you shortly at <strong>{createdBooking.phone}</strong>.
                  </p>
                  <span className="badge-outline" style={{ background: "#dcfce7", color: "#15803d", border: "none", fontSize: 12, padding: "6px 14px" }}>
                    ✅ Synced to Admin Panel under "Payments & Bookings"
                  </span>
                  <div style={{ marginTop: 20 }}>
                    <button className="btn btn-outline-dark" onClick={onClose}>
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <form className="modal-form" onSubmit={handleBookingSubmit}>
                  <div className="form-row">
                    <label>
                      Your Full Name *
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                      />
                    </label>
                    <label>
                      Phone / WhatsApp *
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="form-row">
                    <label>
                      Email Address
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </label>
                    <label>
                      Estimated Travel Month / Date
                      <input
                        type="date"
                        value={formData.date}
                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="form-row">
                    <label>
                      No. of Travellers
                      <select
                        value={formData.travellers}
                        onChange={e => setFormData({ ...formData, travellers: e.target.value })}
                      >
                        <option>2 Adults (Couple)</option>
                        <option>Family (3–4 Members)</option>
                        <option>Group (5–10 Members)</option>
                        <option>Solo Traveler</option>
                      </select>
                    </label>
                    <label>
                      Hotel Choice
                      <select
                        value={formData.hotelChoice}
                        onChange={e => setFormData({ ...formData, hotelChoice: e.target.value })}
                      >
                        <option>3-Star Deluxe Hotels & Camps</option>
                        <option>4-Star Premium Resorts</option>
                        <option>5-Star Luxury & Glamping</option>
                      </select>
                    </label>
                  </div>
                  <label>
                    Special Requests / Message
                    <textarea
                      rows="3"
                      placeholder="Tell us if you want bike option, extra days, or specific dates..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    />
                  </label>
                  <div className="modal-form-actions">
                    <button type="submit" className="btn btn-yellow w-full">
                      <Send size={16} /> Send Booking Request & Save to Admin Panel
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
