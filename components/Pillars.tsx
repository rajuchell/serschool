
import React from 'react';
import { Settings, User, Lightbulb, Sprout } from 'lucide-react';
import heroImgset from "../assets/structure.jpeg";
import heroImgset1 from "../assets/mentor.jpeg";
import heroImgset2 from "../assets/innov.jpeg";
import heroImgset3 from "../assets/holistic.jpeg";
import logo from "../assets/logo.png";
const Pillars: React.FC = () => {
  const pillars = [
    {
      title: "Structured Excellence",
      desc: "Systematic approach to learning with well-defined processes and measurable outcomes",
      icon: <Settings className="w-6 h-6 text-[#0EA5E9]" strokeWidth={2} />,
      bgColor: "bg-[#E0F2FE]", // Sky 100
      image: heroImgset
    },
    {
      title: "Mentorship & Discipline",
      desc: "Dedicated mentors fostering character development alongside academic growth",
      icon: <User className="w-6 h-6 text-[#E11D48]" strokeWidth={2} />,
      bgColor: "bg-[#FFE4E6]", // Rose 100
      image: heroImgset1
    },
    {
      title: "Innovation in Learning",
      desc: "Modern teaching methodologies combined with traditional values for effective learning",
      icon: <Lightbulb className="w-6 h-6 text-[#0EA5E9]" strokeWidth={2} />,
      bgColor: "bg-[#E0F2FE]",
      image: heroImgset2
    },
    {
      title: "Holistic Growth",
      desc: "Comprehensive development focusing on academics, character, and life skills",
      icon: <Sprout className="w-6 h-6 text-[#E11D48]" strokeWidth={2} />,
      bgColor: "bg-[#FFE4E6]",
      image: heroImgset3
    }
  ];

  return (
    <div className="py-20 bg-white relative overflow-hidden font-sans">
        {/* Background Watermarks */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.03] select-none">
             <div className="absolute top-0 left-[10%] text-[150px] md:text-[200px] font-serif font-bold text-gray-900 leading-none animate-on-scroll">SRE</div>
             <div className="absolute top-[10%] right-[10%] text-[150px] md:text-[200px] font-serif font-bold text-gray-900 leading-none animate-on-scroll delay-200">SRE</div>
             <div className="absolute bottom-0 left-[20%] text-[150px] md:text-[200px] font-serif font-bold text-gray-900 leading-none animate-on-scroll delay-300">SRE</div>
             <div className="absolute bottom-[20%] right-[5%] text-[150px] md:text-[200px] font-serif font-bold text-gray-900 leading-none animate-on-scroll delay-400">SRE</div>
        </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <div className="flex justify-center items-center gap-2 mb-4">
               {/* Small Logo Icon */}
               <div className="text-[#0EA5E9]">
                   <img 
                               src={logo}
                               alt="World Map" 
                               className="w-[110%] h-auto object-cover"
                             />
                  {/* <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L14.5 9H21.5L16 13.5L18 20.5L12 16L6 20.5L8 13.5L2.5 9H9.5L12 2Z" fill="currentColor" opacity="0.5"/>
                      <path d="M16 18L18 12L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="12" cy="6" r="2" fill="currentColor" />
                      <path d="M12 9L10 14L7 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg> */}
               </div>
               <span className="text-[10px] sm:text-xs font-medium text-[#0EA5E9] tracking-widest uppercase">
                 Clear planning. Better learning.
               </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Our Four Pillars of <span className="text-[#0EA5E9]">Excellence</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-3xl mx-auto">
            Systematic teaching with planned lessons, concept clarity and predictable outcomes.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => (
            <div key={idx} className={`bg-white rounded-2xl border border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group h-full animate-scale delay-${(idx+1)*100}`}>
              {/* Image */}
              <div className="h-56 overflow-hidden">
                <img 
                    src={pillar.image} 
                    alt={pillar.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
              </div>

              {/* Content */}
              <div className="p-6 flex-grow flex flex-col">
                <div className={`w-12 h-12 rounded-2xl ${pillar.bgColor} flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform`}>
                   {pillar.icon}
                </div>

                <h3 className="font-serif font-bold text-xl text-gray-900 mb-3">
                    {pillar.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                    {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pillars;
