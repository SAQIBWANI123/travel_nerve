import React, { useState } from "react";
import { Phone, MessageCircle, Send, X, Compass, CheckCircle2 } from "lucide-react";
import { useData } from "../context/DataContext";

export default function QuickInquiryFloating() {
  const { addBookingRecord, paymentSettings } = useData();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("Ladakh High Passes & Lakes");
  const [duration, setDuration] = useState("5–7 Days");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !phone) return;

    const depositAmount = paymentSettings?.depositAmount || "5000";

    addBookingRecord({
      packageId: `inquiry-${Date.now()}`,
      packageTitle: `Quick Lead: ${destination} (${duration})`,
      customerName: name,
      phone: phone,
      travelDate: "Flexible Dates",
      travellers: "Quote Inquiry",
      amountPaid: `₹${parseInt(depositAmount).toLocaleString()}`,
      totalAmount: "TBD Quote",
      status: "Pending Verification",
      paymentMode: "Floating Quick Widget",
      txRef: "WIDGET-LEAD-" + Math.floor(1000 + Math.random() * 9000)
    });

    setSent(true);
    setTimeout(() => {
      setSent(false);
      setOpen(false);
      setName("");
      setPhone("");
    }, 3000);
  }

  return (
    <>
      {/* Floating Buttons */}
      <div className="floating-widgets">
        <a
          href={`https://wa.me/${(paymentSettings?.whatsappNumber || "919999999999").replace(/[^0-9]/g, "")}?text=Hi%20Travel%20Nerve%20Kashmir,%20I%20want%20to%20plan%20a%20trip%20to%20Ladakh/Kashmir!`}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
          aria-label="WhatsApp Us"
          title="Chat on WhatsApp"
        >
          <MessageCircle size={24} color="#ffffff" fill="#25D366" />
        </a>

        <a
          href={`tel:${paymentSettings?.contactPhone || "+919999999999"}`}
          className="call-float"
          aria-label="Call Us"
          title="Call Travel Nerve Kashmir"
        >
          <Phone size={22} color="#0a0a0a" />
        </a>

        <button
          className="quick-inquire-float"
          onClick={() => setOpen(!open)}
          aria-label="Quick Enquiry"
          title="Instant Trip Quote"
        >
          <Compass size={22} />
          <span>Quick Plan</span>
        </button>
      </div>

      {/* Quick Drawer / Popup */}
      {open && (
        <div className="quick-drawer-backdrop" onClick={() => setOpen(false)}>
          <div className="quick-drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <div>
                <h3>Plan Your Himalayan Trip</h3>
                <small>Travel Nerve Kashmir • Fast 2-hr response</small>
              </div>
              <button className="drawer-close" onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {sent ? (
              <div className="drawer-success" style={{ background: "#dcfce7", color: "#15803d", padding: 16, borderRadius: 10, fontWeight: 700 }}>
                <CheckCircle2 size={24} color="#16a34a" style={{ verticalAlign: "middle", marginRight: 8 }} />
                Saved to Admin Desk! Our travel expert will call you shortly.
              </div>
            ) : (
              <form className="drawer-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp Number *"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
                <select
                  required
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                >
                  <option value="Ladakh High Passes & Lakes">Destination: Ladakh High Passes & Lakes</option>
                  <option value="Kashmir Valleys & Gondola">Destination: Kashmir Valleys & Gondola</option>
                  <option value="Kashmir + Ladakh Circuit">Destination: Kashmir + Ladakh Circuit</option>
                </select>
                <select
                  value={duration}
                  onChange={e => setDuration(e.target.value)}
                >
                  <option value="5–7 Days">Duration: 5–7 Days</option>
                  <option value="7–10 Days">Duration: 7–10 Days</option>
                  <option value="10+ Days">Duration: 10+ Days</option>
                </select>
                <button type="submit" className="btn btn-yellow w-full">
                  <Send size={15} /> Request Callback & Sync to Admin Panel
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
