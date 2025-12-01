
import React from 'react';
import { ArrowRight } from 'lucide-react';

const AdmissionCta: React.FC = () => {
  return (
    <div className="py-20 bg-white font-sans" id="apply">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative rounded-[2.5rem] overflow-hidden min-h-[400px] flex items-center justify-center text-center px-4">
          {/* Background Image */}
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1600" 
            alt="Campus" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/70"></div>
          
          {/* Gradient Overlay for style */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>

          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto">
             <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
               Apply Now – Admissions Are Now Open
             </h2>
             <p className="text-gray-200 text-base md:text-lg mb-10 leading-relaxed max-w-3xl mx-auto">
               SRE offers structured teaching, monthly evaluations, mentoring support and a safe, focused campus that helps every learner grow confidently. Choose your stream and begin your success journey today.
             </p>

             <div className="flex justify-center">
                <button 
                    onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                    className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold py-3 px-2 pl-8 pr-2 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-red-900/20 group"
                >
                    <span className="tracking-wide text-sm">Enroll Now</span>
                    <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <ArrowRight className="w-5 h-5 text-[#E11D48]" />
                    </div>
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdmissionCta;
