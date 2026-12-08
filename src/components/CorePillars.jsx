import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Factory, 
  FlaskConical, 
  Leaf, 
  Globe, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Cpu,
  Sparkles
} from 'lucide-react';
import './CorePillars.css';

gsap.registerPlugin(ScrollTrigger);

const PILLARS_DATA = [
  {
    id: 'nardana',
    accent: 'accent-orange',
    iconColor: 'orange',
    icon: Factory,
    status: 'MANUFACTURING CORE',
    number: '50,000+',
    unit: 'MT / YR',
    label: 'Annual Synthesis Capacity',
    title: 'Nardana Mega-Synthesis Hub',
    details: 'Our flagship manufacturing center in Nardana, Maharashtra operates high-capacity catalytic reactors, continuous distillation loops, and automated DCS 4.0 process telemetry for flawless molecular reproducibility.',
    tags: ['Automated DCS 4.0', 'Continuous Synthesis', 'Nardana Facility']
  },
  {
    id: 'rnd',
    accent: 'accent-cyan',
    iconColor: 'cyan',
    icon: FlaskConical,
    status: 'MOLECULAR R&D',
    number: '99.98%',
    unit: 'PURITY INDEX',
    label: 'High-Resolution Quality',
    title: 'Precision Analytical Derivation',
    details: 'Dedicated high-precision testing labs equipped with GC-MS, HPLC, and FTIR spectrometers to synthesize custom amine derivatives tailored exactly to enterprise client performance specifications.',
    tags: ['HPLC / GC-MS Labs', 'Tailored Derivatives', 'Zero-Defect QA']
  },
  {
    id: 'esg',
    accent: 'accent-gold',
    iconColor: 'gold',
    icon: Leaf,
    status: 'ESG STEWARDSHIP',
    number: 'Zero',
    unit: 'LIQUID DISCHARGE',
    label: 'Closed-Loop Eco-Cycle',
    title: 'Clean-Tech Green Chemistry',
    details: 'Pioneering circular eco-manufacturing with 100% Zero Liquid Discharge (ZLD) effluent treatment, solvent vapor condensation recovery, and energy-optimized reaction cycles certified to ISO 14001.',
    tags: ['ZLD Accredited', 'Solvent Recovery', 'ISO 14001:2015']
  },
  {
    id: 'logistics',
    accent: 'accent-blue',
    iconColor: 'blue',
    icon: Globe,
    status: 'GLOBAL VELOCITY',
    number: '40+',
    unit: 'NATIONS SERVED',
    label: 'Multimodal Corridors',
    title: 'Dedicated Global ISO Fleets',
    details: 'Direct intercontinental transit connecting our manufacturing hub with major ports worldwide via temperature-monitored ISO tank container fleets and guaranteed multimodal berth clearances.',
    tags: ['Dedicated ISO Tanks', 'REACH Registered', '40+ Export Markets']
  }
];

export default function CorePillars() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      const badge = section.querySelector('.pillars-badge');
      const title = section.querySelector('.pillars-title');
      const desc = section.querySelector('.pillars-desc');
      const cards = section.querySelectorAll('.pillar-card');
      const certs = section.querySelector('.pillars-cert-strip');
      const cta = section.querySelector('.pillars-cta-banner');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      });

      tl.fromTo(badge, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
      .fromTo(title, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 
        '-=0.3'
      )
      .fromTo(desc, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 
        '-=0.4'
      )
      .fromTo(cards, 
        { opacity: 0, y: 40, scale: 0.98 }, 
        { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out' }, 
        '-=0.3'
      )
      .fromTo(certs, 
        { opacity: 0, y: 25 }, 
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 
        '-=0.4'
      )
      .fromTo(cta, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 
        '-=0.4'
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section core-pillars-section" ref={sectionRef}>
      {/* Ambient background glows */}
      <div className="pillars-ambient-glow pillars-glow-top" />
      <div className="pillars-ambient-glow pillars-glow-bottom" />
      <div className="pillars-grid-bg" />

      <div className="container pillars-container">
        
        {/* Header Block */}
        <div className="pillars-header">
          <div className="pillars-badge">
            <span className="pillars-badge-radar">
              <span className="pillars-radar-core"></span>
              <span className="pillars-radar-wave"></span>
            </span>
            <span className="pillars-badge-text">CORE CAPABILITIES // TECHNICAL EXCELLENCE</span>
          </div>

          <h2 className="pillars-title">
            Architecting <span className="text-gradient">Tomorrow's</span> Chemistry
          </h2>

          <p className="pillars-desc">
            Integrated chemical synthesis, world-class Nardana infrastructure, and zero-defect QA — engineered to empower the world's most critical manufacturing industries.
          </p>
        </div>

        {/* 4 Bento Pillar Cards */}
        <div className="pillars-bento-grid">
          {PILLARS_DATA.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.id} className={`pillar-card ${pillar.accent}`}>
                <div className="pillar-card-top">
                  <div className={`pillar-icon-box ${pillar.iconColor}`}>
                    <Icon size={26} />
                  </div>
                  <span className="pillar-status-chip">{pillar.status}</span>
                </div>

                <div className="pillar-stat-group">
                  <div className="pillar-number">
                    <span>{pillar.number}</span>
                    <span className="pillar-unit">{pillar.unit}</span>
                  </div>
                  <div className="pillar-label">{pillar.label}</div>
                </div>

                <h3 className="pillar-name">{pillar.title}</h3>
                <p className="pillar-details">{pillar.details}</p>

                <div className="pillar-tags">
                  {pillar.tags.map((tag, idx) => (
                    <span key={idx} className="pillar-tag">
                      <Sparkles size={11} color="var(--color-brand-orange)" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Certification & Telemetry Strip */}
        <div className="pillars-cert-strip">
          <div className="cert-chip">
            <CheckCircle2 className="cert-check-icon" />
            <span>ISO 9001:2015 Quality Certified</span>
          </div>
          <div className="cert-chip">
            <CheckCircle2 className="cert-check-icon" />
            <span>Global REACH & GHS Registered</span>
          </div>
          <div className="cert-chip">
            <CheckCircle2 className="cert-check-icon" />
            <span>ISO 14001:2015 Eco-Compliant</span>
          </div>
          <div className="cert-chip">
            <CheckCircle2 className="cert-check-icon" />
            <span>99.9% Zero-Variance SLA</span>
          </div>
        </div>

        {/* Bottom Interactive CTA Banner */}
        <div className="pillars-cta-banner">
          <div className="pillars-cta-content">
            <h3 className="pillars-cta-title">
              Ready to Accelerate Your Chemical Supply Chain?
            </h3>
            <p className="pillars-cta-desc">
              Connect with our chemical synthesis engineers and technical specialists for formulation consultations and bulk logistics.
            </p>
          </div>

          <div className="pillars-cta-action">
            <Link to="/contact" className="pillars-cta-btn">
              Partner With Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
