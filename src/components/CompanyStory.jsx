import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CompanyStory.css';

gsap.registerPlugin(ScrollTrigger);

export default function CompanyStory() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  // The story text defined as a constant to easily map over it in React
  const storyText = "We began with a single molecular vision. Today, we are engineering the building blocks of tomorrow, pushing the boundaries of what is possible in chemical synthesis and sustainable innovation. From our advanced synthesis hub in Nardana to worldwide distribution corridors, we deliver the uncompromising purity and precision that power global industries.";
  const words = storyText.split(' ');

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const wordElements = gsap.utils.toArray('.split-word');
      
      // Set initial states via GSAP (GPU-composited transform + opacity + color only, no blur)
      gsap.set(wordElements, {
        color: '#4d4d4d',
        opacity: 0.45,
        y: 6,
      });

      // Cinematic overlapping scrub animation
      gsap.to(wordElements, {
        color: '#FFFFFF',
        opacity: 1,
        y: 0,
        stagger: 0.1, // Overlapping transition for fluidity
        ease: 'power2.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 85%',
          end: 'bottom 45%',
          scrub: true,
          invalidateOnRefresh: true, // Recalculate on resize/refresh
        }
      });
    }, sectionRef); // Scope to sectionRef
    
    return () => ctx.revert(); // Clean up everything gracefully
  }, []);

  return (
    <section className="section company-story" id="heritage" ref={sectionRef}>
      <div className="container story-container">
        
        <h2 className="section-title text-gradient story-heading">Our Story</h2>
        
        <div className="story-text" ref={textRef}>
          {words.map((word, index) => (
            <span 
              key={index} 
              className="split-word" 
              style={{ display: 'inline-block', marginRight: '0.3em' }}
            >
              {word}
            </span>
          ))}
        </div>
        
      </div>
    </section>
  );
}
