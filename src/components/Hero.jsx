import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Star, Mountain, MapPin, Sparkles } from "lucide-react";
import { heroSlides } from "../data";

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % heroSlides.length), 5500);
    return () => clearInterval(t);
  }, []);

  const slide = heroSlides[index];

  return (
    <section className="hero">
      {heroSlides.map((s, i) => (
        <div
          key={s.title}
          className={`hero-slide ${i === index ? "show" : ""}`}
          style={{ backgroundImage: `url("${s.image}")` }}
        />
      ))}
      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-top-row">
          <span className="eyebrow"><Sparkles size={12} style={{ marginRight: 4 }} /> {slide.eyebrow}</span>
          <span className="hero-tag-pill">{slide.tag}</span>
        </div>

        <h1>
          {slide.title.split(",").map((part, i) => (
            i === 0 ? <span key={i}>{part}{slide.title.includes(",") ? "," : ""}</span>
              : <em key={i}>{part}</em>
          ))}
        </h1>

        <p>{slide.text}</p>

        <div className="hero-actions">
          <Link to="/packages" className="btn btn-yellow">
            Explore Kashmir & Ladakh Packages <ArrowRight size={17} />
          </Link>
          <Link to="/destinations" className="btn btn-outline">
            View All Destinations
          </Link>
        </div>

        <div className="hero-social-proof">
          <div className="stars-row">
            {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="#F5C518" color="#F5C518" />)}
          </div>
          <span className="proof-text"><strong>4.95 / 5</strong> rating from 500+ verified travellers across Kashmir & Ladakh</span>
        </div>
      </div>

      <div className="hero-floating-badge">
        <div className="badge-inner">
          <MapPin size={18} color="#F5C518" />
          <div>
            <strong>Kashmir & Ladakh Specialist</strong>
            <small>Permits • Cabs • Houseboats • Glamping</small>
          </div>
        </div>
      </div>

      <div className="hero-controls">
        <button onClick={() => setIndex((index - 1 + heroSlides.length) % heroSlides.length)} aria-label="Previous Slide">
          <ChevronLeft size={20} />
        </button>
        <div className="dots">
          {heroSlides.map((_, i) => (
            <button key={i} className={i === index ? "dot active" : "dot"} onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
        <button onClick={() => setIndex((index + 1) % heroSlides.length)} aria-label="Next Slide">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="hero-scroll">
        <div className="scroll-line" />
        <span>SCROLL</span>
      </div>
    </section>
  );
}
