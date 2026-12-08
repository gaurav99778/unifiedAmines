import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ArrowUpRight, 
  MapPin, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Award, 
  FlaskConical, 
  ExternalLink,
  ChevronRight,
  ArrowUp,
  X,
  Factory,
  Droplet,
  Sparkles,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { 
  RiLinkedinFill, 
  RiInstagramLine, 
  RiTwitterXLine, 
  RiMailLine 
} from 'react-icons/ri';
import './Footer.css';

const LEGAL_DOCS = {
  privacy: {
    badge: 'LEGAL & DATA COMPLIANCE',
    title: 'Privacy & Data Governance Policy',
    lastUpdated: 'Updated Q1 2026',
    sections: [
      {
        heading: '1. Enterprise Data Collection & Use',
        content: 'Unified Amines Pvt. Ltd. collects technical inquiries, formulation requirements, procurement specifications, and dispatch telemetry solely to execute chemical supply contracts, prepare Certificates of Analysis (CoA), and deliver direct technical assistance.'
      },
      {
        heading: '2. Non-Disclosure & Intellectual Property',
        content: 'All custom formulations, client blend specifications, stoichiometric parameters, and NDAs signed with commercial partners are held under strict non-disclosure. We do not sell, rent, or distribute proprietary enterprise data to any third party.'
      },
      {
        heading: '3. International Data Transfers & Security',
        content: 'Client data transmitted via our technical inquiry portals is encrypted via TLS 1.3 enterprise protocols. All internal databases adhere to ISO/IEC 27001 data protection standards.'
      }
    ]
  },
  terms: {
    badge: 'COMMERCIAL CONTRACTS',
    title: 'Terms of Chemical Supply & Delivery',
    lastUpdated: 'Updated Q1 2026',
    sections: [
      {
        heading: '1. Standard Commercial Incoterms',
        content: 'Unless otherwise stipulated in a signed Commercial Proforma Invoice, all international maritime and intermodal consignments operate under Incoterms 2020 (FOB Nhava Sheva / CIF destination port).'
      },
      {
        heading: '2. Batch Assurance & Certificate of Analysis',
        content: 'Each dispatch is accompanied by an authenticated Certificate of Analysis (CoA) containing lot-specific gas chromatography assay, moisture content, free amine value, and physical appearance verification.'
      },
      {
        heading: '3. Inspection, Acceptance & Storage',
        content: 'Receiving entities must conduct lot identification and sampling within 14 calendar days of port or factory arrival. Products must be stored according to published Technical Data Sheet (TDS) temperature parameters.'
      }
    ]
  },
  quality: {
    badge: 'QUALITY MANAGEMENT SYSTEM',
    title: 'Quality Assurance & Assay Benchmark',
    lastUpdated: 'Updated Q1 2026',
    sections: [
      {
        heading: '1. Purity Benchmark (≥ 99.8% Assay)',
        content: 'Our synthesis towers and continuous fractionators operate with zero-tolerance variance controls, ensuring our primary, secondary, and tertiary amine derivatives meet pharmacopeia and industrial grade benchmarks.'
      },
      {
        heading: '2. Analytical Testing Regimen',
        content: 'Every manufacturing run undergoes dual testing: online gas chromatography during synthesis, followed by high-performance liquid chromatography (HPLC) and Karl Fischer moisture titration in our certified QA laboratory.'
      },
      {
        heading: '3. ISO 9001:2015 Continuous Improvement',
        content: 'All raw materials undergo incoming inspection (IQC), and retention samples are archived in moisture-free nitrogen storage for a minimum of 24 months post-dispatch.'
      }
    ]
  },
  compliance: {
    badge: 'REGULATORY & ENVIRONMENTAL',
    title: 'Global Compliance & Environmental Standards',
    lastUpdated: 'Updated Q1 2026',
    sections: [
      {
        heading: '1. European Union REACH Compliance',
        content: 'Unified Amines maintains active REACH registrations and pre-registrations for key specialty amine substances exported to European Union member nations, guaranteeing uninterrupted supply chain clearance.'
      },
      {
        heading: '2. Zero Liquid Discharge (ZLD) Certification',
        content: 'Our manufacturing complex at Nardana, Maharashtra operates a comprehensive 100% Zero Liquid Discharge effluent treatment facility, recovering 98.5% of process water through multi-effect evaporators and RO arrays.'
      },
      {
        heading: '3. Global Safety Data Sheet (GHS / SDS)',
        content: 'Every product is distributed with GHS-compliant 16-section Safety Data Sheets according to UN Rev 8 criteria, including comprehensive toxicology, ecotoxicology, and transportation hazard classifications.'
      }
    ]
  }
};

