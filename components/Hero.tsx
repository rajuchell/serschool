import React from 'react';
import { Star } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full">
      {/* Main Banner */}
      <div className="relative h-[500px] lg:h-[600px] w-full overflow-hidden group">
        <img 
          src="https://picsum.photos/1920/1080?random=1" 
          alt="Students graduating" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-secondary/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-white font-serif text-3xl md:text-5xl lg:text-6xl font-bold tracking-wide leading-tight max-w-4xl drop-shadow-lg animate-on-scroll is-visible">
            WHAT DO YOU ASPIRE TO BE <br />
            <span className="text-white/90">WHEN YOU GRADUATE?</span>
          </h1>
          <p className="mt-6 text-white text-lg md:text-xl font-medium max-w-2xl opacity-0 animate-on-scroll delay-200 is-visible translate-y-4">
            Join the community of learners where dreams turn into achievements.
          </p>
        </div>
      </div>

      {/* Ticker Bar */}
      <div className="bg-[#2e2e2e] text-white py-3 overflow-hidden whitespace-nowrap border-b-4 border-[#E11D48]">
         <div className="container mx-auto px-4 flex justify-center items-center gap-4 text-xs md:text-sm font-medium tracking-wider flex-wrap sm:flex-nowrap">
            <span className="flex items-center gap-2"><Star className="w-3 h-3 text-white fill-current animate-pulse" /> Admissions Are In Progress</span>
            <span className="hidden sm:inline text-gray-500">|</span>
            <span className="flex items-center gap-2"><Star className="w-3 h-3 text-white fill-current animate-pulse" /> Enroll Now</span>
            <span className="hidden sm:inline text-gray-500">|</span>
            <span className="flex items-center gap-2"><Star className="w-3 h-3 text-white fill-current animate-pulse" /> Expert Faculties</span>
            <span className="hidden sm:inline text-gray-500">|</span>
            <span className="flex items-center gap-2"><Star className="w-3 h-3 text-white fill-current animate-pulse" /> Competitive Exams</span>
            <span className="hidden sm:inline text-gray-500">|</span>
            <span className="flex items-center gap-2"><Star className="w-3 h-3 text-white fill-current animate-pulse" /> Best Board Results</span>
         </div>
      </div>
    </div>
  );
};

export default Hero;