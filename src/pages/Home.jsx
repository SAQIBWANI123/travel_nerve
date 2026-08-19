import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ShieldCheck, Sparkles, Headphones, Car, Star,
  Plus, Minus, Clock, Calendar, Compass, MapPin, CheckCircle2, Mountain, QrCode
} from "lucide-react";
import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import DestinationCard from "../components/DestinationCard";
import PackageCard from "../components/PackageCard";
import KashmirSeasons from "../components/KashmirSeasons";
import DestinationModal from "../components/DestinationModal";
import PackageModal from "../components/PackageModal";
import QuickInquiryFloating from "../components/QuickInquiryFloating";
import BlogModal from "../components/BlogModal";
import { useData } from "../context/DataContext";
import { gallery, googleReviews, faqs } from "../data";

function FAQ({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{faq.question}</span>
        {open ? <Minus size={18} /> : <Plus size={18} />}
      </button>
      <div className="faq-answer"><p>{faq.answer}</p></div>
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="review-card">
      <div className="review-top">
        <div className="review-avatar">{review.avatar}</div>
        <div className="review-meta">
          <strong>{review.name}</strong>
          <span>{review.location}</span>
        </div>
      </div>
      <div className="review-stars">
        {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="#FBBC05" color="#FBBC05" />)}
      </div>
      <p className="review-text">"{review.text}"</p>
      <div className="review-footer">
        <span className="review-trip">{review.trip}</span>
        <span className="review-date">{review.date}</span>
      </div>
    </div>
  );
}

