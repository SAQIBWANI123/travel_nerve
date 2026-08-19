import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, Filter } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import PackageCard from "../components/PackageCard";
import PackageModal from "../components/PackageModal";
import QuickInquiryFloating from "../components/QuickInquiryFloating";
import { useData } from "../context/DataContext";

export default function Packages() {
  const { packages } = useData();
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [modalInitialTab, setModalInitialTab] = useState("itinerary");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filtered = packages.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                          (p.details && p.details.some(d => d.toLowerCase().includes(search.toLowerCase()))) ||
                          (p.tag && p.tag.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = categoryFilter === "all"
      ? true
      : categoryFilter === "ladakh"
      ? (p.region === "Ladakh" || p.region === "Combined")
      : categoryFilter === "kashmir"
      ? p.region === "Kashmir"
      : p.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  function handlePackageClick(pkg) {
    setModalInitialTab("itinerary");
    setSelectedPackage(pkg);
  }

  function handleBookNowClick(pkg) {
    setModalInitialTab("qr-booking");
    setSelectedPackage(pkg);
  }

  return (
    <>
      <div className="page-hero" style={{ backgroundImage: "url(/images/ladakh_bike_expedition.png)" }}>
        <div className="page-hero-content">
          <span className="eyebrow">Himalayan Holiday Packages</span>
          <h1>Tour Packages</h1>
          <p>Handcrafted itineraries across Ladakh and Kashmir with hotel options, private transport, permits, and 24/7 local support.</p>
        </div>
      </div>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <SectionHeading
            eyebrow="Choose Your Escape"
            title="Our Most <span>Popular Tour Packages</span>"
            text="Click on any package to view day-wise itineraries, inclusions, hotel options, or scan the QR Code for instant booking."
          />

          {/* Filter & Search Bar */}
          <div className="filter-bar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search Ladakh, Bike, Pangong, Honeymoon, Gulmarg..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <button
                className={`filter-btn ${categoryFilter === "all" ? "active" : ""}`}
                onClick={() => setCategoryFilter("all")}
              >
                All Packages ({packages.length})
              </button>
              <button
                className={`filter-btn ${categoryFilter === "ladakh" ? "active" : ""}`}
                onClick={() => setCategoryFilter("ladakh")}
              >
                🏔️ Ladakh Special
              </button>
              <button
                className={`filter-btn ${categoryFilter === "kashmir" ? "active" : ""}`}
                onClick={() => setCategoryFilter("kashmir")}
              >
                🌸 Kashmir Classic
              </button>
              <button
                className={`filter-btn ${categoryFilter === "biker" ? "active" : ""}`}
                onClick={() => setCategoryFilter("biker")}
              >
                🏍️ Motorbike Expeditions
              </button>
              <button
                className={`filter-btn ${categoryFilter === "honeymoon" ? "active" : ""}`}
                onClick={() => setCategoryFilter("honeymoon")}
              >
                💖 Honeymoon Special
              </button>
            </div>
          </div>

          <div className="package-grid">
            {filtered.map(p => (
              <PackageCard
                key={p.id}
                pkg={p}
                onSelect={handlePackageClick}
                onBookNow={handleBookNowClick}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="no-results-box">
              <h3>No packages match your search criteria</h3>
              <p>Try searching for a different keyword or view all tour packages.</p>
              <button
                className="btn btn-yellow"
                onClick={() => { setSearch(""); setCategoryFilter("all"); }}
              >
                Clear All Search Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section style={{ padding: "0 0 80px" }}>
        <div className="container">
          <div className="cta-inner" style={{ borderRadius: 16 }}>
            <h2>
              <span>Need something unique or customized?</span>
              Tell us your group size, budget & dream destinations.
            </h2>
            <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
              <Link to="/contact" className="btn btn-black">Build My Itinerary <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Package Modal */}
      {selectedPackage && (
        <PackageModal
          pkg={selectedPackage}
          initialTab={modalInitialTab}
          onClose={() => setSelectedPackage(null)}
        />
      )}

      <QuickInquiryFloating />
    </>
  );
}
