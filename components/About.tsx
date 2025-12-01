
import React, { useState } from 'react';
import { Shield, BookOpen, Users, Lightbulb, Heart, TrendingUp, Eye, Target, CheckCircle2, ArrowRight, Monitor, FlaskConical, Library, Laptop, Cctv, Armchair, BarChart, UserCheck, Search, CalendarDays, Trophy, BrainCircuit } from 'lucide-react';
import AdmissionCta from './AdmissionCta';
import Testimonials from './Testimonials';

const About: React.FC = () => {
  const [hoveredObjective, setHoveredObjective] = useState<number | null>(null);

  const objectives = [
    { 
      title: "Ensure 100% syllabus completion within timelines", 
      desc: "Structured academic calendars with built-in revision buffers ensure no topic is rushed.",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600",
      icon: <CalendarDays className="w-6 h-6" />
    },
    { 
      title: "Achieve top results in board & competitive exams", 
      desc: "Rigorous testing patterns and personalized mentorship to secure state ranks.",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600",
      icon: <Trophy className="w-6 h-6" />
    },
    { 
      title: "Promote skill-based & value-based learning", 
      desc: "Going beyond textbooks to cultivate critical thinking and ethical leadership.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600",
      icon: <BrainCircuit className="w-6 h-6" />
    },
    { 
      title: "Maintain a disciplined, motivating environment", 
      desc: "A distraction-free campus culture that inspires focus, respect, and dedication.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=600",
      icon: <Shield className="w-6 h-6" />
    },
    { 
      title: "Strengthen teacher training", 
      desc: "Continuous professional development to keep our educators at the forefront of pedagogy.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b955?auto=format&fit=crop&q=80&w=600",
      icon: <UserCheck className="w-6 h-6" />
    },
    { 
      title: "Build strong parent-institution partnerships", 
      desc: "Regular updates and meetings to ensure parents are active partners in student success.",
      image: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&q=80&w=600",
      icon: <Users className="w-6 h-6" />
    }
  ];

  return (
    <div className="bg-white font-sans animate-in fade-in duration-700">
      
      {/* Section 1: About SRE Intro */}
      <div className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
             {/* Content */}
             <div className="w-full lg:w-1/2 pt-4 animate-on-scroll">
                <span className="text-[10px] sm:text-xs font-bold text-[#0EA5E9] tracking-widest uppercase mb-4 block">
                  ABOUT SRE INDEPENDENT PU COLLEGE
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-[1.1]">
                  About <span className="text-[#0EA5E9]">SRE Independent</span> <br/> 
                  PU College
                </h1>
                <h3 className="text-lg md:text-xl font-bold text-[#E11D48] mb-6 leading-snug max-w-xl">
                  Transforming students into disciplined, confident and future-ready achievers.
                </h3>
                <p className="text-gray-600 text-base md:text-lg mb-8 leading-relaxed">
                  SRE Independent PU College stands as a center of disciplined education where students learn through structure, mentorship and clarity. Guided by strong values and modern learning methods, SRE prepares learners for PU board success, competitive exams and life beyond academics.
                </p>
                
                <div className="flex flex-wrap gap-4">
                   <div className="bg-[#0EA5E9] text-white px-6 py-3 rounded-full flex items-center gap-2 font-bold shadow-lg shadow-blue-200 hover:-translate-y-1 transition-transform text-sm md:text-base">
                      <Shield className="w-5 h-5" /> 18+ Years of Excellence
                   </div>
                   <div className="bg-white border-2 border-[#0EA5E9] text-[#0EA5E9] px-6 py-3 rounded-full flex items-center gap-2 font-bold hover:bg-blue-50 transition-colors text-sm md:text-base">
                      <AwardIcon /> Top Results 98.75% Highest
                   </div>
                </div>
             </div>

             {/* Image */}
             <div className="w-full lg:w-1/2 animate-scale delay-200">
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-white aspect-[4/3]">
                   <img 
                     src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1000" 
                     alt="SRE Campus Life" 
                     className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" 
                   />
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Section 2: Our Story */}
      <div className="py-20 bg-[#F9FAFB] relative overflow-hidden">
         {/* Decorative Background */}
         <div className="absolute top-0 right-0 w-1/3 h-full bg-[#E0F2FE] skew-x-12 opacity-50 z-0 pointer-events-none"></div>

         <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
               {/* Content */}
               <div className="w-full lg:w-1/2 animate-on-scroll">
                  <div className="flex items-center gap-2 mb-4">
                     <div className="h-[2px] w-8 bg-[#E11D48]"></div>
                     <span className="text-xs font-bold text-[#E11D48] tracking-widest uppercase">18+ YEARS OF EXPERIENCE</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                     Our Story
                  </h2>
                  <h4 className="text-lg font-bold text-gray-700 mb-6">
                     Where excellence becomes a way of life.
                  </h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                     SRE Institution, Jewargi began with a powerful belief — that true education blends strong academics with character and discipline. Over the years, SRE has grown into a trusted institution shaping thousands of students with clarity, values and confidence.
                  </p>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                     From classrooms to corridors, every part of the campus reflects our commitment to holistic development and structured learning.
                  </p>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-6">
                      <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-[#0EA5E9] hover:shadow-md transition-shadow">
                         <span className="block text-3xl font-bold text-[#0EA5E9] mb-1">5000+</span>
                         <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Students Graduated</span>
                      </div>
                      <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-[#E11D48] hover:shadow-md transition-shadow">
                         <span className="block text-3xl font-bold text-[#E11D48] mb-1">95%</span>
                         <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Success Rate</span>
                      </div>
                  </div>
               </div>

               {/* Image Grid */}
               <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
                  <div className="space-y-4 mt-8 animate-on-scroll delay-200">
                     <img src="https://images.unsplash.com/photo-1577896337349-c1731d59846f?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-lg w-full h-48 object-cover hover:scale-105 transition-transform duration-500" alt="Story 1" />
                     <img src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-500" alt="Story 2" />
                  </div>
                  <div className="space-y-4 animate-on-scroll delay-300">
                     <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-500" alt="Story 3" />
                     <div className="bg-[#E11D48] rounded-2xl p-6 flex flex-col justify-center items-center text-center text-white h-48 shadow-lg hover:bg-[#BE123C] transition-colors">
                        <div className="bg-white/20 p-3 rounded-full mb-3">
                           <AwardIcon className="w-8 h-8 text-white" />
                        </div>
                        <span className="font-serif font-bold text-xl">Excellence</span>
                        <span className="text-xs opacity-90 mt-1">Since 2005</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Section 3: Vision & Mission */}
      <div className="py-24 bg-white">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Vision Card */}
               <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden group animate-on-scroll">
                  <img src="https://images.unsplash.com/photo-1427504746696-ea5abc71a380?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Vision" />
                  <div className="absolute inset-0 bg-[#0EA5E9]/80 mix-blend-multiply"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-10 text-white">
                     <div className="bg-white/20 backdrop-blur-md w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-white/30">
                        <Eye className="w-7 h-7" />
                     </div>
                     <h3 className="text-3xl font-serif font-bold mb-4">Vision</h3>
                     <p className="text-lg leading-relaxed text-white/90">
                        Building empowered leaders who think boldly, learn continuously and lead with integrity.
                     </p>
                  </div>
               </div>

               {/* Mission Card */}
               <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden group animate-on-scroll delay-200">
                  <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b955?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Mission" />
                  <div className="absolute inset-0 bg-[#166534]/80 mix-blend-multiply"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-10 text-white">
                     <div className="bg-white/20 backdrop-blur-md w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-white/30">
                        <Target className="w-7 h-7" />
                     </div>
                     <h3 className="text-3xl font-serif font-bold mb-4">Mission</h3>
                     <p className="text-lg leading-relaxed text-white/90">
                        To blend academic excellence with innovation, discipline and real world readiness, helping each student discover their potential and redefine success.
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Section 4: Our Values */}
      <div className="py-20 bg-gray-50">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16 animate-on-scroll">
               <span className="text-[10px] font-bold text-[#0EA5E9] tracking-widest uppercase mb-2 block">WE MAKE YOUR GOALS EASY</span>
               <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Our Values</h2>
               <p className="text-gray-500">The principles that shape every student's journey.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {[
                  { title: "Integrity & Honesty", desc: "Building character through truthfulness and ethical conduct in all aspects of learning.", icon: <Shield className="w-6 h-6 text-[#0EA5E9]" /> },
                  { title: "Discipline & Responsibility", desc: "Fostering self-control, punctuality and accountability in every student.", icon: <BookOpen className="w-6 h-6 text-[#0EA5E9]" /> },
                  { title: "Innovation & Excellence", desc: "Encouraging creative thinking and striving for the highest standards in education.", icon: <Lightbulb className="w-6 h-6 text-[#0EA5E9]" /> },
                  { title: "Respect & Compassion", desc: "Promoting mutual respect, empathy and understanding in our learning community.", icon: <Heart className="w-6 h-6 text-[#0EA5E9]" /> },
                  { title: "Teamwork & Collaboration", desc: "Building strong partnerships and collaborative learning environments.", icon: <Users className="w-6 h-6 text-[#0EA5E9]" /> },
                  { title: "Continuous Improvement", desc: "Embracing lifelong learning and constant growth in knowledge and skills.", icon: <TrendingUp className="w-6 h-6 text-[#0EA5E9]" /> },
               ].map((val, idx) => (
                  <div key={idx} className={`bg-white p-8 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl transition-shadow border border-gray-100 group animate-scale delay-${(idx % 3)*100}`}>
                     <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#0EA5E9] transition-colors">
                        {React.cloneElement(val.icon, { className: "w-6 h-6 text-[#0EA5E9] group-hover:text-white transition-colors" })}
                     </div>
                     <h3 className="font-serif font-bold text-xl text-gray-900 mb-3">{val.title}</h3>
                     <p className="text-sm text-gray-500 leading-relaxed">{val.desc}</p>
                  </div>
               ))}
            </div>
            
            <div className="flex justify-center mt-12 animate-scale delay-300">
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                  className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-medium py-3 px-2 pl-8 pr-2 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-100 group hover:-translate-y-1"
                >
                    <span>Enroll Now</span>
                    <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <ArrowRight className="w-5 h-5 text-[#E11D48]" />
                    </div>
                </button>
            </div>
         </div>
      </div>

      {/* Section 5: Our Objectives (Interactive Animation) */}
      <div className="py-20 bg-white">
         <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
            <div className="text-center mb-16 animate-on-scroll">
               <span className="text-[10px] font-bold text-[#0EA5E9] tracking-widest uppercase mb-2 block">WE WORK WITH DISCIPLINE</span>
               <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Our Objectives</h2>
               <p className="text-gray-500">Academic clarity, discipline and future readiness.</p>
            </div>

            <div className="space-y-4 animate-on-scroll delay-200">
               {objectives.map((obj, idx) => (
                  <div 
                    key={idx} 
                    className={`bg-white rounded-2xl border transition-all duration-300 ease-out overflow-hidden
                        ${hoveredObjective === idx 
                            ? 'shadow-xl border-blue-100 scale-[1.02] z-10' 
                            : 'shadow-sm border-gray-100 scale-100'
                        }
                    `}
                    onMouseEnter={() => setHoveredObjective(idx)}
                    onMouseLeave={() => setHoveredObjective(null)}
                  >
                      {/* Card Header */}
                      <div className="p-6 flex items-center justify-between cursor-pointer">
                         <div className="flex items-center gap-5">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm transition-colors duration-300 ${hoveredObjective === idx ? 'bg-[#0EA5E9] text-white' : 'bg-blue-50 text-[#0EA5E9]'}`}>
                               {obj.icon}
                            </div>
                            <span className={`font-bold text-lg transition-colors duration-300 ${hoveredObjective === idx ? 'text-[#0EA5E9]' : 'text-gray-800'}`}>
                               {obj.title}
                            </span>
                         </div>
                         
                         {/* Animated Arrow */}
                         <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${hoveredObjective === idx ? 'bg-pink-100 text-[#E11D48] rotate-90' : 'bg-gray-50 text-gray-400 rotate-0'}`}>
                            <ArrowRight className="w-4 h-4" />
                         </div>
                      </div>
                      
                      {/* Expandable Content */}
                      <div 
                        className={`transition-all duration-300 ease-out overflow-hidden ${hoveredObjective === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                      >
                         <div className="px-6 pb-6 flex gap-6 items-center">
                            {/* Illustrative Image */}
                            <div className="w-32 h-20 shrink-0 rounded-lg overflow-hidden shadow-md">
                                <img 
                                   src={obj.image} 
                                   alt={obj.title} 
                                   className="w-full h-full object-cover" 
                                />
                            </div>
                            {/* One-line Description */}
                            <p className="text-gray-600 text-sm font-medium leading-relaxed">
                               {obj.desc}
                            </p>
                         </div>
                      </div>
                  </div>
               ))}
            </div>

            <div className="flex justify-center mt-12 animate-scale delay-300">
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                  className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-medium py-3 px-2 pl-8 pr-2 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-100 group hover:-translate-y-1"
                >
                    <span>Enroll Now</span>
                    <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <ArrowRight className="w-5 h-5 text-[#E11D48]" />
                    </div>
                </button>
            </div>
         </div>
      </div>

       {/* Section 6: Leadership */}
       <div className="py-20 bg-[#F9FAFB]">
          <div className="container mx-auto px-4 lg:px-8">
             <div className="flex flex-col lg:flex-row gap-16 items-center">
                 {/* Image */}
                 <div className="w-full lg:w-1/2 animate-on-scroll">
                    <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
                       <img 
                           src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800" 
                           alt="Leadership Team" 
                           className="w-full h-full object-cover"
                       />
                       <div className="absolute bottom-6 right-6 bg-white p-4 rounded-xl shadow-lg flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#0EA5E9] rounded-full flex items-center justify-center text-white">
                             <Users className="w-5 h-5" />
                          </div>
                          <div>
                             <p className="font-bold text-sm text-gray-900">Expert</p>
                             <p className="text-xs text-gray-500">Leadership</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Content */}
                 <div className="w-full lg:w-1/2 animate-on-scroll delay-200">
                    <span className="text-[10px] font-bold text-[#0EA5E9] tracking-widest uppercase mb-2 block">WE STICK WITH MORE DISCIPLINE</span>
                    <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">
                       Guided by <span className="text-[#0EA5E9]">Excellence</span>
                    </h2>
                    <h4 className="text-lg font-bold text-[#E11D48] mb-6">
                       Leadership that inspires discipline and academic growth.
                    </h4>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                       Under the guidance of dedicated educators and mentors, SRE maintains a system-driven approach to academics, ensuring transparency, discipline and consistency across all departments.
                    </p>

                    <div className="space-y-4 mb-8">
                       {["Visionary Educational Approach", "Commitment to Student Success", "Collaborative Leadership Style"].map((item, i) => (
                          <div key={i} className="flex items-center gap-3">
                             <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[#0EA5E9]">
                                <ArrowRight className="w-3 h-3" />
                             </div>
                             <span className="font-medium text-gray-700">{item}</span>
                          </div>
                       ))}
                    </div>

                    <div className="bg-white p-6 rounded-xl border-l-4 border-[#0EA5E9] shadow-sm italic text-gray-600 text-sm leading-relaxed hover:shadow-md transition-shadow">
                       "Excellence is not a destination but a journey of continuous improvement and unwavering commitment to our students' success."
                       <br/>
                       <span className="font-bold text-gray-900 not-italic block mt-2 text-xs uppercase tracking-wide">- SRE Leadership Team</span>
                    </div>
                 </div>
             </div>
          </div>
       </div>

       {/* Section 7: Campus Life */}
       <div className="py-20 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
              <div className="text-center mb-16 animate-on-scroll">
                   <span className="text-[10px] font-bold text-[#0EA5E9] tracking-widest uppercase mb-2 block">OUR CAMPUS BRINGS POSITIVE VIBES</span>
                   <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Campus Life at <span className="text-[#0EA5E9]">SRE</span></h2>
                   <p className="text-gray-500">A safe, disciplined and academically focused environment.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                      { title: "Digital Classrooms", desc: "Smart boards & structured seating for enhanced learning experience", icon: <Monitor className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1577896337349-c1731d59846f?auto=format&fit=crop&q=80&w=600" },
                      { title: "Science Laboratories", desc: "Modern equipment for physics, chemistry & biology experiments", icon: <FlaskConical className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600" },
                      { title: "Library & Reading Hall", desc: "Quiet, resource-rich space for focused study and research", icon: <Library className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600" },
                      { title: "Computer Labs", desc: "ICT-enabled research & project learning facilities", icon: <Laptop className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600" },
                      { title: "CCTV & Safety", desc: "24x7 surveillance ensuring clean and safe campus environment", icon: <Cctv className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1504384308090-c54be3852f92?auto=format&fit=crop&q=80&w=600" },
                      { title: "Study Zones", desc: "Peaceful spots designed for after-class work and reflection", icon: <Armchair className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600" },
                  ].map((item, idx) => (
                      <div key={idx} className={`bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group animate-scale delay-${(idx % 3)*100}`}>
                          <div className="h-48 overflow-hidden">
                             <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                          <div className="p-6">
                              <h3 className="font-serif font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                              <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                          </div>
                      </div>
                  ))}
              </div>
              
              <div className="flex justify-center mt-12 animate-scale delay-300">
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                  className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-medium py-3 px-2 pl-8 pr-2 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-100 group hover:-translate-y-1"
                >
                    <span>Enroll Now</span>
                    <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <ArrowRight className="w-5 h-5 text-[#E11D48]" />
                    </div>
                </button>
            </div>
          </div>
       </div>

       {/* Section 8: Why SRE Stands Apart */}
       <div className="py-20 bg-[#F9FAFB]">
          <div className="container mx-auto px-4 lg:px-8">
              <div className="text-center mb-16 animate-on-scroll">
                   <span className="text-[10px] font-bold text-[#0EA5E9] tracking-widest uppercase mb-2 block">WE LIVING ON FUTURE</span>
                   <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Why <span className="text-[#0EA5E9]">SRE</span> Stands Apart</h2>
                   <p className="text-gray-500">A disciplined system that delivers results.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                     { title: "Structured Learning Model", desc: "Systematic curriculum delivery with clear timelines and measurable outcomes.", icon: <BookOpen className="w-6 h-6" /> },
                     { title: "Expert Faculty", desc: "Highly qualified educators with proven track records in PU board excellence.", icon: <UserCheck className="w-6 h-6" /> },
                     { title: "Continuous Performance Tracking", desc: "Regular assessments and progress monitoring for consistent improvement.", icon: <BarChart className="w-6 h-6" /> },
                     { title: "High-Value Mentorship", desc: "Personal guidance and support for academic and character development.", icon: <Target className="w-6 h-6" /> },
                 ].map((item, idx) => (
                    <div key={idx} className={`bg-white p-8 rounded-2xl border border-gray-100 hover:border-l-4 hover:border-l-[#0EA5E9] transition-all shadow-sm hover:shadow-lg group animate-scale delay-${(idx % 4)*100}`}>
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors text-[#0EA5E9]">
                            {item.icon}
                        </div>
                        <h3 className="font-serif font-bold text-lg text-gray-900 mb-3 leading-tight">{item.title}</h3>
                        <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                 ))}
              </div>
          </div>
       </div>

       {/* Section 9: Proven Track Record */}
       <div className="py-20 bg-[#0EA5E9]">
           <div className="container mx-auto px-4 text-center text-white">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 animate-on-scroll">Proven Track Record of Excellence</h2>
                <p className="text-white/80 max-w-2xl mx-auto mb-12 animate-on-scroll delay-100">
                    Join thousands of successful students who have achieved their dreams through SRE's disciplined approach to education.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
                    <div className="p-6 animate-scale delay-200">
                        <div className="text-5xl font-bold mb-2">98.75%</div>
                        <div className="text-sm uppercase tracking-wider opacity-80">Highest Score</div>
                    </div>
                    <div className="p-6 border-y md:border-y-0 md:border-x border-white/20 animate-scale delay-300">
                        <div className="text-5xl font-bold mb-2">95%</div>
                        <div className="text-sm uppercase tracking-wider opacity-80">Success Rate</div>
                    </div>
                    <div className="p-6 animate-scale delay-400">
                        <div className="text-5xl font-bold mb-2">5000+</div>
                        <div className="text-sm uppercase tracking-wider opacity-80">Alumni</div>
                    </div>
                </div>

                <div className="flex justify-center animate-scale delay-500">
                    <button 
                      onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                      className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-medium py-3 px-2 pl-8 pr-2 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-900/20 group hover:-translate-y-1"
                    >
                        <span>Enroll Now</span>
                        <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
                            <ArrowRight className="w-5 h-5 text-[#E11D48]" />
                        </div>
                    </button>
                </div>
           </div>
       </div>

       {/* Section 10: Gallery */}
       <div className="py-24 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
             <div className="text-center mb-12 animate-on-scroll">
                 <h2 className="text-4xl font-serif font-bold text-gray-900 mb-2">See Our <span className="text-[#0EA5E9]">Gallery</span></h2>
                 <p className="text-gray-500">Explore moments that define SRE</p>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                 {[1,2,3,4].map((i) => (
                    <div key={i} className={`rounded-xl overflow-hidden h-48 md:h-64 shadow-md group relative animate-scale delay-${(i % 4)*100}`}>
                        <img 
                           src={`https://picsum.photos/400/600?random=${20+i}`} 
                           alt="Gallery" 
                           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                        <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                            <Search className="w-4 h-4 text-white" />
                        </div>
                    </div>
                 ))}
             </div>

             <div className="flex justify-center animate-scale delay-300">
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                  className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-medium py-3 px-2 pl-8 pr-2 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-100 group hover:-translate-y-1"
                >
                    <span>Enroll Now</span>
                    <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <ArrowRight className="w-5 h-5 text-[#E11D48]" />
                    </div>
                </button>
            </div>
          </div>
       </div>

       {/* Admission CTA & Testimonials */}
       <AdmissionCta />
       <Testimonials />

    </div>
  );
};

const AwardIcon = ({className = "w-5 h-5"}) => (
   <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
   </svg>
)

export default About;
