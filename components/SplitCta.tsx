
import React from 'react';
import { FileText, ArrowRight } from 'lucide-react';

const SplitCta: React.FC = () => {
  // SVG pattern for the background contour lines (Topographic style)
  const patternSvg = encodeURIComponent(`
    <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 100 Q 50 50 100 100 T 200 100 M0 60 Q 50 10 100 60 T 200 60 M0 140 Q 50 90 100 140 T 200 140" fill="none" stroke="white" stroke-opacity="0.05" stroke-width="2"/>
       <path d="M-50 100 Q 0 50 50 100 T 150 100 M-50 60 Q 0 10 50 60 T 150 60 M-50 140 Q 0 90 50 140 T 150 140" fill="none" stroke="white" stroke-opacity="0.05" stroke-width="2" transform="translate(0, 20)"/>
    </svg>
  `);
  const bgPattern = `url("data:image/svg+xml,${patternSvg}")`;

  return (
    <div className="py-20 bg-white font-sans">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Academic Excellence (Dark Gray) */}
          <div className="relative bg-[#333333] rounded-[2.5rem] overflow-hidden flex flex-col sm:flex-row h-auto sm:h-[420px] shadow-xl group animate-on-scroll">
             {/* Background Pattern */}
             <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: bgPattern, backgroundSize: 'cover' }}></div>
             
             {/* Content Side */}
             <div className="w-full sm:w-[55%] p-8 md:p-12 flex flex-col justify-center relative z-10">
                <div className="flex items-center gap-3 text-white/70 mb-5">
                   <FileText className="w-4 h-4" />
                   <span className="text-[11px] uppercase tracking-[0.15em] font-medium">ACADEMIC EXCELLENCE</span>
                </div>
                
                <h3 className="font-serif font-bold text-3xl md:text-[2.5rem] text-white mb-8 leading-[1.1]">
                  Strong Teaching & Clear Concept Mastery
                </h3>
                
                <div className="mt-auto sm:mt-0">
                  <button 
                     onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                     className="bg-[#E11D48] hover:bg-[#BE123C] text-white text-[11px] font-bold py-2.5 pl-6 pr-2.5 rounded-full flex items-center gap-4 transition-all shadow-lg group-hover:scale-105 w-fit uppercase tracking-widest"
                  >
                     <span>JOIN WITH US</span>
                     <div className="bg-white w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                        <ArrowRight className="w-4 h-4 text-[#E11D48]" />
                     </div>
                  </button>
                </div>
             </div>
             
             {/* Image Side */}
             <div className="w-full sm:w-[45%] relative h-72 sm:h-full mt-4 sm:mt-0">
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#333333] via-[#333333]/30 to-transparent z-10"></div>
                {/* Image: Professional woman with glasses */}
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" 
                  alt="Academic Excellence" 
                  className="w-full h-full object-cover object-top sm:object-center transform group-hover:scale-105 transition-transform duration-700" 
                />
             </div>
          </div>

          {/* Card 2: Competitive Exam Support (Dark Blue) */}
          <div className="relative bg-[#0F2645] rounded-[2.5rem] overflow-hidden flex flex-col sm:flex-row h-auto sm:h-[420px] shadow-xl group animate-on-scroll delay-200">
             {/* Background Pattern */}
             <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: bgPattern, backgroundSize: 'cover' }}></div>
             
             {/* Content Side */}
             <div className="w-full sm:w-[55%] p-8 md:p-12 flex flex-col justify-center relative z-10">
                <div className="flex items-center gap-3 text-white/70 mb-5">
                   <FileText className="w-4 h-4" />
                   <span className="text-[11px] uppercase tracking-[0.15em] font-medium">COMPETITIVE EXAM SUPPORT</span>
                </div>
                
                <h3 className="font-serif font-bold text-3xl md:text-[2.5rem] text-white mb-8 leading-[1.1]">
                  Guidance For NEET, JEE, CET & CA Foundation
                </h3>
                
                <div className="mt-auto sm:mt-0">
                  <button 
                     onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                     className="bg-[#E11D48] hover:bg-[#BE123C] text-white text-[11px] font-bold py-2.5 pl-6 pr-2.5 rounded-full flex items-center gap-4 transition-all shadow-lg group-hover:scale-105 w-fit uppercase tracking-widest"
                  >
                     <span>JOIN WITH US</span>
                     <div className="bg-white w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                        <ArrowRight className="w-4 h-4 text-[#E11D48]" />
                     </div>
                  </button>
                </div>
             </div>
             
             {/* Image Side */}
             <div className="w-full sm:w-[45%] relative h-72 sm:h-full mt-4 sm:mt-0">
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#0F2645] via-[#0F2645]/30 to-transparent z-10"></div>
                {/* Image: Student with laptop */}
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600" 
                  alt="Competitive Exam Support" 
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700" 
                />
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SplitCta;
