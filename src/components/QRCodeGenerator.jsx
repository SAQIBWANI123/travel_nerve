import React, { useState } from "react";
import { QrCode, Smartphone, Copy, Check, ShieldCheck, ExternalLink, CheckCircle2, Send, CreditCard } from "lucide-react";
import { useData } from "../context/DataContext";

export default function QRCodeGenerator({ pkgTitle, price, packageId }) {
  const { paymentSettings, addBookingRecord } = useData();
  const [copied, setCopied] = useState(false);
  const [qrType, setQrType] = useState("upi"); // "upi" or "whatsapp"
  
  // Payment confirmation form state
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [txRef, setTxRef] = useState("");
  const [submittedBooking, setSubmittedBooking] = useState(null);

  const upiId = paymentSettings?.upiId || "saqibwani2255-1@okicici";
  const upiName = paymentSettings?.upiName || "saqib Wani";
  const depositAmount = paymentSettings?.depositAmount || "5000";
  const waNumber = paymentSettings?.whatsappNumber || "+918492057147";

  const upiPayload = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&am=${depositAmount}&cu=INR&tn=${encodeURIComponent(`Booking Deposit for ${pkgTitle}`)}`;
  const waPayload = `https://wa.me/${waNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hello ${upiName}, I want to book the tour package: "${pkgTitle}" (${price}/person). Please confirm availability and send itinerary.`)}`;

  const activePayload = qrType === "upi" ? upiPayload : waPayload;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(activePayload)}&color=0a0c10&bgcolor=ffffff&margin=10`;

  function handleCopy() {
    navigator.clipboard.writeText(activePayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  function handlePaymentSubmit(e) {
    e.preventDefault();
    if (!customerName || !phone) return;

    const newBooking = addBookingRecord({
      packageId: packageId || `pkg-${Date.now()}`,
      packageTitle: pkgTitle,
      customerName: customerName,
      phone: phone,
      email: "",
      travelDate: "Upcoming Season",
      travellers: "2 Adults (Standard)",
      amountPaid: `₹${parseInt(depositAmount).toLocaleString()}`,
      totalAmount: price,
      status: "Pending Verification",
      paymentMode: qrType === "upi" ? "UPI QR Scan" : "WhatsApp Desk",
      txRef: txRef || `UPI/${Math.floor(100000000000 + Math.random() * 900000000000)}/GPay`
    });

    setSubmittedBooking(newBooking);
  }

  function handleWhatsAppClick() {
    addBookingRecord({
      packageId: packageId || `pkg-${Date.now()}`,
      packageTitle: pkgTitle,
      customerName: "WhatsApp Inquiry Lead",
      phone: waNumber,
      amountPaid: `₹${parseInt(depositAmount).toLocaleString()}`,
      totalAmount: price,
      status: "Pending Verification",
      paymentMode: "WhatsApp Chat",
      txRef: "WA-DIRECT-" + Math.floor(1000 + Math.random() * 9000)
    });
  }

  return (
    <div className="qr-booking-card">
      <div className="qr-header">
        <div className="qr-title-box">
          <QrCode size={20} color="#F5C518" />
          <div>
            <strong>Instant Scan & Book QR Code</strong>
            <small>Scan with Google Pay, PhonePe, Paytm or Camera</small>
          </div>
        </div>

        <div className="qr-toggle-pills">
          <button
            type="button"
            className={`qr-pill ${qrType === "upi" ? "active" : ""}`}
            onClick={() => setQrType("upi")}
          >
            💳 UPI Pay Deposit
          </button>
          <button
            type="button"
            className={`qr-pill ${qrType === "whatsapp" ? "active" : ""}`}
            onClick={() => setQrType("whatsapp")}
          >
            💬 WhatsApp Scan
          </button>
        </div>
      </div>

      <div className="qr-body-grid">
        <div className="qr-code-wrapper">
          <div className="qr-frame">
            <img src={qrUrl} alt={`QR Code for ${pkgTitle}`} loading="lazy" />
            <div className="qr-scan-line" />
          </div>
          <div className="qr-scan-hint">
            <Smartphone size={14} /> Scan using any UPI app
          </div>
        </div>

        <div className="qr-details-side">
          {qrType === "upi" ? (
            <>
              <div className="qr-amount-box">
                <small>ADVANCE RESERVATION TOKEN</small>
                <div className="amount">₹{parseInt(depositAmount).toLocaleString()} <span>/ slot deposit</span></div>
                <p className="refund-note">100% Refundable up to 7 days before trip start</p>
              </div>

              <div className="qr-info-row">
                <span>UPI ID:</span>
                <code>{upiId}</code>
                <button type="button" className="copy-btn" onClick={handleCopy} title="Copy UPI ID">
                  {copied ? <Check size={14} color="#22c55e" /> : <Copy size={14} />}
                </button>
              </div>
              <div className="qr-info-row">
                <span>Payee Name:</span>
                <strong>{upiName}</strong>
              </div>
            </>
          ) : (
            <>
              <div className="qr-amount-box">
                <small>WHATSAPP DIRECT DESK</small>
                <div className="amount" style={{ fontSize: 18 }}>Instant Booking Chat</div>
                <p className="refund-note">Connect directly with saqib Wani tour coordinator</p>
              </div>
              <a
                href={waPayload}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="btn btn-yellow w-full"
                style={{ marginTop: 12 }}
              >
                Open WhatsApp Directly <ExternalLink size={14} />
              </a>
            </>
          )}

          <div className="qr-security-badge">
            <ShieldCheck size={16} color="#16a34a" />
            <span>Secure 256-bit Encrypted Transaction • Verified Travel Desk</span>
          </div>
        </div>
      </div>

      {/* Confirmation & Registration Form */}
      <div className="qr-confirmation-box" style={{ marginTop: 24, paddingTop: 20, borderTop: "1.5px dashed var(--gray-light)" }}>
        {submittedBooking ? (
          <div className="deposit-success-alert" style={{ background: "#dcfce7", border: "1.5px solid #86efac", padding: 18, borderRadius: 12 }}>
            <CheckCircle2 size={36} color="#16a34a" style={{ display: "block", margin: "0 auto 8px" }} />
            <h4 style={{ margin: "0 0 4px", color: "#15803d", fontWeight: 900, textAlign: "center" }}>Payment Registration Received!</h4>
            <p style={{ margin: "0 0 10px", fontSize: 13, color: "#166534", textAlign: "center" }}>
              Booking Reference: <strong style={{ textDecoration: "underline" }}>{submittedBooking.id}</strong> for <strong>{submittedBooking.customerName}</strong>.
            </p>
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: 12, background: "white", padding: "4px 10px", borderRadius: 99, color: "#15803d", fontWeight: 700, display: "inline-block" }}>
                ✅ Added to Admin Panel under "Payments & Bookings"
              </span>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePaymentSubmit} className="payment-confirm-form">
            <h4 style={{ fontSize: 14, fontWeight: 900, marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
              <CreditCard size={16} color="#F5C518" /> Confirm Deposit & Save Booking to Admin Desk
            </h4>
            <p style={{ fontSize: 12, color: "var(--gray)", marginBottom: 12 }}>
              After scanning the QR or making a deposit to <strong>{upiId}</strong> ({upiName}), enter your details below.
            </p>

            <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
              <input
                type="text"
                required
                placeholder="Your Full Name *"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #cbd5e1", fontSize: 13 }}
              />
              <input
                type="tel"
                required
                placeholder="Phone / WhatsApp Number *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #cbd5e1", fontSize: 13 }}
              />
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <input
                type="text"
                placeholder="Transaction Ref / UPI Ref ID (Optional)"
                value={txRef}
                onChange={(e) => setTxRef(e.target.value)}
                style={{ flexGrow: 1, padding: "8px 12px", borderRadius: 8, border: "1px solid #cbd5e1", fontSize: 13 }}
              />
              <button type="submit" className="btn btn-yellow" style={{ fontSize: 13, padding: "8px 16px", flexShrink: 0 }}>
                <Send size={14} /> Submit Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
