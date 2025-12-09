import React from 'react';
import heroImg from "../assets/set1.jpeg";
import heroImg1 from "../assets/set2.jpeg";
import heroImg2 from "../assets/set3.jpeg";
import logo from "../assets/logo.png";
import { Check, FlaskConical, Eye, ShieldCheck, UserRound, ArrowRight } from 'lucide-react';

const WhyParentsTrust: React.FC = () => {
  const features = [
    { 
      title: "100% Syllabus Completion", 
      desc: "Structured calendar ensures complete curriculum coverage with time for revision",
      icon: <Check className="w-5 h-5 text-[#0EA5E9]" strokeWidth={3} />
    },
    { 
      title: "Comprehensive Testing System", 
      desc: "Monthly tests, mid-terms, and two preparatory exams for thorough preparation",
      icon: <FlaskConical className="w-5 h-5 text-[#0EA5E9]" strokeWidth={2.5} />
    },
    { 
      title: "Real-time Monitoring", 
      desc: "Live attendance tracking and progress updates for parents",
      icon: <Eye className="w-5 h-5 text-[#0EA5E9]" strokeWidth={2.5} />
    },
    { 
      title: "Safe Environment", 
      desc: "CCTV-protected campus with strong discipline policy",
      icon: <ShieldCheck className="w-5 h-5 text-[#0EA5E9]" strokeWidth={2.5} />
    },
    { 
      title: "Personalized Mentorship", 
      desc: "Individual guidance after every test to address specific needs",
      icon: <UserRound className="w-5 h-5 text-[#0EA5E9]" strokeWidth={2.5} />
    },
  ];

  return (
    <div className="py-16 md:py-24 bg-white font-sans">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          
          {/* Left Image Section */}
          <div className="w-full lg:w-1/2 flex gap-4 sm:gap-6 animate-on-scroll">
             {/* Large Tall Image */}
             <div className="w-1/2">
                <img 
                  src={heroImg}
                  alt="Campus Walkway" 
                  className="w-full h-full object-cover rounded-3xl shadow-sm hover:scale-[1.02] transition-transform duration-500"
                  style={{ minHeight: '600px' }}
                />
             </div>
             
             {/* Right Column: Badge + 2 Images */}
             <div className="w-1/2 flex flex-col gap-4 sm:gap-6 pt-4">
                {/* Red Badge */}
                <div className="aspect-square w-full max-w-[160px] bg-[#E11D48] rounded-full flex flex-col items-center justify-center text-white p-4 shadow-lg mx-auto lg:mx-0 lg:ml-4 z-10 hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl md:text-5xl font-bold mb-1">18+</span>
                    <span className="text-xs md:text-sm text-center leading-tight opacity-90">Years Of<br/>Experiences</span>
                </div>

                {/* Top Small Image */}
                <img 
                  src={heroImg1}
                  alt="Students Learning" 
                  className="w-full aspect-square object-cover rounded-3xl shadow-sm hover:scale-105 transition-transform duration-500"
                />

                {/* Bottom Small Image */}
                <img 
                  src={heroImg2} 
                  alt="Library" 
                  className="w-full aspect-square object-cover rounded-3xl shadow-sm hover:scale-105 transition-transform duration-500"
                />
             </div>
          </div>

          {/* Right Content Section */}
          <div className="w-full lg:w-1/2 pt-4 lg:pl-4">
             {/* Small Logo Header */}
             <div className="flex items-center gap-2 mb-6 animate-on-scroll">
                 <div className="text-[#0EA5E9]">
                    {/* Abstract person icon similar to logo */}
                    {/* <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="4" r="3" />
                        <path d="M12 21L12 11" stroke="currentColor" strokeWidth="3" />
                        <path d="M8 8L16 8" stroke="currentColor" strokeWidth="2" />
                    </svg> */}
                    <img 
               src={logo}
               alt="World Map" 
               className="w-[110%] h-auto object-cover"
             />
                 </div>
                 <span className="text-[10px] sm:text-xs font-medium text-[#0EA5E9] uppercase tracking-wider">SRE Independent PU College</span>
             </div>

             <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-sans tracking-tight animate-on-scroll delay-100">
               Why Parents Trust <span className="text-[#0EA5E9]">SRE</span>
             </h2>
             
             <div className="mb-10 animate-on-scroll delay-200">
                <p className="text-gray-600 text-lg leading-snug">
                  Building Futures Through Structured Excellence
                </p>
                <p className="text-gray-600 text-lg leading-snug">
                  And Unwavering Commitment To Student Success.
                </p>
             </div>

             <div className="space-y-8">
                {features.map((feature, idx) => (
                  <div key={idx} className={`flex gap-5 items-start group animate-on-scroll delay-${(idx + 3) * 100}`}>
                    <div className="mt-1 shrink-0">
                       {/* Icon Wrapper */}
                       <div className="w-6 h-6 flex items-center justify-center transform group-hover:scale-125 transition-transform duration-300">
                          {feature.icon}
                       </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1 group-hover:text-[#0EA5E9] transition-colors">{feature.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed max-w-md">{feature.desc}</p>
                    </div>
                  </div>
                ))}
             </div>

             <div className="mt-12 animate-on-scroll delay-500">
               <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                  className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-medium py-3 px-2 pl-8 pr-2 rounded-full transition-all flex items-center gap-4 group shadow-lg shadow-pink-100 hover:shadow-xl transform hover:-translate-y-1"
                >
                 <span>Admission Open</span> 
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

export default WhyParentsTrust;