export default function Footer({ hideCta = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeLegalModal, setActiveLegalModal] = useState(null);

  // Keep CTA dock showing everywhere unless hideCta is explicitly passed
  const showCta = !hideCta;

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLinkNavigation = (path, hash, category) => {
    if (location.pathname === path) {
      if (category && path === '/products') {
        const url = `/products?category=${category}#product-universe`;
        navigate(url);
      } else if (hash) {
        const el = document.querySelector(hash);
        if (el) {
          if (window.lenis) {
            window.lenis.scrollTo(el, { offset: -70, duration: 1 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      } else {
        scrollToTop();
      }
    }
  };

  return (
    <footer className="footer" id="main-footer">
      {/* Top subtle ambient light */}
      <div className="footer-ambient-glow" />

      <div className="container footer-container">
        
        {/* Pre-Footer Action CTA Dock (Preserved as requested) */}
        {showCta && (
          <div className="footer-cta-dock glass-panel">
            <div className="cta-dock-text">
              <span className="cta-dock-badge">
                <span className="badge-dot"></span>
                DIRECT TECHNICAL INQUIRIES
              </span>
              <h3 className="cta-dock-title">
                Ready to engineer your custom formulation?
              </h3>
              <p className="cta-dock-sub">
                Connect directly with our senior synthesis chemists and commercial dispatch desk.
              </p>
            </div>
            <div className="cta-dock-action">
              <Link to="/contact" className="footer-cta-btn">
                <span>Request Formulation Quote</span>
                <ArrowUpRight size={18} className="btn-icon" />
              </Link>
            </div>
          </div>
        )}

        {/* Subtle decorative divider for visual breathing room */}
        <div className="footer-grid-divider" />

        {/* 4-Column Main Grid */}
        <div className="footer-main-grid">
          
          {/* Column 1: Brand & Enterprise Profile */}
          <div className="footer-brand-col">
            <Link to="/" onClick={scrollToTop} className="footer-brand-logo">
              Unified <span className="text-orange">Amines</span> <span className="pvt-tag">Pvt. Ltd.</span>
            </Link>

            <p className="footer-brand-desc">
              Pioneering high-purity molecular amine technology, specialized surfactants, and customized esters 
              manufactured for global enterprise industries with zero-tolerance variance.
            </p>

            {/* Enterprise Accreditation Badges */}
            <div className="footer-credentials-grid">
              <div className="cred-badge">
                <ShieldCheck size={15} className="cred-icon text-cyan" />
                <span>ISO 9001:2015</span>
              </div>
              <div className="cred-badge">
                <Award size={15} className="cred-icon text-amber" />
                <span>EU REACH Compliant</span>
              </div>
              <div className="cred-badge">
                <Droplet size={15} className="cred-icon text-emerald" />
                <span>Zero Liquid Discharge</span>
              </div>
              <div className="cred-badge">
                <Factory size={15} className="cred-icon text-blue" />
                <span>45,000+ MT Capacity</span>
              </div>
            </div>
          </div>

          {/* Column 2: Product Portfolio */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">
              <span className="col-title-dot" />
              Product Portfolio
            </h4>
            <ul className="footer-links-list">
              <li>
                <Link 
                  to="/products?category=fatty-amines#product-universe"
                  onClick={() => handleLinkNavigation('/products', '#product-universe', 'fatty-amines')}
                >
                  <span>Specialty Amines & Fatty Diamines</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/products?category=surfactants#product-universe"
                  onClick={() => handleLinkNavigation('/products', '#product-universe', 'surfactants')}
                >
                  <span>Cationic Surfactant Systems</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/products?category=esters#product-universe"
                  onClick={() => handleLinkNavigation('/products', '#product-universe', 'esters')}
                >
                  <span>Fatty Acid Esters & Emulsifiers</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/products?category=specialty#product-universe"
                  onClick={() => handleLinkNavigation('/products', '#product-universe', 'specialty')}
                >
                  <span>Corrosion Inhibitors & Imidazolines</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/products?category=ethoxylation#product-universe"
                  onClick={() => handleLinkNavigation('/products', '#product-universe', 'ethoxylation')}
                >
                  <span>Ethoxylated Specialty Intermediates</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/products?category=sulphonation#product-universe"
                  onClick={() => handleLinkNavigation('/products', '#product-universe', 'sulphonation')}
                >
                  <span>Sulphonation & Phosphite Bases</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate & Quality */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">
              <span className="col-title-dot" />
              Corporate & Quality
            </h4>
            <ul className="footer-links-list">
              <li>
                <Link 
                  to="/about#heritage"
                  onClick={() => handleLinkNavigation('/about', '#heritage')}
                >
                  <span>About Our Heritage (Est. 1996)</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/about#manufacturing"
                  onClick={() => handleLinkNavigation('/about', '#leadership-vision')}
                >
                  <span>Manufacturing Facility & Scale</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/about#purity"
                  onClick={() => handleLinkNavigation('/about', '#leadership-vision')}
                >
                  <span>Analytical Chromatography Lab</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/about#sustainability"
                  onClick={() => handleLinkNavigation('/about', '#leadership-vision')}
                >
                  <span>Sustainability & ZLD Protocol</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact#locations"
                  onClick={() => handleLinkNavigation('/contact', '#locations')}
                >
                  <span>Global Export Corridors</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact?subject=tds-request#inquiry-form"
                  onClick={() => handleLinkNavigation('/contact', '#inquiry-form')}
                >
                  <span>Technical Documentation (TDS / SDS)</span>
                  <ChevronRight size={14} className="hover-chevron" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Manufacturing & Dispatch */}
          <div className="footer-contact-col">
            <h4 className="footer-col-title">
              <span className="col-title-dot" />
              Manufacturing & Dispatch
            </h4>
            
            <div className="contact-info-block">
              {/* Complex Location */}
              <div className="contact-item">
                <div className="contact-icon-badge">
                  <MapPin size={17} />
                </div>
                <div className="contact-text">
                  <span className="contact-subhead">Synthesis Complex & Plant</span>
                  <a 
                    href="https://maps.google.com/?q=GIDC+Industrial+Area+Vadodara+Gujarat+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-address-link"
                    title="Open location on Google Maps"
                  >
                    <span>GIDC Industrial Area, Vadodara, Gujarat - 390010, India</span>
                    <ExternalLink size={12} className="link-ext-icon" />
                  </a>
                </div>
              </div>

              {/* Commercial Desk */}
              <div className="contact-item">
                <div className="contact-icon-badge">
                  <Mail size={17} />
                </div>
                <div className="contact-text">
                  <span className="contact-subhead">Commercial & Export Desk</span>
                  <a 
                    href="mailto:export@unifiedamines.com?subject=Commercial%20Inquiry%20-%20Unified%20Amines" 
                    className="contact-action-link"
                  >
                    export@unifiedamines.com
                  </a>
                </div>
              </div>

              {/* Direct Inquiries */}
              <div className="contact-item">
                <div className="contact-icon-badge">
                  <Phone size={17} />
                </div>
                <div className="contact-text">
                  <span className="contact-subhead">Direct Technical Line</span>
                  <a href="tel:+912652834900" className="contact-action-link">
                    +91 (0265) 283-4900
                  </a>
                </div>
              </div>

              {/* Live Plant Operation Status Badge */}
              <div className="contact-live-status-card">
                <div className="live-ping-indicator">
                  <span className="live-ping-wave"></span>
                  <span className="live-ping-dot"></span>
                </div>
                <div className="live-status-details">
                  <strong>Commercial Dispatch Active</strong>
                  <span>Mon – Sat &bull; 09:00 – 18:30 IST</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="copyright-section">
            <p className="copyright-text">
              &copy; {new Date().getFullYear()} Unified Amines Pvt. Ltd. All Rights Reserved.
            </p>
            <span className="mfg-tag">
              Synthesized in India &bull; Vadodara & Nardana Facilities &bull; Global Enterprise Standard
            </span>
          </div>

          {/* Working Interactive Legal Policy Buttons */}
          <div className="footer-legal-links">
            <button 
              type="button" 
              onClick={() => setActiveLegalModal('privacy')} 
              className="legal-btn"
            >
              Privacy Policy
            </button>
            <span className="legal-dot">•</span>
            <button 
              type="button" 
              onClick={() => setActiveLegalModal('terms')} 
              className="legal-btn"
            >
              Terms of Supply
            </button>
            <span className="legal-dot">•</span>
            <button 
              type="button" 
              onClick={() => setActiveLegalModal('quality')} 
              className="legal-btn"
            >
              Quality Benchmark
            </button>
            <span className="legal-dot">•</span>
            <button 
              type="button" 
              onClick={() => setActiveLegalModal('compliance')} 
              className="legal-btn"
            >
              Global Compliance
            </button>
          </div>

          {/* Social Dock & Scroll to Top */}
          <div className="footer-actions-dock">
            <div className="footer-social-dock">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="LinkedIn" 
                className="social-pill"
                title="LinkedIn"
              >
                <RiLinkedinFill size={16} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram" 
                className="social-pill"
                title="Instagram"
              >
                <RiInstagramLine size={16} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Twitter / X" 
                className="social-pill"
                title="Twitter / X"
              >
                <RiTwitterXLine size={16} />
              </a>
              <a 
                href="mailto:export@unifiedamines.com" 
                aria-label="Email Dispatch" 
                className="social-pill"
                title="Email Dispatch Desk"
              >
                <RiMailLine size={16} />
              </a>
            </div>

            <button 
              type="button" 
              onClick={scrollToTop} 
              className="back-to-top-btn" 
              aria-label="Scroll back to top"
              title="Back to Top"
            >
              <span>Top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

      </div>

      {/* Interactive Legal & Quality Modal Dialog */}
      {activeLegalModal && LEGAL_DOCS[activeLegalModal] && (
        <div className="legal-modal-backdrop" onClick={() => setActiveLegalModal(null)}>
          <div className="legal-modal-card glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="legal-modal-header">
              <div>
                <span className="legal-modal-badge">{LEGAL_DOCS[activeLegalModal].badge}</span>
                <h3 className="legal-modal-title">{LEGAL_DOCS[activeLegalModal].title}</h3>
                <span className="legal-modal-updated">{LEGAL_DOCS[activeLegalModal].lastUpdated}</span>
              </div>
              <button 
                type="button" 
                className="legal-modal-close-btn"
                onClick={() => setActiveLegalModal(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Quick Tabs */}
            <div className="legal-modal-tabs">
              {Object.keys(LEGAL_DOCS).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`modal-tab-btn ${activeLegalModal === key ? 'active' : ''}`}
                  onClick={() => setActiveLegalModal(key)}
                >
                  {LEGAL_DOCS[key].title.split(' ')[0]} {LEGAL_DOCS[key].title.split(' ')[1] || ''}
                </button>
              ))}
            </div>

            <div className="legal-modal-body">
              {LEGAL_DOCS[activeLegalModal].sections.map((sec, idx) => (
                <div key={idx} className="legal-modal-section">
                  <h4>{sec.heading}</h4>
                  <p>{sec.content}</p>
                </div>
              ))}
            </div>

            <div className="legal-modal-footer">
              <span className="legal-seal-note">
                <CheckCircle2 size={16} className="text-emerald" />
                Unified Amines Certified Governance Specification
              </span>
              <button 
                type="button" 
                className="legal-modal-action-btn"
                onClick={() => setActiveLegalModal(null)}
              >
                Close Document
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
