import React, { useState, useEffect, useRef, useMemo } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import MagneticButton from './MagneticButton';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 20);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef(null);

  // Scroll detection (passive + only updates state when threshold crosses)
  useEffect(() => {
    let lastScrolled = window.scrollY > 20;
    const handleScroll = () => {
      const next = window.scrollY > 20;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    const t = setTimeout(() => setMobileMenuOpen(false), 0);
    return () => clearTimeout(t);
  }, [location.pathname]);

  // Handle mobile menu scroll locking, Lenis pause, and animation
  useEffect(() => {
    if (mobileMenuOpen) {
      if (window.lenis) {
        window.lenis.stop();
      }
      document.body.style.overflow = 'hidden';
      // Animate links in
      gsap.fromTo('.mobile-nav-link, .mobile-nav-cta', 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.15 }
      );
    } else {
      if (window.lenis) {
        window.lenis.start();
      }
      document.body.style.overflow = '';
    }
    return () => {
      if (window.lenis) {
        window.lenis.start();
      }
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle escape key and screen resize for mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  // Initial Reveal Animation
  useEffect(() => {
    const tl = gsap.timeline();
    
    // Animate Navbar down
    tl.fromTo(navRef.current, 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );
    
    // Prominent Logo Reveal (crystal clear entrance, no blur filter rasterization)
    tl.fromTo(logoRef.current,
      { scale: 0.9, opacity: 0, y: -4 },
      { scale: 1, opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      "-=0.6"
    );

    // Stagger Links
    if (linksRef.current) {
      tl.fromTo(linksRef.current.children,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
        "-=0.8"
      );
    }
  }, []);

  return (
    <>
      <div className={`navbar-scrim ${scrolled ? 'visible' : ''}`} aria-hidden="true" />
      <nav ref={navRef} className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
        {/* Prominent Logo */}
        <Link to="/" className="navbar-logo interactive" ref={logoRef}>
          <img 
            src="/logo.webp?v=3" 
            alt="Unified Amines Logo" 
            className="logo-image"
            width="190"
            height="46"
            loading="eager"
            decoding="async"
            onError={(e) => { 
              if (!e.target.dataset.fallback) {
                e.target.dataset.fallback = '1';
                e.target.src = '/logo.png?v=3';
                return;
              }
              e.target.style.display = 'none'; 
              e.target.nextSibling.style.display = 'block'; 
            }} 
          />
          <span className="logo-text" style={{ display: 'none' }}>
            Unified <span className="text-gradient">Amines</span>
          </span>
        </Link>

        {/* Links */}
        <div className="navbar-links" ref={linksRef}>
          <NavLink to="/" className={({isActive}) => isActive ? "nav-link active interactive" : "nav-link interactive"} end>
            Home
          </NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? "nav-link active interactive" : "nav-link interactive"}>
            About Us
          </NavLink>
          <NavLink to="/products" className={({isActive}) => isActive ? "nav-link active interactive" : "nav-link interactive"}>
            Products
          </NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? "nav-link active interactive" : "nav-link interactive"}>
            Contact Us
          </NavLink>
        </div>

        {/* CTA */}
        <div className="navbar-cta">
          <MagneticButton href="/contact" className="navbar-btn">
            Request Quote
          </MagneticButton>
        </div>

          <button 
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className={`mobile-menu-btn interactive ${mobileMenuOpen ? 'active' : ''}`} 
            onClick={() => setMobileMenuOpen(prev => !prev)}
          >
            <div className="hamburger">
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay - OUTSIDE <nav> so it occupies the full viewport without transform clipping */}
      <div 
        className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!mobileMenuOpen}
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setMobileMenuOpen(false);
          }
        }}
      >
        <div className="mobile-menu-content">
          <NavLink to="/" end className="mobile-nav-link interactive" onClick={() => setMobileMenuOpen(false)}>Home</NavLink>
          <NavLink to="/about" className="mobile-nav-link interactive" onClick={() => setMobileMenuOpen(false)}>About Us</NavLink>
          <NavLink to="/products" className="mobile-nav-link interactive" onClick={() => setMobileMenuOpen(false)}>Products</NavLink>
          <NavLink to="/contact" className="mobile-nav-link interactive" onClick={() => setMobileMenuOpen(false)}>Contact Us</NavLink>
          <div className="mobile-nav-cta">
            <Link to="/contact" className="primary-btn interactive" onClick={() => setMobileMenuOpen(false)}>
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
