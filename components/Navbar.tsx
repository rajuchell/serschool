
import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onNavigate?: (page: string) => void;
  currentPage?: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage = 'home' }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home', href: '#' },
    { name: 'About Us', id: 'about', href: '#about' },
    { name: 'Curriculum', id: 'curriculum', href: '#curriculum' }, 
    { name: 'Achievements', id: 'achievements', href: '#achievements' }, 
    { name: 'Campus Life', id: 'campus', href: '#campus' },
    { name: 'Contact', id: 'contact', href: '#contact' }, 
  ];

  const handleNavClick = (link: { name: string, id: string, href: string }, e: React.MouseEvent) => {
    
    if (onNavigate) {
       // Pages that are distinct views
       if (link.id === 'about' || link.id === 'curriculum' || link.id === 'achievements' || link.id === 'campus' || link.id === 'contact') {
         e.preventDefault();
         onNavigate(link.id);
         setIsOpen(false);
         window.scrollTo(0,0);
         return;
       }
       
       // If clicking Home, switch page
       if (link.name === 'Home') {
         e.preventDefault();
         onNavigate('home');
         setIsOpen(false);
         window.scrollTo(0,0);
         return;
       }

       // If clicking an anchor link for the Home page (fallback)
       if (link.id === 'home' && link.href.startsWith('#') && link.href !== '#') {
          if (currentPage !== 'home') {
            e.preventDefault();
            onNavigate('home');
            // Allow small delay for render before scrolling to ID
            setTimeout(() => {
               const element = document.querySelector(link.href);
               if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          } else {
             // Already on home, just smooth scroll
             const element = document.querySelector(link.href);
             if (element) {
               e.preventDefault();
               element.scrollIntoView({ behavior: 'smooth' });
             }
          }
          setIsOpen(false);
          return;
       }
    }

    setIsOpen(false);
  };

  const navigateToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }));
    setIsOpen(false);
  };

  return (
    <div className="w-full font-sans sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-primary text-white text-[10px] sm:text-xs py-2.5 px-4 text-center font-medium tracking-wide">
        Admissions 2025-26 Now Open — I & II PUC (Science | Commerce | Arts) Secure your child's seat in a disciplined, result-driven PU college.
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 lg:px-8 py-3 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => {
             if (onNavigate) onNavigate('home');
             window.scrollTo(0,0);
          }}
        >
           {/* SVG Logo Icon matching Footer */}
           <div className="relative w-10 h-10 flex-shrink-0">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                 <path d="M20 10 L23 18 L32 18 L25 24 L27 32 L20 27 L13 32 L15 24 L8 18 L17 18 Z" fill="#0EA5E9" />
                 <circle cx="50" cy="25" r="8" fill="#0EA5E9" />
                 <path d="M50 35 Q 65 35 80 15" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
                 <path d="M50 35 Q 35 35 20 15" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
                 <path d="M50 35 L 50 65" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
                 <path d="M50 65 L 75 90" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
                 <path d="M50 65 L 35 85" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
              </svg>
           </div>
           
           <div className="flex flex-col leading-none justify-center">
             <span className="text-3xl font-serif font-bold text-[#0EA5E9] tracking-tight">SRE</span>
             <span className="text-[9px] tracking-[0.2em] text-gray-400 uppercase font-medium mt-0.5">Independent PU College</span>
           </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(link, e)}
              className={`text-sm font-medium transition-colors ${
                 (currentPage === link.id) || (currentPage === 'home' && link.name === 'Home')
                 ? 'text-[#0EA5E9]' 
                 : 'text-gray-700 hover:text-[#0EA5E9]'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <button 
            onClick={navigateToContact}
            className="bg-primary hover:bg-primary-dark text-white text-xs font-bold py-2.5 px-6 rounded-full transition-all flex items-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Enroll Now <div className="bg-white/20 rounded-full p-0.5"><ArrowRight className="w-3 h-3" /></div>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t py-4 px-4 flex flex-col gap-4 shadow-lg absolute w-full h-screen z-50">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(link, e)}
              className="text-gray-700 font-medium py-3 border-b border-gray-100 text-lg"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={navigateToContact}
            className="bg-primary text-white text-center py-4 rounded-md font-semibold mt-4 text-lg w-full"
          >
            Enroll Now
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
