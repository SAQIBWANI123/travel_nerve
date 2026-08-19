import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, Send, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import SectionHeading from "../components/SectionHeading";
import QuickInquiryFloating from "../components/QuickInquiryFloating";
import { useData } from "../context/DataContext";

// EmailJS config
const EMAILJS_SERVICE_ID = "service_yzwo81o";
const EMAILJS_TEMPLATE_ID = "template_l8y1xp8";
const EMAILJS_PUBLIC_KEY = "ywCB_2Hxq86sogEak";

export default function Contact() {
  const { addBookingRecord, paymentSettings } = useData();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [createdBooking, setCreatedBooking] = useState(null);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const preSelectedDest = queryParams.get("dest") || "Ladakh & Kashmir";

  async function submit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = e.currentTarget;

    const name = form.elements["name"].value.trim();
    const phone = form.elements["phone"].value.trim();
    const email = form.elements["email"].value.trim();
    const date = form.elements["date"].value.trim();
    const destination = form.elements["destination"].value.trim();
    const travellers = form.elements["travellers"].value.trim();
    const message = form.elements["message"].value.trim();

    if (!name || !phone || !email) {
      setLoading(false);
      setError("Please fill in Name, Phone, and Email fields.");
      return;
    }

    // ── 1. Send email via EmailJS ──────────────────────────────────────
    const templateParams = {
      from_name: name,
      from_phone: phone,
      from_email: email,
      travel_date: date || "Flexible Dates",
      destination: destination,
      travellers: travellers,
      message: message || "No additional message provided.",
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
    } catch (err) {
      console.error("EmailJS error:", err);
      setLoading(false);
      setError("Failed to send your enquiry. Please try again or contact us directly.");
      return;
    }

    // ── 2. Save to admin panel (existing logic) ────────────────────────
    const depositAmount = paymentSettings?.depositAmount || "5000";

    const newRecord = addBookingRecord({
      packageId: `contact-${Date.now()}`,
      packageTitle: `Inquiry: ${destination}`,
      customerName: name,
      phone: phone,
      email: email,
      travelDate: date || "Flexible Dates",
      travellers: travellers,
      amountPaid: `₹${parseInt(depositAmount).toLocaleString()}`,
      totalAmount: "Custom Quote",
      status: "Pending Verification",
      paymentMode: "Contact Page Form",
      txRef: "CONTACT-LEAD-" + Math.floor(1000 + Math.random() * 9000),
    });

    setCreatedBooking(newRecord);
    setSent(true);
    setLoading(false);
    form.reset();
  }

  return (
    <>
      <div className="page-hero" style={{ backgroundImage: "url(/images/ladakh_pangong_hero.png)" }}>
        <div className="page-hero-content">
          <span className="eyebrow">Start Your Journey</span>
          <h1>Contact Us</h1>
          <p>Plan your custom trip to Ladakh, Kashmir, or a combined Trans-Himalayan expedition.</p>
        </div>
      </div>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div className="contact-layout">
            {/* ── Left info column ── */}
            <div className="contact-info">
              <SectionHeading
                eyebrow="Plan With Local Experts"
                title="Let's Build <span>Your Dream Trip.</span>"
                text="Share your travel dates and requirements. Our team in Leh and Srinagar will get back to you within 2 hours with customized hotel choices, permits, and cost details."
              />
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-icon"><Phone size={20} /></div>
                  <div>
                    <small>CALL / WHATSAPP</small>
                    <a href={`tel:${paymentSettings?.contactPhone || "+918492057147"}`}>
                      {paymentSettings?.contactPhone || "+91 8492057147"}
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><Mail size={20} /></div>
                  <div>
                    <small>EMAIL</small>
                    <a href="mailto:info@travelnervekashmir.com">info@travelnervekashmir.com</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><MapPin size={20} /></div>
                  <div>
                    <small>LOCAL OFFICES</small>
                    <strong>Sopore (J&K) & Leh (Ladakh)</strong>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><Clock size={20} /></div>
                  <div>
                    <small>WORKING HOURS</small>
                    <strong>Mon – Sun • 24/7 Traveller Support</strong>
                  </div>
                </div>
              </div>

              <div className="contact-trust-card" style={{ marginTop: 32 }}>
                <ShieldCheck size={28} color="#F5C518" />
                <div>
                  <strong>Licensed Himalayan Operator</strong>
                  <p>100% transparent pricing, zero hidden charges, and hassle-free Inner Line Permit processing.</p>
                </div>
              </div>
            </div>

            {/* ── Right form column ── */}
            <form className="contact-form" onSubmit={submit}>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Request a Custom Quote</h3>
              <p style={{ fontSize: 13, color: "var(--gray)", marginBottom: 20 }}>
                Free itinerary design & 2-hour response time.
              </p>

              <div className="form-row">
                <label>
                  Full Name *
                  <input name="name" required placeholder="Your full name" />
                </label>
                <label>
                  Phone / WhatsApp *
                  <input name="phone" required placeholder="+91 98765 43210" />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Email Address *
                  <input type="email" name="email" required placeholder="you@example.com" />
                </label>
                <label>
                  Travel Date
                  <input type="date" name="date" />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Preferred Region / Destination
                  <select name="destination" defaultValue={preSelectedDest}>
                    <option value="Ladakh">🏔️ Ladakh (Pangong, Nubra, Khardung La)</option>
                    <option value="Kashmir">🌸 Kashmir (Gulmarg, Pahalgam, Srinagar)</option>
                    <option value="Combined">🏔️🌸 Kashmir + Ladakh Trans-Himalayan</option>
                    <option value="Biker">🏍️ Royal Enfield Ladakh Bike Safari</option>
                    <option value="Honeymoon">💖 Honeymoon Special</option>
                  </select>
                </label>
                <label>
                  Number of Travellers
                  <select name="travellers">
                    <option>2 Adults (Couple)</option>
                    <option>Family (3–5 Members)</option>
                    <option>Group (6–10 Members)</option>
                    <option>Solo Traveler</option>
                  </select>
                </label>
              </div>

              <label>
                Message / Travel Preferences
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Tell us about your trip: preferred hotel categories, bike rentals, specific dates, or custom requests..."
                />
              </label>

              <button
                className="btn btn-yellow form-submit"
                type="submit"
                disabled={loading}
                style={{ width: "100%", opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}
              >
                <Send size={16} />
                {loading ? "Sending…" : "Send Enquiry & Save to Admin Panel"}
              </button>

              {/* ── Error state ── */}
              {error && (
                <div style={{
                  display: "flex", alignItems: "center", gap: 8, marginTop: 16,
                  background: "#fef2f2", border: "1px solid #fca5a5",
                  padding: 14, borderRadius: 10
                }}>
                  <AlertCircle size={20} color="#dc2626" />
                  <span style={{ fontSize: 13, color: "#991b1b" }}>{error}</span>
                </div>
              )}

              {/* ── Success state ── */}
              {sent && createdBooking && (
                <div className="success-msg" style={{
                  display: "flex", flexDirection: "column", gap: 6, marginTop: 16,
                  background: "#dcfce7", border: "1px solid #86efac",
                  padding: 14, borderRadius: 10
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <CheckCircle2 size={20} color="#15803d" />
                    <strong style={{ color: "#15803d", fontSize: 14 }}>
                      Enquiry Sent & Saved to Admin Desk!
                    </strong>
                  </div>
                  <span style={{ fontSize: 12.5, color: "#166534" }}>
                    Your Reference ID is <strong>{createdBooking.id}</strong>. A confirmation email has been sent, and our local tour team will reach out within 2 hours.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <QuickInquiryFloating />
    </>
  );
}