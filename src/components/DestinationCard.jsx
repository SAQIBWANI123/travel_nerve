import React from "react";
import { ArrowUpRight, MapPin } from "lucide-react";

export default function DestinationCard({ destination, onSelect }) {
  return (
    <article
      className="destination-card"
      onClick={() => onSelect && onSelect(destination)}
      tabIndex={0}
      role="button"
      onKeyDown={e => e.key === "Enter" && onSelect && onSelect(destination)}
    >
      <img src={destination.image} alt={destination.name} loading="lazy" />
      <div className="card-gradient" />
      <div className="dest-header-badges">
        {destination.badge && <span className="dest-badge">{destination.badge}</span>}
        {destination.region && (
          <span className={`region-badge ${destination.region.toLowerCase()}`}>
            <MapPin size={10} /> {destination.region}
          </span>
        )}
      </div>

      <button className="dest-explore" aria-label={`Explore ${destination.name}`}>
        <ArrowUpRight size={18} />
      </button>

      <div className="destination-info">
        <span className="dest-sub">{destination.subtitle}</span>
        <h3>{destination.name}</h3>
        <p>{destination.description}</p>
        <div className="dest-meta">
          {destination.bestTime && <span>📅 {destination.bestTime}</span>}
          {destination.altitude && <span>⛰ {destination.altitude}</span>}
        </div>
      </div>
    </article>
  );
}
