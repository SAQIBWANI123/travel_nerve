import React from "react";
import { ArrowRight, Clock3, Star, CheckCircle2, MapPin, QrCode } from "lucide-react";

export default function PackageCard({ pkg, onSelect, onBookNow }) {
  return (
    <article
      className="package-card"
      onClick={() => onSelect && onSelect(pkg)}
      tabIndex={0}
      role="button"
      onKeyDown={e => e.key === "Enter" && onSelect && onSelect(pkg)}
    >
      <div className="package-img">
        <img src={pkg.image} alt={pkg.title} loading="lazy" />
        <span className="pkg-tag">{pkg.tag}</span>
        {pkg.region && (
          <span className={`pkg-region-pill ${pkg.region.toLowerCase()}`}>
            <MapPin size={10} /> {pkg.region}
          </span>
        )}
        {pkg.rating && (
          <span className="pkg-rating">
            <Star size={11} fill="#F5C518" color="#F5C518" /> {pkg.rating}
            {pkg.reviews && <span style={{ color: "rgba(255,255,255,.7)", fontSize: 10 }}> ({pkg.reviews})</span>}
          </span>
        )}
      </div>
      <div className="package-body">
        <div className="pkg-duration"><Clock3 size={13} /> {pkg.duration}</div>
        <h3>{pkg.title}</h3>
        <div className="pkg-stops">
          {pkg.details.map(item => <span key={item}>{item}</span>)}
        </div>
        {pkg.inclusions && (
          <div className="pkg-inclusions">
            {pkg.inclusions.slice(0, 3).map(inc => (
              <span key={inc}><CheckCircle2 size={12} /> {inc}</span>
            ))}
          </div>
        )}
        <div className="package-footer">
          <div className="pkg-price">
            {pkg.originalPrice && <span className="original">{pkg.originalPrice}</span>}
            <small>STARTING FROM</small>
            <strong>{pkg.price}</strong>
            <small>per person</small>
          </div>
          <button
            type="button"
            className="btn-book-now"
            onClick={(e) => {
              e.stopPropagation();
              if (onBookNow) onBookNow(pkg);
              else if (onSelect) onSelect(pkg);
            }}
            aria-label={`Book ${pkg.title} Now`}
          >
            <QrCode size={14} /> Book Now
          </button>
        </div>
      </div>
    </article>
  );
}
