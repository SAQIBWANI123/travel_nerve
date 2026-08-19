import React, { useState } from "react";
import {
  Settings,
  QrCode,
  CheckCircle2,
  Save,
  Phone,
  MessageSquare,
  ShieldCheck,
  RotateCcw,
  Sparkles
} from "lucide-react";
import { useData } from "../../context/DataContext";

export default function AdminSettings() {
  const { paymentSettings, updateSettings, resetToDefaultData } = useData();
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [formState, setFormState] = useState({
    upiId: paymentSettings?.upiId || "saqibwani2255-1@okicici",
    upiName: paymentSettings?.upiName || "saqib Wani",
    depositAmount: paymentSettings?.depositAmount || "5000",
    contactPhone: paymentSettings?.contactPhone || "+91 8492057147",
    whatsappNumber: paymentSettings?.whatsappNumber || "+918492057147"
  });

  function handleSubmit(e) {
    e.preventDefault();
    updateSettings(formState);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  }

  function handleResetAll() {
    if (window.confirm("WARNING: This will reset all packages, destinations, and payment settings back to system defaults. Continue?")) {
      resetToDefaultData();
      alert("System restored to default initial state.");
    }
  }

  return (
    <div className="admin-settings-page">
      <div className="admin-page-header">
        <div>
          <h1>UPI Payment & System Settings</h1>
          <p>Configure dynamic UPI payment parameters, deposit amounts, contact numbers, and data backups.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="admin-success-alert">
          <CheckCircle2 size={18} color="#16a34a" />
          <span>Payment settings updated successfully! Live website QR codes updated in real time.</span>
        </div>
      )}

      <div className="admin-settings-grid">
        {/* UPI Payment Configuration Box */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3><QrCode size={18} /> Global UPI Payment Settings</h3>
          </div>

          <form onSubmit={handleSubmit} className="admin-editor-form">
            <div className="form-group">
              <label>
                Merchant UPI ID (pa parameter) *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. saqibwani2255-1@okicici"
                value={formState.upiId}
                onChange={(e) => setFormState({ ...formState, upiId: e.target.value })}
              />
              <small className="help-text">
                This UPI ID is embedded into the QR Code generated on customer package booking pages.
              </small>
            </div>

            <div className="form-group">
              <label>
                Payee Business Name (pn parameter) *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. saqib Wani"
                value={formState.upiName}
                onChange={(e) => setFormState({ ...formState, upiName: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>
                Advance Token Deposit Amount (am parameter in INR) *
              </label>
              <div className="input-prefix-wrap">
                <span className="prefix">₹</span>
                <input
                  type="number"
                  required
                  placeholder="5000"
                  value={formState.depositAmount}
                  onChange={(e) => setFormState({ ...formState, depositAmount: e.target.value })}
                />
              </div>
              <small className="help-text">
                The advance booking deposit amount requested per slot (e.g. ₹5,000).
              </small>
            </div>

            <div className="form-row" style={{ marginTop: 16 }}>
              <div className="form-group">
                <label><Phone size={13} /> Support Contact Phone</label>
                <input
                  type="text"
                  value={formState.contactPhone}
                  onChange={(e) => setFormState({ ...formState, contactPhone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label><MessageSquare size={13} /> WhatsApp Direct Desk Number</label>
                <input
                  type="text"
                  value={formState.whatsappNumber}
                  onChange={(e) => setFormState({ ...formState, whatsappNumber: e.target.value })}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-yellow" style={{ marginTop: 20 }}>
              <Save size={16} /> Save Payment Settings
            </button>
          </form>
        </div>

        {/* Live Preview & Reset Box */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3><ShieldCheck size={18} /> Dynamic Payload Live Preview</h3>
          </div>

          <div className="live-qr-payload-preview">
            <small>GENERATED UPI PAYLOAD URL:</small>
            <code>
              {`upi://pay?pa=${formState.upiId}&pn=${encodeURIComponent(formState.upiName)}&am=${formState.depositAmount}&cu=INR`}
            </code>

            <div className="qr-preview-badge">
              <Sparkles size={16} color="#F5C518" />
              <span>Scanning this QR code with Google Pay, PhonePe, or Paytm automatically populates payee name ({formState.upiName}) and exact deposit amount.</span>
            </div>

            <div className="system-reset-box" style={{ marginTop: 32 }}>
              <h4 style={{ color: "#dc2626", margin: "0 0 6px" }}>Reset All Application Data</h4>
              <p style={{ fontSize: 12, color: "var(--gray)", marginBottom: 12 }}>
                Clear custom LocalStorage modifications and restore initial Kashmir & Ladakh tour packages, destinations, and images.
              </p>
              <button type="button" onClick={handleResetAll} className="btn btn-outline-dark text-red">
                <RotateCcw size={14} /> Restore Initial Factory Defaults
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
