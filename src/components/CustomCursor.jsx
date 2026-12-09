import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

export default function CustomCursor() {
  const followerRef = useRef(null);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    // Skip cursor loop & listeners completely on touch/coarse-pointer devices
    if (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches) {
      return;
    }

    const follower = followerRef.current;
    if (!follower) return;

    // Anchor to center and enable GPU acceleration explicitly
    gsap.set(follower, { xPercent: -50, yPercent: -50, force3D: true });

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const setX = gsap.quickSetter(follower, "x", "px");
    const setY = gsap.quickSetter(follower, "y", "px");

    let currentState = '';
    const setStateClass = (nextState) => {
      if (nextState === currentState) return;
      if (currentState) follower.classList.remove(currentState);
      if (nextState) follower.classList.add(nextState);
      currentState = nextState;
    };

    const onMouseMove = (e) => {
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        gsap.to(follower, { opacity: 0.9, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onClick = () => {
      gsap.fromTo(
        follower,
        { scale: 0.82 },
        { scale: 1, duration: 0.35, ease: 'power2.out', overwrite: 'auto' }
      );
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!target || !target.closest) return;

      if (target.closest('.nav-link') || target.closest('.navbar-logo')) {
        setStateClass('state-nav');
      } else if (target.closest('button') || target.closest('.btn')) {
        setStateClass('state-button');
      } else if (target.closest('img') || target.classList.contains('story-image') || target.classList.contains('story-image-reveal')) {
        setStateClass('state-image');
      } else {
        setStateClass('');
      }
    };

    const onMouseEnterDoc = () => {
      isVisibleRef.current = true;
      gsap.to(follower, { opacity: 0.9, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
    };

    const onMouseLeaveDoc = () => {
      isVisibleRef.current = false;
      setStateClass('');
      gsap.to(follower, { opacity: 0, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onClick, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });
    document.documentElement.addEventListener('mouseenter', onMouseEnterDoc);
    document.documentElement.addEventListener('mouseleave', onMouseLeaveDoc);

    // Only write transform when pointer position actually changed
    const updateCursor = () => {
      const dx = mouse.x - pos.x;
      const dy = mouse.y - pos.y;
      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) return;

      pos.x += dx * 0.25;
      pos.y += dy * 0.25;

      setX(pos.x);
      setY(pos.y);
    };

    gsap.ticker.add(updateCursor);

    return () => {
      gsap.ticker.remove(updateCursor);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onClick);
      window.removeEventListener('mouseover', onMouseOver);
      document.documentElement.removeEventListener('mouseenter', onMouseEnterDoc);
      document.documentElement.removeEventListener('mouseleave', onMouseLeaveDoc);
    };
  }, []);

  return <div ref={followerRef} className="mouse-follower" />;
}
