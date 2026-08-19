import React from "react";
import { X, Calendar, Mountain, Check, ArrowRight, Sparkles, MapPin, Compass } from "lucide-react";
import { Link } from "react-router-dom";

export default function DestinationModal({ destination, onClose }) {
  if (!destination) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card destination-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="modal-hero">
          <img src={destination.image} alt={destination.name} />
          <div className="modal-hero-overlay" />
          <div className="modal-hero-content">
            <span className="modal-badge">{destination.badge || destination.region}</span>
            <h2>{destination.name}</h2>
            <p className="modal-subtitle">{destination.subtitle}</p>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-quick-meta">
            <div className="meta-box">
              <Calendar size={18} />
              <div>
                <small>BEST TIME TO VISIT</small>
                <strong>{destination.bestTime || "Year Round"}</strong>
              </div>
            </div>
            <div className="meta-box">
              <Mountain size={18} />
              <div>
                <small>ALTITUDE</small>
                <strong>{destination.altitude || "Himalayan"}</strong>
              </div>
            </div>
            <div className="meta-box">
              <Compass size={18} />
              <div>
                <small>REGION</small>
                <strong>{destination.region} Region</strong>
              </div>
            </div>
          </div>

          <div className="modal-description">
            <h3>Overview</h3>
            <p>{destination.description}</p>
          </div>

          {destination.highlights && (
            <div className="modal-section">
              <h3>Key Highlights</h3>
              <div className="modal-highlights-grid">
                {destination.highlights.map(item => (
                  <div className="highlight-item" key={item}>
                    <Check size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {destination.itineraryTip && (
            <div className="modal-tip-box">
              <Sparkles size={20} />
              <div>
                <strong>Insider Travel Tip</strong>
                <p>{destination.itineraryTip}</p>
              </div>
            </div>
          )}

          <div className="modal-actions">
            <Link
              to={`/contact?dest=${encodeURIComponent(destination.name)}`}
              className="btn btn-yellow w-full"
              onClick={onClose}
            >
              Plan Trip to {destination.name} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
