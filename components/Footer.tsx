
import React from 'react';
import { Facebook, Instagram, Youtube, Globe, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 relative overflow-hidden font-sans" id="contact">
      
      {/* Background Decorative Elements - Dark Geometric Shapes */}
      <div className="absolute top-1/4 -left-10 text-[#111] pointer-events-none transform rotate-45 select-none">
          <svg width="150" height="150" viewBox="0 0 100 100" fill="currentColor">
              <rect x="0" y="0" width="100" height="100" />
          </svg>
      </div>
      <div className="absolute bottom-1/4 -right-10 text-[#111] pointer-events-none select-none">
           <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
               <path d="M12 2L2 22H22L12 2Z" />
           </svg>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10 animate-on-scroll">
        
        {/* Top Section: Logo & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-800 pb-12 mb-12 gap-8 md:gap-0">
            {/* Logo Section */}
            <div className="flex items-center gap-4">
               {/* Icon */}
               <div className="relative w-12 h-12 flex-shrink-0">
                  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                     {/* Star */}
                     <path d="M20 10 L23 18 L32 18 L25 24 L27 32 L20 27 L13 32 L15 24 L8 18 L17 18 Z" fill="#0EA5E9" />
                     {/* Person Silhouette */}
                     <circle cx="50" cy="25" r="8" fill="#0EA5E9" />
                     <path d="M50 35 Q 65 35 80 15" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
                     <path d="M50 35 Q 35 35 20 15" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
                     <path d="M50 35 L 50 65" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
                     <path d="M50 65 L 75 90" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
                     <path d="M50 65 L 35 85" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
                  </svg>
               </div>
               {/* Vertical Separator */}
               <div className="h-10 w-[2px] bg-[#0EA5E9] rounded-full opacity-50"></div>
               {/* Text */}
               <span className="text-5xl font-serif font-bold text-[#0EA5E9] tracking-tight leading-none">SRE</span>
            </div>

            {/* Social Media Section */}
            <div className="flex flex-col sm:flex-row items-center gap-6">
                <span className="text-sm font-bold text-white tracking-wide">Follow Us On Social Media</span>
                <div className="flex gap-3">
                    {[Facebook, Instagram, Youtube, Globe].map((Icon, i) => (
                        <button key={i} className="w-9 h-9 bg-white rounded-md flex items-center justify-center text-black hover:bg-[#0EA5E9] hover:text-white transition-all duration-300">
                            <Icon className="w-5 h-5" />
                        </button>
                    ))}
                </div>
            </div>
        </div>

        {/* Main Grid Content - Using 12-column grid for precise alignment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
            
            {/* Column 1: Quick Links (Span 2) */}
            <div className="lg:col-span-2">
                <h4 className="text-white font-bold mb-6 text-sm tracking-wide">Quick Links</h4>
                <ul className="space-y-3">
                    {['About Us', 'Curriculum', 'Achievements', 'Campus Life', 'Contact'].map((link) => (
                        <li key={link}>
                            <a href="#!" className="text-xs text-gray-400 hover:text-[#0EA5E9] transition-colors font-medium">{link}</a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Column 2: Get In Touch (Span 3) */}
            <div className="lg:col-span-3">
                <h4 className="text-white font-bold mb-6 text-sm tracking-wide">Get In Touch</h4>
                <ul className="space-y-4">
                    <li className="flex gap-3 items-center text-xs text-gray-400 group">
                        <Phone className="w-4 h-4 text-gray-500 group-hover:text-[#0EA5E9] transition-colors shrink-0" />
                        <span>+91 99724 92401</span>
                    </li>
                    <li className="flex gap-3 items-center text-xs text-gray-400 group">
                        <Phone className="w-4 h-4 text-gray-500 group-hover:text-[#0EA5E9] transition-colors shrink-0" />
                        <span>+91 96635 02271</span>
                    </li>
                    <li className="flex gap-3 items-start text-xs text-gray-400 group">
                        <MapPin className="w-4 h-4 text-[#E11D48] mt-0.5 shrink-0" />
                        <span className="leading-relaxed">Basaveshwar Nagar, Near Vijayapur Cross, Behind Sofi Multispeciality Hospital, Jewargi - 585310</span>
                    </li>
                    <li className="flex gap-3 items-center text-xs text-gray-400 group">
                        <Mail className="w-4 h-4 text-gray-500 group-hover:text-[#0EA5E9] transition-colors shrink-0" />
                        <span>srecollege@gmail.com</span>
                    </li>
                </ul>
            </div>

            {/* Column 3: Map (Span 3) */}
            <div className="lg:col-span-3">
                 <div className="w-full h-36 bg-gray-800 rounded-xl overflow-hidden relative border border-gray-700 shadow-md hover:border-gray-500 transition-colors">
                     {/* Static Image Map to prevent 'Refused to connect' errors */}
                     <img 
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Google_Maps_Logo_2020.svg/2275px-Google_Maps_Logo_2020.svg.png" 
                        alt="Map Placeholder" 
                        className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale hover:grayscale-0 transition-all duration-500"
                     />
                     <div className="absolute top-2 left-2 bg-white/95 p-2 rounded shadow backdrop-blur-sm max-w-[180px]">
                        <p className="font-bold text-[8px] text-black mb-1">SRE INDEPENDENT PU COLLEGE</p>
                        <span className="text-[8px] text-blue-600 flex items-center gap-1 cursor-pointer">
                            View on map
                        </span>
                     </div>
                 </div>
            </div>

            {/* Column 4: Subscribe (Span 4) */}
            <div className="lg:col-span-4">
                <h4 className="text-white font-bold mb-4 text-sm tracking-wide">Subscribe & Stay Updated</h4>
                <p className="text-[11px] text-gray-400 mb-5 leading-relaxed">
                    Join our mailing list to receive the latest updates on courses, admission dates, campus news, and student opportunities straight to your inbox.
                </p>
                
                <div className="relative max-w-sm">
                    <input 
                        type="email" 
                        placeholder="Your Email" 
                        className="w-full bg-white text-gray-900 text-xs py-3.5 px-4 rounded-lg outline-none focus:ring-2 focus:ring-[#0EA5E9] placeholder:text-gray-500 shadow-sm"
                    />
                    <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#8B5CF6] hover:text-[#7C3AED] bg-purple-50 p-1.5 rounded-md transition-colors">
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

        </div>

        {/* Bottom Section: Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-[10px] text-gray-500 tracking-wide">
                Copyright © 2025 . SRE College . All Rights Reserved | Website Designed By
            </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
