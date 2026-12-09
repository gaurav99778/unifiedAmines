import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Products = lazy(() => import('./pages/Products'));
const Contact = lazy(() => import('./pages/Contact'));

gsap.registerPlugin(ScrollTrigger);

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      if (window.lenis) {
        window.lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  const [isPreloading, setIsPreloading] = useState(() => !sessionStorage.getItem('hasPreloaded'));

  const handlePreloaderComplete = () => {
    sessionStorage.setItem('hasPreloaded', 'true');
    setIsPreloading(false);
  };

  useEffect(() => {
    if (isPreloading) {
      // Strictly lock scrolling and hide scrollbar
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      
      const preventScroll = (e) => e.preventDefault();
      const preventKeyScroll = (e) => {
        if (['Space', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.code)) {
          e.preventDefault();
        }
      };

      // Force scroll position to top
      window.scrollTo(0, 0);
      
      // Add event listeners to block all scroll inputs
      window.addEventListener('wheel', preventScroll, { passive: false });
      window.addEventListener('touchmove', preventScroll, { passive: false });
      window.addEventListener('keydown', preventKeyScroll, { passive: false });

      return () => {
        // Restore scrolling once preloader completes
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        window.removeEventListener('wheel', preventScroll);
        window.removeEventListener('touchmove', preventScroll);
        window.removeEventListener('keydown', preventKeyScroll);
      };
    }

    // Initialize Lenis ONLY after preloader is finished
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1.15,
      smoothTouch: false,
      touchMultiplier: 1.5,
      infinite: false,
    });

    window.lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateLenis);
      if (window.lenis === lenis) window.lenis = null;
    };
  }, [isPreloading]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      {isPreloading && <Preloader onComplete={handlePreloaderComplete} />}

      <CustomCursor />

      {/* Hide the main app content visually while preloading, but keep it in DOM so it's ready */}
      <div className="app" style={{ visibility: isPreloading ? 'hidden' : 'visible', opacity: isPreloading ? 0 : 1, transition: 'opacity 0.6s ease' }}>
        <Navbar />
        <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--bg-deep-space)' }} />}>
          <Routes>
            <Route path="/" element={<Home isPreloading={isPreloading} />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
