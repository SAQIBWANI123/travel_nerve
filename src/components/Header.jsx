import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Compass, PhoneCall } from "lucide-react";
import { useData } from "../context/DataContext";

const links = [
  ["/", "Home"],
  ["/destinations", "Destinations"],
  ["/packages", "Tour Packages"],
  ["/gallery", "Gallery"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

export default function Header() {
  const { paymentSettings } = useData();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const phone = paymentSettings?.contactPhone || "+91 8492057147";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-wrap">

        {/* LOGO + BRAND */}
        <Link
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <div className="brand-icon">
            <img
              src="/images/logo.webp"
              alt="Travel Nerve Kashmir Logo"
            />
          </div>

          <div className="brand-text">
            <strong>Travel Nerve Kashmir</strong>
            <small>KASHMIR & LADAKH EXPEDITIONS</small>
          </div>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* NAVIGATION */}
        <nav className={open ? "nav open" : "nav"}>
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                isActive ? "active" : ""
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}

          {/* PHONE */}
          <div className="nav-phone-chip">
            <a
              href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
              className="nav-phone-link"
            >
              <PhoneCall size={14} />
              <span>{phone}</span>
            </a>
          </div>

          {/* CTA */}
          <Link
            className="nav-cta"
            to="/contact"
            onClick={() => setOpen(false)}
          >
            <Compass size={15} />
            Plan My Trip
          </Link>
        </nav>
      </div>
    </header>
  );
}