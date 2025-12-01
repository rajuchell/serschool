import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyParentsTrust from './components/WhyParentsTrust';
import Pillars from './components/Pillars';
import Programs from './components/Programs';
import Achievements from './components/Achievements';
import Posters from './components/Posters';
import Process from './components/Process';
import SplitCta from './components/SplitCta';
import Strengths from './components/Strengths';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import About from './components/About';
import Curriculum from './components/Curriculum';
import AchievementsPage from './components/AchievementsPage';
import CampusLife from './components/CampusLife';
import AdmissionCta from './components/AdmissionCta';
import Contact from './components/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Global Event Listener for Page Navigation
  useEffect(() => {
    const handleNavigation = (e: any) => {
      if (e.detail) {
        setCurrentPage(e.detail);
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('navigateTo', handleNavigation);
    return () => window.removeEventListener('navigateTo', handleNavigation);
  }, []);

  // Intersection Observer for Scroll Animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // Only animate once
        }
      });
    }, observerOptions);

    // Slight delay to ensure DOM is ready after route change
    setTimeout(() => {
      const elements = document.querySelectorAll('.animate-on-scroll, .animate-scale');
      elements.forEach((el) => observer.observe(el));
    }, 100);

    return () => observer.disconnect();
  }, [currentPage]); // Re-run when page changes

  return (
    <div className="font-sans antialiased text-gray-900 bg-white">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      
      {currentPage === 'home' && (
        <main>
          <Hero />
          <WhyParentsTrust />
          <Pillars />
          <Programs />
          <Achievements />
          <Posters />
          <Process />
          <SplitCta />
          <Strengths />
          <AdmissionCta />
          <Testimonials />
        </main>
      )}

      {currentPage === 'about' && (
        <About />
      )}

      {currentPage === 'curriculum' && (
        <Curriculum />
      )}

      {currentPage === 'achievements' && (
        <AchievementsPage />
      )}

      {currentPage === 'campus' && (
        <CampusLife />
      )}

      {currentPage === 'contact' && (
        <Contact />
      )}

      <Footer />
    </div>
  );
}

export default App;