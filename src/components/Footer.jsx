import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, ArrowUpRight, ShieldCheck } from "lucide-react";
import { useData } from "../context/DataContext";

export default function Footer() {
  const { paymentSettings } = useData();
  const phone = paymentSettings?.contactPhone || "+91 8492057147";

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand-name">
            Travel Nerve <span>Kashmir</span>
          </div>
          <p className="footer-desc">
            Your premier Himalayan travel partner. Premier customized holidays, high-altitude motorcycle expeditions, luxury glamping, and houseboats across Kashmir & Ladakh.
          </p>
          <div className="footer-trust-badge">
            <ShieldCheck size={16} color="#F5C518" />
            <span>Govt. Registered & Licensed Tour Operator</span>
          </div>
          <div className="socials" style={{ marginTop: 16 }}>
            <a href="https://www.facebook.com/share/1AXiR2Bh25/" className="social-btn" aria-label="Facebook"><Facebook size={16} /></a>
            <a href="https://www.instagram.com/travelnervekashmir?igsh=aGc3M3Z6M3NxeTJq" className="social-btn" aria-label="Instagram"><Instagram size={16} /></a>
            <a href="https://youtube.com/@travelnervekashmir?si=xgRtiXyjV07JBQ3m" className="social-btn" aria-label="YouTube"><Youtube size={16} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/destinations">All Destinations</Link>
          <Link to="/packages">Tour Packages</Link>
          <Link to="/gallery">Photo Gallery</Link>
          <Link to="/blog">Travel Guides</Link>
          <Link to="/contact">Contact & Enquiry</Link>
        </div>

        <div className="footer-col">
          <h4>Ladakh & Kashmir</h4>
          <Link to="/destinations">Pangong Tso Lake</Link>
          <Link to="/destinations">Nubra Sand Dunes</Link>
          <Link to="/destinations">Khardung La Pass</Link>
          <Link to="/destinations">Gulmarg Snow Gondola</Link>
          <Link to="/destinations">Pahalgam Valleys</Link>
          <Link to="/destinations">Dal Lake Houseboats</Link>
        </div>

        <div className="footer-col">
          <h4>Get in Touch</h4>
          <span><MapPin size={14} />193201 Sopore Kashmir (J&K) </span>
          <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`}><Phone size={14} /> {phone}</a>
          <a href="mailto:info@travelnervekashmir.com"><Mail size={14} /> info@travelnervekashmir.com</a>
          <div className="footer-hours">
            <small>Support: 24 Hours / 7 Days</small>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Travel Nerve Kashmir. All rights reserved.</span>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <Link to="/admin/dashboard" className="footer-admin-link">
            <ShieldCheck size={14} color="#F5C518" /> Admin Desk
          </Link>
          <Link to="/contact">Plan Your Himalayan Vacation <ArrowUpRight size={13} /></Link>
        </div>
      </div>
    </footer>
  );
}
