import React from 'react';
import { Award, Star, ShieldCheck, TrendingUp, BookOpen, UserCheck, CheckCircle2, Presentation, BrainCircuit, Mic, ArrowRight } from 'lucide-react';
import Testimonials from './Testimonials';
import AdmissionCta from './AdmissionCta';

const AchievementsPage: React.FC = () => {
  // Data for sections
  const stats = [
    { title: "586/600 Toppers", subtitle: "State-Level Rank Performers", desc: "Students achieving exceptional scores through rigorous tests and mentor support." },
    { title: "51 Distinctions", subtitle: "High Academic Standards", desc: "Learners scoring 85% and above through systematic concept mastery." },
    { title: "205 First Class", subtitle: "Strong Consistent Performers", desc: "Students maintaining above 60% with monthly tracking and guided improvement." },
    { title: "55 Second Class", subtitle: "Growth Through Mentorship", desc: "Improved outcomes driven by feedback, revision cycles and structured guidance." },
  ];

  const features = [
    { title: "Get Disciplined Learning", desc: "A Routine That Builds Toppers.", icon: <Presentation className="w-6 h-6" /> },
    { title: "High-Quality Teaching", desc: "Expert Faculty Support.", icon: <UserCheck className="w-6 h-6" /> },
    { title: "Continuous Improvement", desc: "Track Progress Monthly.", icon: <BrainCircuit className="w-6 h-6" /> },
    { title: "Safe Campus", desc: "Secure Environment.", icon: <ShieldCheck className="w-6 h-6" /> },
  ];

  const topStudents = [
    { name: "MEENAKSHI ARJUN RATHOD", marks: "MARKS: 586 / 600", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600", tag: "PU Board Achiever" },
    { name: "SAMEENA", marks: "MARKS: 586 / 600", img: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600", tag: "PU Board Achiever" }, 
    { name: "DIVYA", marks: "PERCENTAGE: 96.75% (PCMB)", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600", tag: "Science Stream Top Performer" },
    { name: "OMKAR", marks: "PERCENTAGE: 96% (PCMB)", img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=600", tag: "Science Stream Top Performer" },
  ];
  
  const awards = [
      { 
        title: "Best Performing PU College", 
        desc: "Recognized for outstanding academic performance and student results", 
        year: "2025",
        icon: "https://img.icons8.com/fluency/96/trophy.png"
      },
      { 
        title: "Excellence in Science Education", 
        desc: "Awarded for exceptional performance in science stream results", 
        year: "2025",
        icon: "https://img.icons8.com/fluency/96/medal.png"
      },
      { 
        title: "Academic Achievement Award", 
        desc: "Honored for consistent academic excellence and student success", 
        year: "2025",
        icon: "https://img.icons8.com/fluency/96/certificate.png"
      },
      { 
        title: "Discipline & Safety Certification", 
        desc: "Certified for maintaining high standards of discipline and safety", 
        year: "2025",
        icon: "https://img.icons8.com/fluency/96/diploma.png"
      },
      { 
        title: "Educational Leadership Award", 
        desc: "Recognized for leadership in academic innovation and student development", 
        year: "2024",
        icon: "https://img.icons8.com/fluency/96/shield.png"
      },
      { 
        title: "Quality Education Award", 
        desc: "Awarded for maintaining exceptional educational standards and practices", 
        year: "2024",
        icon: "https://img.icons8.com/fluency/96/star.png"
      },
  ];

  const heroToppers = [
    {
      name: "Meenakshi",
      score: "586/600",
      badge: "State Topper",
      badgeColor: "bg-[#FEF9C3] text-[#854D0E]", // Yellow
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Sameena",
      score: "586/600",
      badge: "State Topper",
      badgeColor: "bg-[#FEF9C3] text-[#854D0E]", // Yellow
      img: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Arun",
      score: "96.05%",
      badge: "Distinction",
      badgeColor: "bg-[#DBEAFE] text-[#1E40AF]", // Blue
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400"
    }
  ];

  const LogoIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L14.5 9H21.5L16 13.5L18 20.5L12 16L6 20.5L8 13.5L2.5 9H9.5L12 2Z" fill="#0EA5E9" opacity="0.5"/>
      <path d="M16 18L18 12L12 16" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="6" r="2" fill="#0EA5E9" />
      <path d="M12 9L10 14L7 12" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );

  return (
    <div className="bg-white font-sans animate-in fade-in duration-700">
      
      {/* 1. Hero Section */}
      <div className="relative w-full min-h-[600px] flex flex-col justify-center items-center py-20 lg:py-24 border-b-[8px] border-[#0EA5E9]">
         {/* Background Image with Overlay */}
         <div className="absolute inset-0 z-0">
             <img 
               src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=2000" 
               alt="College Hallway" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>
         </div>

         <div className="container mx-auto px-4 relative z-10 text-center">
             <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 drop-shadow-md animate-on-scroll">
               Achievements & Results
             </h1>
             <p className="text-white/90 text-lg md:text-xl mb-16 max-w-2xl mx-auto drop-shadow-sm font-light animate-on-scroll delay-100">
               Celebrating excellence, discipline and outstanding PU performance
             </p>

             {/* Topper Cards Grid */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                 {heroToppers.map((student, idx) => (
                    <div key={idx} className={`bg-white rounded-[2rem] p-8 flex flex-col items-center shadow-2xl transform hover:-translate-y-2 transition-transform duration-300 animate-scale delay-${(idx+2)*100}`}>
                        {/* Image Circle */}
                        <div className="w-32 h-32 rounded-full border-[3px] border-[#0EA5E9] p-1 mb-5">
                            <img 
                              src={student.img} 
                              alt={student.name} 
                              className="w-full h-full rounded-full object-cover hover:scale-105 transition-transform"
                            />
                        </div>
                        
                        {/* Name */}
                        <h3 className="font-serif font-bold text-2xl text-gray-900 mb-2">
                           {student.name}
                        </h3>
                        
                        {/* Score */}
                        <div className="text-4xl font-bold text-[#0EA5E9] mb-4">
                           {student.score}
                        </div>
                        
                        {/* Badge */}
                        <span className={`${student.badgeColor} px-6 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide`}>
                           {student.badge}
                        </span>
                    </div>
                 ))}
             </div>
         </div>
      </div>

      {/* Ticker Bar */}
      <div className="bg-[#333] text-white py-3 overflow-hidden">
         <div className="container mx-auto px-4 flex justify-center items-center gap-4 text-xs md:text-sm font-medium tracking-wider flex-wrap">
            <span className="flex items-center gap-2"><Star className="w-3 h-3 fill-current animate-pulse" /> Admissions Are In Progress</span>
            <span className="hidden sm:inline opacity-50">|</span>
            <span className="flex items-center gap-2"><Star className="w-3 h-3 fill-current animate-pulse" /> Enroll Now</span>
            <span className="hidden sm:inline opacity-50">|</span>
            <span className="flex items-center gap-2"><Star className="w-3 h-3 fill-current animate-pulse" /> Expert Faculties</span>
            <span className="hidden sm:inline opacity-50">|</span>
            <span className="flex items-center gap-2"><Star className="w-3 h-3 fill-current animate-pulse" /> Competitive Exams</span>
            <span className="hidden sm:inline opacity-50">|</span>
            <span className="flex items-center gap-2"><Star className="w-3 h-3 fill-current animate-pulse" /> Best Board Results</span>
         </div>
      </div>

      {/* Main Content Area */}
      <div className="py-20 bg-white">
          <div className="container mx-auto px-4 lg:px-8 space-y-16">

              {/* 1. Features Bar - Blue Capsule */}
              <div className="bg-[#0EA5E9] rounded-[2rem] p-8 md:p-10 shadow-xl animate-on-scroll">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                      {features.map((f, i) => (
                          <div key={i} className="flex items-center gap-4 hover:bg-white/10 p-2 rounded-xl transition-colors">
                              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm text-[#0EA5E9]">
                                  {f.icon}
                              </div>
                              <div className="text-white">
                                  <h4 className="font-serif font-bold text-lg leading-tight mb-1">{f.title}</h4>
                                  <p className="text-[10px] opacity-80 uppercase tracking-widest font-medium">{f.desc}</p>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>

              {/* 2. Consistent PU Board Excellence Section */}
              <div className="bg-[#0EA5E9] rounded-[3rem] p-8 md:p-16 relative overflow-hidden text-center text-white shadow-2xl animate-on-scroll delay-200">
                   <div className="relative z-10">
                       <span className="text-xs font-bold tracking-[0.2em] uppercase opacity-80 mb-4 block">ACHIEVEMENTS & RESULTS</span>
                       <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Consistent PU Board Excellence</h2>
                       <p className="opacity-90 max-w-2xl mx-auto mb-16 text-lg font-light">SRE students shine through disciplined learning and structured preparation.</p>

                       {/* Stats Cards */}
                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                          {stats.map((stat, i) => (
                             <div key={i} className={`bg-white text-left p-8 rounded-[2rem] text-gray-900 shadow-lg h-full flex flex-col justify-center transform hover:-translate-y-1 transition-transform animate-scale delay-${(i+1)*100}`}>
                                 <h3 className="font-serif font-bold text-2xl mb-1">{stat.title}</h3>
                                 <h4 className="text-[#0EA5E9] font-bold text-sm mb-4">{stat.subtitle}</h4>
                                 <p className="text-gray-500 text-xs leading-relaxed">{stat.desc}</p>
                             </div>
                          ))}
                       </div>

                       {/* Student Cards */}
                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                          {topStudents.map((student, idx) => (
                             <div key={idx} className={`group relative overflow-hidden bg-[#333333] shadow-2xl flex flex-col animate-on-scroll delay-${(idx+3)*100}`}>
                                 {/* Image Container */}
                                 <div className="relative h-[380px] w-full overflow-hidden">
                                     <img 
                                        src={student.img} 
                                        alt={student.name} 
                                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" 
                                     />
                                 </div>

                                 {/* Dark Footer */}
                                 <div className="bg-[#333333] p-6 pb-8 text-center relative z-20">
                                     {/* Floating Logo Badge */}
                                     <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg p-1 group-hover:scale-110 transition-transform">
                                         <LogoIcon />
                                     </div>

                                     <div className="mt-8 space-y-1">
                                        <h3 className="text-white font-serif font-bold text-lg uppercase tracking-wide leading-tight">{student.name}</h3>
                                        <p className="text-gray-300 font-medium text-sm">{student.marks}</p>
                                        <p className="text-[#0EA5E9] text-[10px] font-bold uppercase tracking-widest mt-2">{student.tag}</p>
                                     </div>
                                 </div>
                             </div>
                          ))}
                       </div>
                   </div>
              </div>

          </div>
      </div>

      {/* 3. In The News */}
      <div className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 lg:px-8">
              <div className="text-center mb-12 animate-on-scroll">
                  <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">In the <span className="text-[#0EA5E9]">News</span></h2>
                  <p className="text-gray-500">Recognized by leading publications</p>
              </div>

              {/* Posters/Images */}
              <div className="grid grid-cols-1 gap-8 mb-12 max-w-5xl mx-auto">
                   {/* Top Posters */}
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-2 rounded-xl shadow-lg border border-gray-100 transform hover:rotate-1 transition-transform duration-300 animate-scale delay-200">
                             <div className="aspect-[4/5] bg-gray-200 rounded-lg overflow-hidden relative group">
                                <img src="https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80&w=600" alt="Poster 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                    CONGRATULATIONS
                                </div>
                             </div>
                        </div>
                        <div className="bg-white p-2 rounded-xl shadow-lg border border-gray-100 transform hover:-rotate-1 transition-transform duration-300 animate-scale delay-300">
                             <div className="aspect-[4/5] bg-gray-200 rounded-lg overflow-hidden relative group">
                                <img src="https://images.unsplash.com/photo-1627556592933-ffe99c1cd9eb?auto=format&fit=crop&q=80&w=600" alt="Poster 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                    TOP RANKERS
                                </div>
                             </div>
                        </div>
                   </div>

                   {/* Large Bottom Poster */}
                   <div className="bg-white p-2 rounded-xl shadow-lg border border-gray-100 animate-on-scroll delay-400">
                        <div className="aspect-[21/9] bg-yellow-400 rounded-lg overflow-hidden relative flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/confetti.png')]">
                             <div className="text-center p-8 relative z-10">
                                <h3 className="text-3xl md:text-5xl font-serif font-bold text-blue-900 mb-2 drop-shadow-sm">SRE INDEPENDENT PU COLLEGE</h3>
                                <div className="text-xl font-bold text-red-600 bg-white inline-block px-6 py-2 rounded-full mb-6 shadow-md transform rotate-2 animate-pulse">ADMISSIONS OPEN</div>
                                <div className="flex gap-4 justify-center mt-4">
                                   {[1,2,3,4,5].map(i => (
                                       <div key={i} className="w-16 h-16 rounded-full bg-white border-2 border-blue-900 overflow-hidden shadow-lg transform hover:scale-110 transition-transform">
                                           <img src={`https://randomuser.me/api/portraits/women/${i+20}.jpg`} className="w-full h-full object-cover" />
                                       </div>
                                   ))}
                                </div>
                             </div>
                        </div>
                   </div>
              </div>
          </div>
      </div>

      {/* 4. Awards & Recognitions */}
      <div className="py-24 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
              <div className="text-center mb-16 animate-on-scroll">
                  <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                    <span className="text-[#0EA5E9]">Awards</span> & Recognitions
                  </h2>
                  <p className="text-gray-500">Honors earned through excellence and discipline</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                  {awards.map((award, idx) => (
                      <div key={idx} className={`bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 text-center hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 flex flex-col items-center h-full animate-on-scroll delay-${(idx % 3)*100}`}>
                           <div className="w-24 h-24 mb-6 group-hover:scale-110 transition-transform duration-500">
                               <img src={award.icon} alt={award.title} className="w-full h-full object-contain" />
                           </div>
                           <h3 className="font-serif font-bold text-xl text-gray-900 mb-4 leading-tight">{award.title}</h3>
                           <p className="text-sm text-gray-500 leading-relaxed mb-8 flex-grow">{award.desc}</p>
                           <span className="inline-block bg-pink-100 text-[#E11D48] text-xs font-bold px-6 py-2 rounded-full group-hover:bg-[#E11D48] group-hover:text-white transition-colors">
                              {award.year}
                           </span>
                      </div>
                  ))}
              </div>
              
              <div className="flex justify-center mt-16 animate-scale delay-300">
                 <button 
                    onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                    className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold py-3 pl-8 pr-2 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-100 group uppercase tracking-wide text-sm hover:-translate-y-1"
                 >
                    <span>Enroll Now</span>
                    <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <ArrowRight className="w-5 h-5 text-[#E11D48]" />
                    </div>
                 </button>
              </div>
          </div>
      </div>

      <Testimonials />
      
      <AdmissionCta />
      
    </div>
  );
};

export default AchievementsPage;