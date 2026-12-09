import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Factory, Globe2, ArrowRight, Sparkles, CheckCircle2, ChevronRight, Compass } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ceoCutout from '../assets/ceo-chirag-cutout.webp';
import './CeoMessage.css';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_TABS = [
  {
    id: 'purity',
    index: '01',
    label: 'Molecular Purity',
    headline: '“We eliminate variability. Every batch reaches 99.98% purity.”',
    body: 'We founded Unified with a non-negotiable benchmark: zero deviation in specialty amine synthesis. From our continuous fractional distillation towers to moisture-free nitrogen-sealed dispatch, our chemistry meets the world’s most exacting pharmacopeia standards.',
    telemetry: [
      { text: '99.98% Guaranteed Assay' },
      { text: 'Continuous Gas Chromatography Testing' },
    ],
  },
  {
    id: 'scale',
    index: '02',
    label: 'Nardana Scale',
    headline: '“Engineered for high-volume velocity and absolute safety.”',
    body: 'Our state-of-the-art manufacturing complex at Nardana, Maharashtra represents a bold leap in chemical engineering. Operating at 45,000+ MT annual synthesis capacity, the facility runs on 100% Zero Liquid Discharge (ZLD) to harmonize industrial scale with planetary stewardship.',
    telemetry: [
      { text: '45,000+ MT Capacity' },
      { text: '100% Zero Liquid Discharge (ZLD)' },
    ],
  },
  {
    id: 'trust',
    index: '03',
    label: 'Global Alliances',
    headline: '“We don’t just supply chemicals — we architect long-term trust.”',
    body: 'Chemistry powers life-saving therapeutics, modern agriculture, and renewable materials. We work shoulder-to-shoulder with R&D heads and procurement leaders across 20+ countries, delivering transparent technical documentation and reliable supply security year after year.',
    telemetry: [
      { text: '20+ Global Export Markets' },
      { text: 'Dedicated Technical Support' },
    ],
  },
];

