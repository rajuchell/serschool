import React from 'react';
import { ArrowRight, FlaskConical, BarChart3, BookOpen, Stethoscope, Wrench, Landmark, Briefcase, Scale, Gavel } from 'lucide-react';

const Programs: React.FC = () => {
  const programs = [
    {
      title: "Science",
      code: "PCMB / PCMC",
      subjects: "Physics, Chemistry, Mathematics, Biology/Computer Science",
      exams: "NEET, JEE Main, JEE Advanced, KCET",
      paths: "Medicine, Engineering, Research, Technology",
      mainIcon: <FlaskConical className="w-6 h-6 text-white" />,
      footerIcons: [
        <Stethoscope key="1" className="w-4 h-4 text-[#D97706]" />, 
        <Wrench key="2" className="w-4 h-4 text-[#D97706]" />
      ],
      image: "https://picsum.photos/500/350?random=9"
    },
    {
      title: "Commerce",
      code: "HEBA / CEBA",
      subjects: "Accountancy, Economics, Business Studies, Statistics",
      exams: "CA, CS, CMA, CLAT, Banking",
      paths: "Finance, Banking, Business, Law, Management",
      mainIcon: <BarChart3 className="w-6 h-6 text-white" />,
      footerIcons: [
        <Landmark key="1" className="w-4 h-4 text-[#D97706]" />, 
        <Briefcase key="2" className="w-4 h-4 text-[#D97706]" />
      ],
      image: "https://picsum.photos/500/350?random=10"
    },
    {
      title: "Arts",
      code: "HEPS / HESP",
      subjects: "History, Economics, Political Science, Psychology",
      exams: "UPSC, KPSC, CLAT, Journalism",
      paths: "Civil Services, Law, Journalism, Social Work",
      mainIcon: <BookOpen className="w-6 h-6 text-white" />,
      footerIcons: [
        <Landmark key="1" className="w-4 h-4 text-[#D97706]" />, 
        <Scale key="2" className="w-4 h-4 text-[#D97706]" />
      ],
      image: "https://picsum.photos/500/350?random=11"
    }
  ];

  return (
    <div className="py-20 bg-[#F9FAFB] font-sans" id="curriculum">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <div className="flex justify-center items-center gap-2 mb-4">
               {/* Small Logo Icon */}
               <div className="text-[#0EA5E9]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L14.5 9H21.5L16 13.5L18 20.5L12 16L6 20.5L8 13.5L2.5 9H9.5L12 2Z" fill="currentColor" opacity="0.5"/>
                      <path d="M16 18L18 12L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="12" cy="6" r="2" fill="currentColor" />
                      <path d="M12 9L10 14L7 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
               </div>
               <span className="text-[10px] sm:text-xs font-medium text-[#0EA5E9] tracking-widest uppercase">
                 Clear planning. Better learning.
               </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Career-Focused Programs for <span className="text-[#0EA5E9]">Ambitious Learners</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Stream Combinations That Shape Confident, Career-Ready Students
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {programs.map((prog, idx) => (
            <div key={idx} className={`bg-white rounded-[2rem] border border-dashed border-[#8B5CF6]/30 p-4 relative overflow-hidden group hover:shadow-2xl hover:border-solid hover:border-[#8B5CF6] transition-all duration-300 animate-on-scroll delay-${(idx+1)*100}`}>
              
              {/* Background Watermark Figure */}
              <div className="absolute bottom-0 right-0 opacity-[0.03] pointer-events-none transform translate-x-1/4 translate-y-1/4 group-hover:scale-125 transition-transform duration-700">
                  <svg width="300" height="300" viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="12" cy="4" r="3" />
                      <path d="M12 21L12 11" stroke="currentColor" strokeWidth="3" />
                      <path d="M8 8L16 8" stroke="currentColor" strokeWidth="2" />
                  </svg>
              </div>

              {/* Image */}
              <div className="h-56 w-full rounded-2xl overflow-hidden mb-6">
                <img src={prog.image} alt={prog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>

              {/* Content */}
              <div className="px-2 pb-2 relative z-10">
                <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-[#0EA5E9] rounded-xl flex items-center justify-center shrink-0 shadow-md group-hover:rotate-6 transition-transform">
                        {prog.mainIcon}
                    </div>
                    <div>
                        <h3 className="font-serif font-bold text-2xl text-gray-900 leading-none mb-1 group-hover:text-[#0EA5E9] transition-colors">{prog.title}</h3>
                        <p className="text-sm font-medium text-gray-500">{prog.code}</p>
                        {/* Decorative Star Watermark near title */}
                        <div className="absolute top-0 right-10 opacity-10 group-hover:opacity-30 group-hover:rotate-45 transition-all duration-500">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="#0EA5E9"><path d="M12 2L15 9L22 9L16 14L18 21L12 17L6 21L8 14L2 9L9 9Z" /></svg>
                        </div>
                    </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div>
                    <span className="block text-sm font-bold text-gray-800 mb-1">Subjects:</span>
                    <span className="text-sm text-gray-600 leading-relaxed">{prog.subjects}</span>
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-gray-800 mb-1">Competitive Exams:</span>
                    <span className="text-sm text-gray-600 leading-relaxed">{prog.exams}</span>
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-gray-800 mb-1">Career Paths:</span>
                    <span className="text-sm text-gray-600 leading-relaxed">{prog.paths}</span>
                  </div>
                </div>

                {/* Footer Icons */}
                <div className="flex gap-3">
                    {prog.footerIcons.map((icon, i) => (
                        <div key={i} className="w-10 h-10 bg-[#FFF7ED] rounded-lg flex items-center justify-center border border-[#FED7AA] group-hover:scale-110 transition-transform delay-[50ms]">
                            {icon}
                        </div>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center animate-scale delay-300">
            <button 
                onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-medium py-3 px-2 pl-10 pr-2 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-100 group transform hover:-translate-y-1"
            >
                <span>Enroll Now</span>
                <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <ArrowRight className="w-5 h-5 text-[#E11D48]" />
                </div>
            </button>
        </div>
      </div>
    </div>
  );
};

export default Programs;