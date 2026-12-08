import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Preloader.css';

const LANGUAGES = [
  { text: 'HELLO', font: '-apple-system, BlinkMacSystemFont, "San Francisco", "Helvetica Neue", sans-serif' },
  { text: 'BONJOUR', font: '-apple-system, BlinkMacSystemFont, "San Francisco", "Helvetica Neue", sans-serif' },
  { text: 'مرحبا', font: '"Noto Sans Arabic", -apple-system, sans-serif' },
  { text: 'HOLA', font: '-apple-system, BlinkMacSystemFont, "San Francisco", "Helvetica Neue", sans-serif' },
  { text: 'こんにちは', font: '"Noto Sans JP", -apple-system, sans-serif' },
  { text: '你好', font: '"Noto Sans SC", -apple-system, sans-serif' },
  { text: 'नमस्ते', font: '"Noto Sans Devanagari", -apple-system, sans-serif' }
];

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const wordsRef = useRef([]);
  const finalWrapperRef = useRef(null);
  const lineRef = useRef(null);
  const textElementRef = useRef(null);

  useEffect(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });

    // 1. Initial silence: Crisp black screen pause so the user registers the clean canvas
    tl.to({}, { duration: 0.35 });

    // 2. Multilingual Greetings (Snappy, fast-paced cadence)
    LANGUAGES.forEach((lang, index) => {
      const wordNode = wordsRef.current[index];
      const isFirst = index === 0;
      const isLast = index === LANGUAGES.length - 1;

      if (isFirst) {
        // "HELLO" - Clear and visible, but crisp
        tl.fromTo(wordNode,
          { opacity: 0, scale: 1.04, filter: 'blur(6px)' },
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.22, ease: 'power2.out' }
        );
        tl.to(wordNode, {
          opacity: 0,
          scale: 0.96,
          filter: 'blur(4px)',
          duration: 0.12,
          ease: 'power2.in'
        }, "+=0.22"); // Holds comfortably for 220ms
      } else if (!isLast) {
        // Fast, rhythmic multilingual flash
        tl.fromTo(wordNode,
          { opacity: 0, scale: 1.05, filter: 'blur(6px)' },
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.12, ease: 'power2.out' }
        );
        tl.to(wordNode, {
          opacity: 0,
          scale: 0.95,
          filter: 'blur(4px)',
          duration: 0.08,
          ease: 'power2.in'
        }, "+=0.05");
      } else {
        // Last greeting ("नमस्ते") transitioning into energy line
        tl.fromTo(wordNode,
          { opacity: 0, scale: 1.05, filter: 'blur(6px)' },
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.14, ease: 'power2.out' }
        );
        tl.to(wordNode, {
          opacity: 0,
          scale: 0.9,
          filter: 'blur(6px)',
          duration: 0.1,
          ease: 'expo.in'
        }, "+=0.06");
      }
    });

    // 3. Glowing Energy Line
    tl.fromTo(lineRef.current,
      { width: '0px', height: '2px', borderRadius: '50%', autoAlpha: 0 },
      { width: '2px', autoAlpha: 1, duration: 0.04, ease: 'power2.out', immediateRender: false },
      "-=0.06"
    );

    tl.to(lineRef.current, { 
      width: '100%', 
      height: '1px', 
      borderRadius: '0%', 
      duration: 0.18, 
      ease: 'expo.inOut' 
    });

    tl.to(lineRef.current, { 
      autoAlpha: 0, 
      duration: 0.08, 
      ease: 'power2.inOut' 
    }, "+=0.03");

    // 4. Final Brand Reveal: "Unified Amines"
    tl.fromTo(finalWrapperRef.current,
      { opacity: 0, filter: 'blur(16px)', scale: 0.96 },
      { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.28, ease: 'power3.out' },
      "-=0.08" 
    );

    const initialSpacing = isMobile ? '0.28em' : '0.4em';
    const targetSpacing = isMobile ? '0.16em' : '0.25em';

    tl.fromTo(textElementRef.current,
      { letterSpacing: initialSpacing },
      { letterSpacing: targetSpacing, duration: 0.4, ease: 'power2.out' },
      "<"
    );

    tl.to(finalWrapperRef.current, {
      scale: 100,
      opacity: 0,
      duration: 0.6,
      ease: 'expo.inOut',
      delay: 0.1
    });

    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: 'power1.out'
    }, "-=0.28");

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div className="preloader-container" ref={containerRef}>
      <div className="greeting-wrapper">
        {LANGUAGES.map((lang, i) => (
          <div 
            key={i} 
            className="greeting-text" 
            style={{ fontFamily: lang.font }}
            ref={el => wordsRef.current[i] = el}
          >
            {lang.text}
          </div>
        ))}
      </div>

      <div className="energy-line" ref={lineRef}></div>

      <div className="unified-amines-wrapper" ref={finalWrapperRef}>
        <div className="unified-amines-text" ref={textElementRef}>
          <span className="brand-word brand-unified">
            <span className="char-custom">U</span>nified
          </span>
          <span className="brand-word-space"> </span>
          <span className="brand-word brand-amines">
            <span className="char-custom">A</span>mines
          </span>
        </div>
      </div>
    </div>
  );
}
