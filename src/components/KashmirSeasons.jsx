import React, { useState } from "react";
import { Sun, Snowflake, Flower2, Leaf, Calendar, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const seasonsData = [
  {
    id: "spring",
    name: "Spring Paradise",
    months: "March – May",
    icon: Flower2,
    badge: "🌸 Flowering & Blossoms",
    temp: "10°C to 20°C",
    image: "/images/kashmir_spring_tulip_garden.png",
    description: "Witness Kashmir awaken in vibrant hues! Asia's largest Tulip Garden opens in Srinagar with millions of blooming tulips, almond groves in full flower, and snow-capped peaks in the backdrop.",
    highlights: ["Indira Gandhi Memorial Tulip Festival", "Almond Blossom (Badamwari Gardens)", "Shikara Ride on Dal Lake with pleasant breeze", "Floating Vegetable Market tours"]
  },
  {
    id: "summer",
    name: "Lush Green Summer",
    months: "June – August",
    icon: Sun,
    badge: "☀️ Meadow & River Season",
    temp: "15°C to 30°C",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85",
    description: "Escape the plains heat into cool pine valleys. Ideal for Gulmarg Gondola rides, trout fishing in Pahalgam's Lidder river, and high-altitude alpine lake treks (Great Lakes Trek).",
    highlights: ["Gulmarg Gondola Ride (Phase 1 & 2)", "Pahalgam Betaab & Aru Valleys", "White Water Rafting in Sonmarg", "Camping under starry skies in Doodhpathri"]
  },
  {
    id: "autumn",
    name: "Golden Chinar Autumn",
    months: "September – November",
    icon: Leaf,
    badge: "🍁 Golden Leaves & Saffron",
    temp: "8°C to 22°C",
    image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=85",
    description: "Kashmir turns into a golden fairytale! Magnificent Chinar trees turn fiery orange and gold in Mughal Gardens. Harvest season of purple Saffron flowers in Pampore & fresh apples.",
    highlights: ["Golden Chinar walks in Nishat & Shalimar Gardens", "Pampore Saffron Harvest Experience", "Apple Orchard picking in Shopian", "Crisp mountain air & clear photography skies"]
  },
  {
    id: "winter",
    name: "Wonderland Winter",
    months: "December – February",
    icon: Snowflake,
    badge: "❄️ Snowfall & Skiing",
    temp: "-5°C to 10°C",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85",
    description: "A blanket of pure white snow transforms Kashmir. Gulmarg becomes Asia's premier skiing destination, frozen lakes shimmer, and warm wooden houseboats offer cozy Kangri fire heaters.",
    highlights: ["Skiing & Snowboarding in Gulmarg", "Sledge riding & Snowmobiles in Sonmarg", "Heating Kangri & Wazwan feast in Houseboats", "Frozen Drung Waterfall frozen ice pillars"]
  }
];

export default function KashmirSeasons() {
  const [activeSeason, setActiveSeason] = useState(seasonsData[0]);

  return (
    <section className="seasons-section">
      <div className="container">
        <div className="section-heading text-center" style={{ textCenter: "center", margin: "0 auto 40px", maxWidth: 700 }}>
          <span className="eyebrow"><Sparkles size={12} /> 12 Months of Magic</span>
          <h2 style={{ textAlign: "center" }}>Kashmir <span>Throughout The Year</span></h2>
          <p style={{ margin: "0 auto", textAlign: "center" }}>
            Every season in Kashmir tells a different story. Choose your favourite time to travel and explore tailored itineraries.
          </p>
        </div>

        {/* Season Selector Tabs */}
        <div className="season-tabs">
          {seasonsData.map(s => {
            const Icon = s.icon;
            const isActive = activeSeason.id === s.id;
            return (
              <button
                key={s.id}
                type="button"
                className={`season-tab-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveSeason(s)}
              >
                <Icon size={18} />
                <div>
                  <strong>{s.name}</strong>
                  <small>{s.months}</small>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Season Showcase Card */}
        <div className="season-showcase-card">
          <div className="season-img-side">
            <img src={activeSeason.image} alt={activeSeason.name} />
            <div className="season-img-overlay" />
            <span className="season-badge-pill">{activeSeason.badge}</span>
            <div className="season-temp-chip">
              <Calendar size={14} /> Avg. Temp: <strong>{activeSeason.temp}</strong>
            </div>
          </div>

          <div className="season-info-side">
            <div className="season-months-tag">{activeSeason.months}</div>
            <h3>{activeSeason.name}</h3>
            <p>{activeSeason.description}</p>

            <div className="season-highlights-wrap">
              <h4>Best Experiences in {activeSeason.name.split(" ")[0]}</h4>
              <div className="season-highlights-grid">
                {activeSeason.highlights.map(h => (
                  <div className="season-h-item" key={h}>
                    <Sparkles size={14} color="#F5C518" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="season-cta-row">
              <Link
                to={`/contact?dest=Kashmir%20${encodeURIComponent(activeSeason.name)}`}
                className="btn btn-yellow"
              >
                Book {activeSeason.name} Trip <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
