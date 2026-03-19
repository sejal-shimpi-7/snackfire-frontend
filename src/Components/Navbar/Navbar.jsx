import React, { useEffect, useState, useRef } from "react";
import "./Navbar.css";
import logo from "../../assets/SankLogo.png";
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handler(e) {
      if (open && mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <>
      <nav className={`nav-container ${scrolled ? "nav-scrolled" : ""}`}>
        <div className="nav-inner">

          {/* LOGO */}
          <div className="nav-left">
            <img src={logo} alt="SnakFireLogo" className="brand-img" />
          </div>

          {/* LINKS */}
          <div className="nav-center">
            <a href="#" className="nav-link">Home</a>
            <a href="#" className="nav-link">Categories</a>
            <a href="#" className="nav-link">Bulk Orders</a>
            <a href="#" className="nav-link">About Us</a>
          </div>

          {/* RIGHT */}
          <div className="nav-right">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Search" />
            </div>

            <button className="cart-btn">🛒</button>

            <button
              className={`hamburger ${open ? "is-open" : ""}`}
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>
          </div>

        </div>
      </nav>

      {/* MOBILE */}
      <div className={`mobile-overlay ${open ? "visible" : ""}`}></div>
      <div
        ref={mobileMenuRef}
        className={`mobile-menu ${open ? "open" : ""}`}
      >
        <ul>
          <li>Home</li>
          <li>Categories</li>
          <li>Bulk Orders</li>
          <li>About Us</li>
        </ul>
      </div>
    </>
  );
}
