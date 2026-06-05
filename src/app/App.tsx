import { useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { BeforeAfter } from './components/BeforeAfter';
import { Statistics } from './components/Statistics';
import { Services } from './components/Services';
import { Specialists } from './components/Specialists';
import { Testimonials } from './components/Testimonials';
import { Timeline } from './components/Timeline';
import { FAQ } from './components/FAQ';
import { Booking } from './components/Booking';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Add custom cursor effect for premium feel
    const handleMouseMove = (e: MouseEvent) => {
      const cursor = document.querySelector('.custom-cursor') as HTMLElement;
      if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="bg-[#040d1a] overflow-x-hidden">
      <Navigation />
      <Hero />
      <BeforeAfter />
      <Statistics />
      <Services />
      <Specialists />
      <Testimonials />
      <Timeline />
      <FAQ />
      <Gallery />
      <Booking />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
