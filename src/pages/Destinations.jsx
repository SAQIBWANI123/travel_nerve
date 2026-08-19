import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import DestinationCard from "../components/DestinationCard";
import DestinationModal from "../components/DestinationModal";
import QuickInquiryFloating from "../components/QuickInquiryFloating";
import { useData } from "../context/DataContext";

export default function Destinations() {
  const { destinations } = useData();
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = destinations.filter(d => {
    const title = d.title || d.name || "";
    const subtitle = d.subtitle || "";
    const desc = d.desc || d.description || "";
    const matchesSearch = title.toLowerCase().includes(search.toLowerCase()) ||
      subtitle.toLowerCase().includes(search.toLowerCase()) ||
      desc.toLowerCase().includes(search.toLowerCase());

    const matchesRegion = regionFilter === "all" || (d.region && d.region.toLowerCase() === regionFilter);
    const matchesType = typeFilter === "all" || d.type === typeFilter;

    return matchesSearch && matchesRegion && matchesType;
  });

  return (
    <>
      <div className="page-hero" style={{ backgroundImage: "url(/images/ladakh_pangong_hero.png)" }}>
        <div className="page-hero-content">
          <span className="eyebrow">Explore Ladakh & Kashmir</span>
          <h1>Destinations</h1>
          <p>Unforgettable high-altitude lakes, cold sand dune deserts, snow passes, and pine valleys waiting for you.</p>
        </div>
      </div>

      <section style={{ padding: "80px 0", background: "var(--off-white)" }}>
        <div className="container">
          <SectionHeading
            eyebrow="Explore Places"
            title="Places Worth <span>The Journey</span>"
            text="Click on any destination to view altitude details, travel tips, key highlights, and plan your custom trip."
          />

          {/* Search & Filter Bar */}
          <div className="filter-bar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search Pangong, Nubra, Gulmarg, Leh..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <button
                className={`filter-btn ${regionFilter === "all" ? "active" : ""}`}
                onClick={() => setRegionFilter("all")}
              >
                All Regions ({destinations.length})
              </button>
              <button
                className={`filter-btn ${regionFilter === "ladakh" ? "active" : ""}`}
                onClick={() => setRegionFilter("ladakh")}
              >
                🏔️ Ladakh Region ({destinations.filter(d => d.region === "Ladakh").length})
              </button>
              <button
                className={`filter-btn ${regionFilter === "kashmir" ? "active" : ""}`}
                onClick={() => setRegionFilter("kashmir")}
              >
                🌸 Kashmir Valleys ({destinations.filter(d => d.region === "Kashmir").length})
              </button>
            </div>
          </div>

          <div className="destinations-count-info">
            Showing <strong>{filtered.length}</strong> of {destinations.length} destinations
          </div>

          <div className="destination-grid">
            {filtered.map(d => (
              <DestinationCard
                key={d.id}
                destination={d}
                onSelect={dest => setSelectedDestination(dest)}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="no-results-box">
              <h3>No destinations match your search "{search}"</h3>
              <p>Try searching for Pangong, Gulmarg, Nubra, Leh or reset your filter.</p>
              <button
                className="btn btn-yellow"
                onClick={() => { setSearch(""); setRegionFilter("all"); setTypeFilter("all"); }}
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section style={{ padding: "0 0 80px" }}>
        <div className="container">
          <div className="cta-inner" style={{ borderRadius: 16 }}>
            <h2>
              <span>Have a specific destination or pass in mind?</span>
              We'll craft a custom itinerary around your bucket list.
            </h2>
            <Link to="/contact" className="btn btn-black">Build My Custom Trip <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Modals */}
      {selectedDestination && (
        <DestinationModal
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
        />
      )}

      <QuickInquiryFloating />
    </>
  );
}