export default function CeoMessage() {
  const location = useLocation();
  const sectionRef = useRef(null);
  const cardContentRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);

  // Synchronize hash with manifesto tabs
  useEffect(() => {
    let targetTab = null;
    if (location.hash === '#purity') targetTab = 0;
    else if (location.hash === '#manufacturing' || location.hash === '#sustainability') targetTab = 1;
    else if (location.hash === '#alliances') targetTab = 2;

    if (targetTab !== null) {
      setActiveTab(targetTab);
      const timer = setTimeout(() => {
        const el = document.getElementById('leadership-vision');
        if (el) {
          if (window.lenis) {
            window.lenis.scrollTo(el, { offset: -60, duration: 1 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  // Smooth Content Transition on Tab Change
  const handleTabChange = (index) => {
    if (index === activeTab) return;
    
    gsap.to(cardContentRef.current, {
      opacity: 0,
      y: -10,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        setActiveTab(index);
        gsap.fromTo(
          cardContentRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
        );
      },
    });
  };

  useEffect(() => {
    // Refresh ScrollTrigger to calculate exact offsets with pinSpacing from InnovationTimeline
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    const ctx = gsap.context(() => {
      // 1. Header entrance when header reaches viewport
      gsap.from('.ceo-stage-header', {
        y: 35,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ceo-stage-header',
          start: 'top 78%',
          toggleActions: 'play none none reverse',
          invalidateOnRefresh: true,
        },
      });

      // 2. Stage & CEO Cutout entrance when stage enters view (starts slightly later when well into view)
      const stageTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.ceo-stage-layout',
          start: 'top 58%',
          toggleActions: 'play none none reverse',
          invalidateOnRefresh: true,
        },
      });

      stageTl
        .from('.ceo-cutout-stage', {
          x: -40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
        })
        .from('.ceo-interactive-column', {
          x: 40,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
        }, '-=0.55')
        .from('.ceo-telemetry-chip', {
          scale: 0.75,
          opacity: 0,
          stagger: 0.18,
          duration: 0.6,
          ease: 'back.out(1.7)',
        }, '-=0.35');
    }, sectionRef);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  const currentTab = MANIFESTO_TABS[activeTab];

  return (
    <section ref={sectionRef} className="ceo-stage-section" id="leadership-vision">
      {/* Dynamic Ambient Glows */}
      <div className="ceo-stage-ambient ceo-ambient-orange" />
      <div className="ceo-stage-ambient ceo-ambient-blue" />
      <div className="ceo-stage-grid" />

      <div className="container ceo-stage-container">
        
        {/* Header Section */}
        <div className="ceo-stage-header">
          <div className="ceo-stage-pill">
            <span className="ceo-pill-dot" />
            <span className="ceo-pill-text">Executive Leadership Perspective</span>
          </div>
          <h2 className="ceo-stage-title">
            Architecting the Future of High-Purity Chemistry
          </h2>
          <p className="ceo-stage-subtitle">
            Direct dispatch from the Founder's desk on our technical philosophy, manufacturing scale, and global integrity.
          </p>
        </div>

        {/* Two-Column Stage */}
        <div className="ceo-stage-layout">
          
          {/* Left: Freestanding High-Res Cutout with Atmospheric Backlight */}
          <div className="ceo-cutout-stage">
            
            {/* Ambient Silhouette Halo */}
            <div className="ceo-silhouette-halo" />

            {/* Orbiting Orbital Rings */}
            <div className="ceo-stage-rings">
              <div className="ceo-ring-outer" />
              <div className="ceo-ring-inner">
                <span className="ceo-ring-dot" />
              </div>
            </div>

            {/* Hologram Pedestal Base */}
            <div className="ceo-pedestal-base" />

            {/* Pure Cutout Image (Clean Transparent Silhouette) */}
            <div className="ceo-cutout-wrapper">
              <img 
                src={ceoCutout} 
                alt="Chirag Naik - Founder & Chief Executive Officer" 
                className="ceo-cutout-img"
                width="920"
                height="1058"
                loading="lazy"
                decoding="async"
                onLoad={() => ScrollTrigger.refresh()}
              />
            </div>

            {/* Floating Telemetry 1: Leadership Identity */}
            <div className="ceo-telemetry-chip ceo-telemetry-top">
              <div className="ceo-chip-icon">
                <ShieldCheck size={18} />
              </div>
              <div className="ceo-chip-content">
                <span className="ceo-chip-title">Chirag Naik</span>
                <span className="ceo-chip-desc">Founder & Chief Executive Officer</span>
              </div>
            </div>

            {/* Floating Telemetry 2: Synthesis Hub */}
            <div className="ceo-telemetry-chip ceo-telemetry-bottom">
              <div className="ceo-chip-icon">
                <Factory size={18} />
              </div>
              <div className="ceo-chip-content">
                <span className="ceo-chip-title">Nardana Facility</span>
                <span className="ceo-chip-desc">Maharashtra Chemical Hub</span>
              </div>
            </div>

          </div>

          {/* Right: Interactive 3-Pillar Manifesto */}
          <div className="ceo-interactive-column">
            
            {/* Tab Selector Buttons */}
            <div className="ceo-tab-nav" role="tablist">
              {MANIFESTO_TABS.map((tab, idx) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === idx}
                  className={`ceo-tab-btn ${activeTab === idx ? 'active' : ''}`}
                  onClick={() => handleTabChange(idx)}
                >
                  <span className="ceo-tab-index">{tab.index}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Dynamic Content Card */}
            <div className="ceo-manifesto-card">
              <div ref={cardContentRef}>
                <h3 className="ceo-quote-lead">
                  {currentTab.headline}
                </h3>
                <p className="ceo-quote-text">
                  {currentTab.body}
                </p>

                {/* Micro Telemetry Items */}
                <div className="ceo-card-telemetry">
                  {currentTab.telemetry.map((item, i) => (
                    <div key={i} className="ceo-telemetry-item">
                      <span className="ceo-telem-indicator" />
                      <span className="ceo-telem-text">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Executive Identity Bar (No Signature) */}
            <div className="ceo-executive-bar">
              <div className="ceo-bar-left">
                <div className="ceo-avatar-badge">CN</div>
                <div className="ceo-bar-info">
                  <span className="ceo-bar-name">Chirag Naik</span>
                  <span className="ceo-bar-title">Founder & CEO, Unified Chemical Synthesis</span>
                </div>
              </div>
              <div className="ceo-bar-status">
                <Globe2 size={15} />
                <span>Global Operational Desk</span>
              </div>
            </div>

            {/* Action Row */}
            <div className="ceo-stage-actions">
              <Link to="/contact" className="ceo-primary-cta">
                <span>Connect with Leadership</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/capabilities" className="ceo-secondary-cta">
                <span>Explore Synthesis Capabilities</span>
                <ChevronRight size={16} />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
