
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Achievements: React.FC = () => {
  const stats = [
    { 
      title: "586/600 Toppers", 
      subtitle: "State-Level Rank Performers", 
      desc: "Students achieving exceptional scores through rigorous tests and mentor support." 
    },
    { 
      title: "51 Distinctions", 
      subtitle: "High Academic Standards", 
      desc: "Learners scoring 85% and above through systematic concept mastery." 
    },
    { 
      title: "205 First Class", 
      subtitle: "Strong Consistent Performers", 
      desc: "Students maintaining above 60% with monthly tracking and guided improvement." 
    },
    { 
      title: "55 Second Class", 
      subtitle: "Growth Through Mentorship", 
      desc: "Improved outcomes driven by feedback, revision cycles and structured guidance." 
    },
  ];

  const students = [
    { 
      name: "Meenakshi Arjun Rathod", 
      marks: "Marks: 586 / 600", 
      desc: "PU Board Achiever", 
      img: "https://picsum.photos/400/500?random=12" 
    },
    { 
      name: "Sameena", 
      marks: "Marks: 586 / 600", 
      desc: "PU Board Achiever", 
      img: "https://picsum.photos/400/500?random=13" 
    },
    { 
      name: "Divya", 
      marks: "Percentage: 96.75% (PCMB)", 
      desc: "Science Stream Top Performer", 
      img: "https://picsum.photos/400/500?random=14" 
    },
    { 
      name: "Omkar", 
      marks: "Percentage: 96% (PCMB)", 
      desc: "Science Stream Top Performer", 
      img: "https://picsum.photos/400/500?random=15" 
    },
  ];

  // SRE Logo Icon Component
  const LogoIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L14.5 9H21.5L16 13.5L18 20.5L12 16L6 20.5L8 13.5L2.5 9H9.5L12 2Z" fill="#0EA5E9" opacity="0.5"/>
      <path d="M16 18L18 12L12 16" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="6" r="2" fill="#0EA5E9" />
      <path d="M12 9L10 14L7 12" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );

  return (
    <div className="relative font-sans" id="achievements">
      {/* Background Split */}
      <div className="absolute top-0 left-0 w-full h-[70%] bg-[#0EA5E9] z-0"></div>
      <div className="absolute bottom-0 left-0 w-full h-[30%] bg-white z-0"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10 py-20">
        
        {/* Header */}
        <div className="text-center mb-12 text-white animate-on-scroll">
           <span className="text-[10px] uppercase tracking-widest opacity-80 block mb-2 font-medium">Achievements & Results</span>
           <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Consistent PU Board Excellence</h2>
           <p className="opacity-90 text-sm md:text-base font-light">SRE students shine through disciplined learning and structured preparation.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
           {stats.map((stat, idx) => (
             <div key={idx} className={`bg-white rounded-2xl p-6 shadow-sm animate-scale delay-${(idx+1)*100}`}>
               <h3 className="font-serif font-bold text-2xl text-gray-900 mb-2">{stat.title}</h3>
               <h4 className="text-sm font-bold text-[#0EA5E9] mb-3">{stat.subtitle}</h4>
               <p className="text-xs text-gray-500 leading-relaxed">{stat.desc}</p>
             </div>
           ))}
        </div>

        {/* Students Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            
        </div>

        {/* Bottom Button */}
        <div className="flex justify-center pb-8 animate-scale delay-500">
            <button 
                onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'achievements' }))}
                className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-medium py-3 px-2 pl-8 pr-2 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-100 group transform hover:-translate-y-1"
            >
                <span className="text-sm">Achievements</span>
                <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <ArrowRight className="w-5 h-5 text-[#E11D48]" />
                </div>
            </button>
        </div>
      </div>
    </div>
  );
};

export default Achievements;
