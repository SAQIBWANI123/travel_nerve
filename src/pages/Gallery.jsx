import React, { useState } from "react";
import { Expand, X, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import QuickInquiryFloating from "../components/QuickInquiryFloating";
import { gallery } from "../data";

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [activeImage, setActiveImage] = useState(null);

  const filtered = filter === "all"
    ? gallery
    : gallery.filter(item => item.region.toLowerCase() === filter);

  return (
    <>
      <div className="page-hero" style={{ backgroundImage: "url(/images/ladakh_nubra_camels.png)" }}>
        <div className="page-hero-content">
          <span className="eyebrow">Visual Journey</span>
          <h1>Photo Gallery</h1>
          <p>Breathtaking turquoise lakes, snow-clad gondola peaks, and cold desert sand dunes of Ladakh & Kashmir.</p>
        </div>
      </div>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div className="section-header-wrap">
            <SectionHeading
              eyebrow="Captured Moments"
              title="Travel Through <span>Our Lens</span>"
              text="Explore authentic photographs taken across our tours in Kashmir and Ladakh."
            />

            <div className="filter-group">
              <button
                className={`filter-btn ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
              >
                All Photos ({gallery.length})
              </button>
              <button
                className={`filter-btn ${filter === "ladakh" ? "active" : ""}`}
                onClick={() => setFilter("ladakh")}
              >
                🏔️ Ladakh Landscapes
              </button>
              <button
                className={`filter-btn ${filter === "kashmir" ? "active" : ""}`}
                onClick={() => setFilter("kashmir")}
              >
                🌸 Kashmir Valleys
              </button>
            </div>
          </div>

          <div className="gallery-grid">
            {filtered.map((item, i) => (
              <div
                className="gal-item"
                key={item.url}
                onClick={() => setActiveImage(item)}
                tabIndex={0}
                role="button"
                onKeyDown={e => e.key === "Enter" && setActiveImage(item)}
              >
                <img src={item.url} alt={item.title} loading="lazy" />
                <div className="gal-overlay">
                  <div className="gal-text-info">
                    <span className="gal-region"><MapPin size={11} /> {item.region}</span>
                    <h4>{item.title}</h4>
                  </div>
                  <Expand size={26} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="lightbox-backdrop" onClick={() => setActiveImage(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setActiveImage(null)}>
              <X size={24} />
            </button>
            <img src={activeImage.url} alt={activeImage.title} />
            <div className="lightbox-caption">
              <span>{activeImage.region} Region</span>
              <h3>{activeImage.title}</h3>
            </div>
          </div>
        </div>
      )}

      <QuickInquiryFloating />
    </>
  );
}