function BlogCard({ post, onSelect }) {
  return (
    <div
      className="blog-card interactive-blog-card"
      onClick={() => onSelect && onSelect(post)}
      tabIndex={0}
      role="button"
      onKeyDown={e => e.key === "Enter" && onSelect && onSelect(post)}
    >
      <div className="blog-img">
        <img src={post.image} alt={post.title} loading="lazy" />
        <span className="blog-category">{post.category}</span>
      </div>
      <div className="blog-body">
        <div className="blog-meta">
          <span><Calendar size={11} />{post.date}</span>
          <span><Clock size={11} />{post.readTime}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="blog-author">
          <div className="blog-avatar">{post.author.split(" ").map(n => n[0]).join("")}</div>
          <span className="blog-author-name">{post.author}</span>
          <span className="read-more">Read Article <ArrowRight size={12} /></span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { packages, destinations, blogs } = useData();
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [modalInitialTab, setModalInitialTab] = useState("itinerary");
  const [destRegionFilter, setDestRegionFilter] = useState("all");
  const [pkgRegionFilter, setPkgRegionFilter] = useState("all");

  const blogPosts = blogs || [];

  const filteredDestinations = destRegionFilter === "all"
    ? destinations
    : destinations.filter(d => d.region?.toLowerCase() === destRegionFilter);

  const filteredPackages = pkgRegionFilter === "all"
    ? packages
    : packages.filter(p => p.region?.toLowerCase() === pkgRegionFilter || p.region?.toLowerCase() === "combined");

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
      <Hero />

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stats-inner">
          <div className="stat-item"><strong>10+</strong><span>Years Experience</span></div>
          <div className="stat-item"><strong>5,500+</strong><span>Happy Travellers</span></div>
          <div className="stat-item"><strong>35+</strong><span>Curated Itineraries</span></div>
          <div className="stat-item"><strong>4.95 ★</strong><span>Google Rating</span></div>
        </div>
      </div>

      {/* Region Spotlight Banner */}
      <section className="region-spotlight-section">
        <div className="container">
          <div className="spotlight-grid">
            <div
              className={`spotlight-card ${destRegionFilter === "ladakh" ? "active" : ""}`}
              onClick={() => setDestRegionFilter("ladakh")}
            >
              <img src="/images/ladakh_pangong_hero.png" alt="Ladakh High Passes" />
              <div className="spotlight-overlay" />
              <div className="spotlight-content">
                <span className="spotlight-tag">REGION FOCUS</span>
                <h3>Ladakh High Altitude Passes</h3>
                <p>Turquoise lakes (Pangong, Tso Moriri), Nubra sand dunes, Khardung La pass & Hanle stargazing.</p>
                <span className="spotlight-link">Explore Ladakh ({destinations.filter(d => d.region === "Ladakh").length} Spots) <ArrowRight size={14} /></span>
              </div>
            </div>

            <div
              className={`spotlight-card ${destRegionFilter === "kashmir" ? "active" : ""}`}
              onClick={() => setDestRegionFilter("kashmir")}
            >
              <img src="/images/kashmir_spring_tulip_garden.png" alt="Kashmir Valleys" />
              <div className="spotlight-overlay" />
              <div className="spotlight-content">
                <span className="spotlight-tag">REGION FOCUS</span>
                <h3>Kashmir Valley Paradise</h3>
                <p>Gulmarg snow gondola, Pahalgam pine valleys, Sonmarg glaciers & Dal Lake houseboats.</p>
                <span className="spotlight-link">Explore Kashmir ({destinations.filter(d => d.region === "Kashmir").length} Spots) <ArrowRight size={14} /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kashmir Throughout the Year (4 Seasons) Section */}
      <KashmirSeasons />

      {/* Destinations Section */}
      <section className="destinations-section">
        <div className="container">
          <div className="section-header-wrap">
            <SectionHeading
              eyebrow="Places to Explore"
              title="Destinations in <span>Kashmir & Ladakh</span>"
              text="From iconic high altitude lakes and cold deserts of Ladakh to alpine green valleys of Kashmir."
            />
            <div className="filter-group">
              <button
                className={`filter-btn ${destRegionFilter === "all" ? "active" : ""}`}
                onClick={() => setDestRegionFilter("all")}
              >
                All Destinations ({destinations.length})
              </button>
              <button
                className={`filter-btn ${destRegionFilter === "ladakh" ? "active" : ""}`}
                onClick={() => setDestRegionFilter("ladakh")}
              >
                🏔️ Ladakh Region ({destinations.filter(d => d.region === "Ladakh").length})
              </button>
              <button
                className={`filter-btn ${destRegionFilter === "kashmir" ? "active" : ""}`}
                onClick={() => setDestRegionFilter("kashmir")}
              >
                🌸 Kashmir Valleys ({destinations.filter(d => d.region === "Kashmir").length})
              </button>
            </div>
          </div>

          <div className="destination-grid">
            {filteredDestinations.slice(0, 6).map(d => (
              <DestinationCard
                key={d.id}
                destination={d}
                onSelect={dest => setSelectedDestination(dest)}
              />
            ))}
          </div>

          <div className="center-action">
            <Link to="/destinations" className="btn btn-outline-dark">
              View All {destinations.length} Destinations <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="packages-section">
        <div className="container">
          <div className="section-header-wrap">
            <SectionHeading
              eyebrow="Handpicked Journeys"
              title="Featured <span>Tour Packages</span>"
              text="Customized packages with hotels, camps, permits, and private transport. Scan QR code to instantly reserve your package."
            />
            <div className="filter-group">
              <button
                className={`filter-btn ${pkgRegionFilter === "all" ? "active" : ""}`}
                onClick={() => setPkgRegionFilter("all")}
              >
                All Packages ({packages.length})
              </button>
              <button
                className={`filter-btn ${pkgRegionFilter === "ladakh" ? "active" : ""}`}
                onClick={() => setPkgRegionFilter("ladakh")}
              >
                🏔️ Ladakh Expeditions
              </button>
              <button
                className={`filter-btn ${pkgRegionFilter === "kashmir" ? "active" : ""}`}
                onClick={() => setPkgRegionFilter("kashmir")}
              >
                🌸 Kashmir Classic
              </button>
              <button
                className={`filter-btn ${pkgRegionFilter === "biker" ? "active" : ""}`}
                onClick={() => setPkgRegionFilter("biker")}
              >
                🏍️ Motorbike Specials
              </button>
            </div>
          </div>

          <div className="package-grid">
            {filteredPackages.map(p => (
              <PackageCard
                key={p.id}
                pkg={p}
                onSelect={handlePackageClick}
                onBookNow={handleBookNowClick}
              />
            ))}
          </div>

          <div className="center-action">
            <Link to="/packages" className="btn btn-black">
              See All Packages & Itineraries <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="container">
          <div className="why-inner">
            <div className="why-image">
              <img src="/images/ladakh_bike_expedition.png" alt="Ladakh Mountain Expedition" />
              <div className="why-image-badge">
                <strong>100%</strong>
                <span>Safety & Oxygen Support</span>
              </div>
            </div>
            <div className="why-copy">
              <span className="eyebrow">Why choose Travel Nerve Kashmir</span>
              <h2>Your trip. Our <span>local Himalayan expertise.</span></h2>
              <p>We combine deep local roots in Srinagar and Leh with flawless planning. From high pass permits to oxygen-equipped cabs and lakeside camps, we ensure smooth journeys.</p>
              <div className="feature-grid">
                <div className="feature-item">
                  <div className="feature-icon"><ShieldCheck size={18} /></div>
                  <strong>Permits & Safety First</strong>
                  <small>100% Inner Line Permit paperwork & oxygen cylinders in all high-altitude cabs.</small>
                </div>
                <div className="feature-item">
                  <div className="feature-icon"><Sparkles size={18} /></div>
                  <strong>Handpicked Stays & Glamping</strong>
                  <small>Luxury lakeside dome tents at Pangong, houseboats on Dal Lake, and snow resorts.</small>
                </div>
                <div className="feature-item">
                  <div className="feature-icon"><Headphones size={18} /></div>
                  <strong>24/7 On-Ground Support</strong>
                  <small>Local coordinators in Leh and Srinagar available round the clock during your trip.</small>
                </div>
                <div className="feature-item">
                  <div className="feature-icon"><Car size={18} /></div>
                  <strong>Private Cabs & Experienced Drivers</strong>
                  <small>Skilled mountain drivers who know every pass, valley, and secret photo spot.</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="reviews-section">
        <div className="container">
          <div className="reviews-header">
            <SectionHeading
              eyebrow="Real Travellers, Real Stories"
              title="What our guests <span>say about us</span>"
              text="Over 500 verified 5-star reviews on Google from travellers visiting Kashmir & Ladakh."
            />
            <div className="google-badge">
              <div className="google-logo">
                <span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span>
              </div>
              <div>
                <div className="google-stars">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#FBBC05" color="#FBBC05" />)}
                </div>
                <div className="google-score">
                  <strong>4.95</strong>
                  <small>500+ reviews</small>
                </div>
              </div>
            </div>
          </div>
          <div className="reviews-scroller">
            {googleReviews.slice(0, 3).map(r => <ReviewCard key={r.name} review={r} />)}
          </div>
        </div>
      </section>

      {/* Gallery Mosaic */}
      <section className="gallery-section">
        <div className="container">
          <SectionHeading
            eyebrow="Travel Moments"
            title="A <span>glimpse of the journey</span>"
            text="Moments from Pangong Lake, Nubra sand dunes, Khardung La, and Kashmir snow peaks."
          />
          <div className="gallery-mosaic">
            {gallery.slice(0, 5).map((item, i) => (
              <div key={item.url} className={`gallery-item-wrap gallery-${i}`}>
                <img src={item.url} alt={item.title} loading="lazy" />
                <span className="gallery-caption">{item.title}</span>
              </div>
            ))}
          </div>
          <div className="center-action">
            <Link to="/gallery" className="btn btn-black">Open Full Photo Gallery <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <div className="container">
          <div className="faq-inner">
            <div className="faq-left">
              <span className="eyebrow">Common Questions</span>
              <h2>Planning Kashmir or Ladakh? <span>We've got answers.</span></h2>
              <p>Everything you need to know about permits, acclimatization, best travel months, and custom bookings.</p>
              <Link to="/contact" className="btn btn-yellow">Ask Us Anything <ArrowRight size={16} /></Link>
            </div>
            <div className="faq-list">
              {faqs.map(f => <FAQ key={f.question} faq={f} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="blog-section">
        <div className="container">
          <SectionHeading
            eyebrow="Travel Guides"
            title="Insights & <span>Himalayan Guides</span>"
            text="Expert advice on acclimatization, pass conditions, and secret destinations. Click any card to read."
          />
          <div className="blog-grid">
            {blogPosts.slice(0, 3).map(post => (
              <BlogCard
                key={post.id || post.title}
                post={post}
                onSelect={p => setSelectedBlog(p)}
              />
            ))}
          </div>
          <div className="center-action">
            <Link to="/blog" className="btn btn-outline-dark">
              View All {blogPosts.length} Travel Guides <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-section">
        <div className="cta-banner">
          <div className="cta-inner">
            <h2>
              <span>Ready for your Kashmir or Ladakh adventure?</span>
              Tell us your preferred dates & destinations — we'll craft the rest.
            </h2>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-black">Plan My Custom Trip <ArrowRight size={16} /></Link>
              <a href="tel:+919999999999" className="btn btn-outline-dark">Call Us Now</a>
            </div>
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

      {selectedPackage && (
        <PackageModal
          pkg={selectedPackage}
          initialTab={modalInitialTab}
          onClose={() => setSelectedPackage(null)}
        />
      )}

      {selectedBlog && (
        <BlogModal
          post={selectedBlog}
          onClose={() => setSelectedBlog(null)}
        />
      )}

      {/* Floating Action Buttons */}
      <QuickInquiryFloating />
    </>
  );
}
