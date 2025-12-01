
import React from 'react';
import { 
  CheckCircle2, 
  BookOpen, 
  Monitor, 
  CalendarDays, 
  BarChart3, 
  Presentation, 
  Microscope, 
  Network, 
  LifeBuoy, 
  FileText, 
  Clock, 
  PenTool, 
  ClipboardCheck, 
  GraduationCap, 
  BrainCircuit, 
  Users, 
  HelpCircle,
  FlaskConical,
  Library,
  Laptop,
  ArrowRight
} from 'lucide-react';
import Programs from './Programs';
import AdmissionCta from './AdmissionCta';
import Testimonials from './Testimonials';

const Curriculum: React.FC = () => {
  return (
    <div className="bg-white font-sans animate-in fade-in duration-700">
      
      {/* 1. Hero Section */}
      <div className="relative py-20 lg:py-24 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white skew-x-12 opacity-40 z-0 pointer-events-none transform translate-x-1/4" />
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
           <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="w-full lg:w-1/2 animate-on-scroll">
                 <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-6 leading-[1.1]">
                    Career-Focused Curriculum <br />
                    for PU Excellence
                 </h1>
                 <p className="text-gray-600 text-lg mb-8 max-w-lg leading-relaxed">
                    Clear academic pathways designed to strengthen concepts, discipline and future career readiness.
                 </p>
                 <div className="flex flex-wrap gap-4">
                    <button onClick={() => document.getElementById('programs')?.scrollIntoView({behavior: 'smooth'})} className="bg-[#0EA5E9] text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-blue-200 hover:bg-[#0284C7] transition-all transform hover:-translate-y-0.5">
                       Explore Programs
                    </button>
                    <button 
                       onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                       className="bg-white text-[#0EA5E9] border-2 border-[#0EA5E9] px-8 py-3.5 rounded-full font-bold hover:bg-blue-50 transition-all transform hover:-translate-y-0.5"
                    >
                       Download Syllabus
                    </button>
                 </div>
              </div>
              
              <div className="w-full lg:w-1/2 relative animate-scale delay-200">
                 <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-white group">
                    <img 
                       src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000" 
                       alt="Students in lab" 
                       className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                 </div>

                 {/* Floating Badge - Repositioned to overlay image */}
                 <div className="absolute -bottom-6 left-6 md:bottom-10 md:left-10 bg-white p-4 pr-8 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 z-20">
                    <div className="w-12 h-12 rounded-full bg-[#0EA5E9] flex items-center justify-center text-white shadow-md">
                       <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-xl font-bold text-gray-900 leading-none">98% Success Rate</div>
                        <div className="text-xs font-medium text-gray-500 mt-1">in Competitive Exams</div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* 2. Programs Section */}
      <div id="programs" className="border-t border-gray-100">
         <Programs />
      </div>

      {/* 3. Academic System */}
      <div className="py-24 bg-white relative">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-20 animate-on-scroll">
               <span className="text-[10px] font-bold text-[#0EA5E9] tracking-widest uppercase mb-3 block">ACADEMIC FRAMEWORK</span>
               <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                  A Structured Academic System <br className="hidden md:block"/> That Ensures <span className="text-[#0EA5E9]">Excellence</span>
               </h2>
               <p className="text-gray-500 text-lg max-w-2xl mx-auto">Every student follows a disciplined, time-bound and monitored academic flow designed for maximum retention.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {[
                  { title: "100% Syllabus Completion", desc: "Within timelines with structured planning and buffer time for revision.", icon: <CalendarDays className="w-6 h-6" /> },
                  { title: "Lesson Plan Register", desc: "Daily recap and key takeaways documented in student diaries.", icon: <BookOpen className="w-6 h-6" /> },
                  { title: "Weekly Monitoring", desc: "By Academic Coordinator and Principal to ensure pace and quality.", icon: <ClipboardCheck className="w-6 h-6" /> },
                  { title: "Regular Assessments", desc: "Monthly tests, midterm and 2 preparatory exams simulating board patterns.", icon: <BarChart3 className="w-6 h-6" /> },
                  { title: "Performance Tracking", desc: "Performance graphs and parent meetings to discuss progress.", icon: <Presentation className="w-6 h-6" /> },
                  { title: "Modern Teaching Tools", desc: "Smart boards, ICT tools, models and charts for visual learning.", icon: <Monitor className="w-6 h-6" /> },
               ].map((item, idx) => (
                  <div key={idx} className={`bg-white p-8 rounded-[2rem] border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl hover:border-blue-100 transition-all group animate-scale delay-${(idx % 3)*100}`}>
                     <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors text-[#0EA5E9] shadow-sm">
                        {item.icon}
                     </div>
                     <h3 className="font-serif font-bold text-xl text-gray-900 mb-3">{item.title}</h3>
                     <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* 4. How We Teach */}
      <div className="py-24 bg-gray-50">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
               <div className="w-full lg:w-5/12 animate-on-scroll">
                   <div className="flex items-center gap-2 mb-4">
                       <div className="h-0.5 w-10 bg-[#E11D48]"></div>
                       <span className="text-xs font-bold text-[#E11D48] tracking-widest uppercase">METHODOLOGY</span>
                   </div>
                   <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                      How We <span className="text-[#0EA5E9]">Teach</span> at SRE
                   </h2>
                   <p className="text-gray-900 font-medium mb-6 italic border-l-4 border-[#E11D48] pl-6 py-2 bg-red-50/50 rounded-r-lg">
                      "A blend of traditional values and modern methodologies."
                   </p>
                   <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                      SRE follows a systematic teaching model where each class begins with a recap and ends with key takeaways. Faculty maintain lesson plans and teaching diaries. Practical sessions, ICT-based teaching, structured assignments, and concept-based learning ensure clarity and mastery.
                   </p>
                   <button className="text-[#0EA5E9] font-bold flex items-center gap-2 hover:gap-4 transition-all group">
                       View Sample Timetable <ArrowRight className="w-4 h-4 group-hover:text-[#E11D48]" />
                   </button>
               </div>
               
               <div className="w-full lg:w-7/12">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="relative h-64 sm:col-span-2 rounded-[2rem] overflow-hidden shadow-lg mb-2 group animate-scale delay-200">
                         <img src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" alt="Teaching" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                         <div className="absolute bottom-4 left-6 text-white font-bold text-lg">Interactive Classroom Sessions</div>
                      </div>
                      {[
                         { title: "Weekly Lab Sessions", desc: "Hands-on practical learning", icon: <Microscope className="w-5 h-5" /> },
                         { title: "Visual Explanations", desc: "Interactive teaching methods", icon: <Presentation className="w-5 h-5" /> },
                         { title: "Concept Mapping", desc: "Clear understanding pathways", icon: <Network className="w-5 h-5" /> },
                         { title: "Remedial Classes", desc: "Extra support for students", icon: <LifeBuoy className="w-5 h-5" /> },
                      ].map((item, i) => (
                         <div key={i} className={`bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex items-start gap-4 border border-gray-100 animate-on-scroll delay-${(i+3)*100}`}>
                            <div className="bg-[#0EA5E9] p-2.5 rounded-xl text-white shrink-0 shadow-blue-200 shadow-lg">
                               {item.icon}
                            </div>
                            <div>
                               <h4 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h4>
                               <p className="text-xs text-gray-500">{item.desc}</p>
                            </div>
                         </div>
                      ))}
                   </div>
               </div>
            </div>
         </div>
      </div>

      {/* 5. Examination System */}
      <div className="py-24 bg-white">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16 animate-on-scroll">
               <span className="text-[10px] font-bold text-[#0EA5E9] tracking-widest uppercase mb-3 block">ASSESSMENT MODEL</span>
               <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                  Examination & <span className="text-[#0EA5E9]">Evaluation System</span>
               </h2>
               <p className="text-gray-500">Regular assessments that track progress, performance and growth.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                   { title: "Monthly Tests", desc: "Regular assessment to track learning progress and identify areas for improvement.", icon: <FileText className="w-6 h-6" /> },
                   { title: "Unit-wise Class Tests", desc: "Comprehensive evaluation after each unit completion for better understanding.", icon: <ClipboardCheck className="w-6 h-6" /> },
                   { title: "Mid-Term Examination", desc: "Comprehensive assessment covering half-yearly syllabus with detailed analysis.", icon: <CalendarDays className="w-6 h-6" /> },
                   { title: "Preparatory Exams", desc: "2 rounds of final preparation tests simulating actual PU board examination pattern.", icon: <PenTool className="w-6 h-6" /> },
                   { title: "PU Board Pattern", desc: "Question papers designed as per official PU Board examination format.", icon: <BookOpen className="w-6 h-6" /> },
                   { title: "Quick Evaluation", desc: "Evaluation within 5 days, marks recorded and parent meetings scheduled.", icon: <Clock className="w-6 h-6" /> },
                ].map((item, idx) => (
                   <div key={idx} className={`bg-white p-8 rounded-2xl border border-gray-100 hover:border-[#E11D48] shadow-sm hover:shadow-xl transition-all group relative overflow-hidden animate-scale delay-${(idx % 3)*100}`}>
                       <div className="absolute top-0 left-0 w-1 h-full bg-[#E11D48] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                       <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-6 text-[#E11D48] group-hover:scale-110 transition-transform duration-300">
                           {item.icon}
                       </div>
                       <h3 className="font-serif font-bold text-lg text-gray-900 mb-3">{item.title}</h3>
                       <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                   </div>
                ))}
            </div>
         </div>
      </div>

      {/* 6. Discipline & Attendance */}
      <div className="py-24 bg-gradient-to-b from-gray-50 to-white">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16 animate-on-scroll">
               <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                  Discipline & <span className="text-[#0EA5E9]">Attendance Framework</span>
               </h2>
               <p className="text-gray-500">A system that builds responsible and consistent learners.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
               {/* Attendance */}
               <div className="bg-[#F0F9FF] p-10 rounded-[2.5rem] border border-blue-100 relative overflow-hidden group animate-scale delay-200">
                  <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none transform group-hover:scale-110 transition-transform duration-700">
                      <CalendarDays className="w-40 h-40" />
                  </div>
                  <div className="flex items-center gap-4 mb-8 relative z-10">
                     <div className="bg-[#0EA5E9] p-4 rounded-2xl text-white shadow-lg shadow-blue-200"><CalendarDays className="w-6 h-6" /></div>
                     <h3 className="text-2xl font-serif font-bold text-gray-900">Attendance Policy</h3>
                  </div>
                  <ul className="space-y-6 relative z-10">
                     {[
                        { text: "85% attendance required for examination eligibility", sub: "Strict adherence to board norms" },
                        { text: "Daily monitoring before 9:30 AM", sub: "Digital tracking sent to management" },
                        { text: "Immediate parent communication", sub: "SMS/Call alerts for any shortage" }
                     ].map((item, i) => (
                        <li key={i} className="flex gap-4 items-start">
                           <div className="mt-1 bg-white p-1 rounded-full text-[#0EA5E9] shadow-sm"><CheckCircle2 className="w-4 h-4" /></div>
                           <div>
                               <span className="text-gray-900 text-base font-bold block">{item.text}</span>
                               <span className="text-gray-500 text-xs">{item.sub}</span>
                           </div>
                        </li>
                     ))}
                  </ul>
               </div>

               {/* Discipline */}
               <div className="bg-[#FFF1F2] p-10 rounded-[2.5rem] border border-red-100 relative overflow-hidden group animate-scale delay-300">
                  <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none transform group-hover:scale-110 transition-transform duration-700">
                      <CheckCircle2 className="w-40 h-40" />
                  </div>
                  <div className="flex items-center gap-4 mb-8 relative z-10">
                     <div className="bg-[#E11D48] p-4 rounded-2xl text-white shadow-lg shadow-red-200"><ClipboardCheck className="w-6 h-6" /></div>
                     <h3 className="text-2xl font-serif font-bold text-gray-900">Discipline Code</h3>
                  </div>
                  <ul className="space-y-6 relative z-10">
                     {[
                        { text: "Mandatory uniform with grooming standards", sub: "Professional appearance required" },
                        { text: "No mobile phones during college hours", sub: "Digital detox for focused learning" },
                        { text: "Respect for teachers & academic decorum", sub: "Building character and values" },
                        { text: "Cleanliness & behavior rules", sub: "Creating a positive environment" }
                     ].map((item, i) => (
                        <li key={i} className="flex gap-4 items-start">
                           <div className="mt-1 bg-white p-1 rounded-full text-[#E11D48] shadow-sm"><CheckCircle2 className="w-4 h-4" /></div>
                           <div>
                               <span className="text-gray-900 text-base font-bold block">{item.text}</span>
                               <span className="text-gray-500 text-xs">{item.sub}</span>
                           </div>
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
         </div>
      </div>

      {/* 7. Competitive Exam Prep */}
      <div className="py-24 bg-[#0EA5E9] text-white relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="text-center mb-16 animate-on-scroll">
               <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                  Integrated <span className="text-white">Competitive Exam</span> Preparation
               </h2>
               <p className="text-white/90 text-lg max-w-2xl mx-auto">Extra support for NEET, JEE, CA, CS, UPSC foundation embedded into the curriculum.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                   { title: "NEET/JEE Foundation Tests", desc: "Regular mock tests and practice sessions for medical and engineering entrance exams", icon: <GraduationCap className="w-8 h-8" /> },
                   { title: "Aptitude & Logical Reasoning", desc: "Comprehensive training in logical thinking and problem-solving skills", icon: <BrainCircuit className="w-8 h-8" /> },
                   { title: "Intensive Revision Program", desc: "Structured revision sessions with concept reinforcement and practice", icon: <Users className="w-8 h-8" /> },
                   { title: "Special Doubt-Clearing Hours", desc: "Dedicated time slots for individual attention and doubt resolution", icon: <HelpCircle className="w-8 h-8" /> },
                ].map((item, idx) => (
                   <div key={idx} className={`bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 hover:bg-white/20 transition-all group animate-scale delay-${(idx+1)*100}`}>
                      <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform">
                         {item.icon}
                      </div>
                      <h3 className="font-bold text-xl mb-3 leading-tight">{item.title}</h3>
                      <p className="text-sm text-blue-50 leading-relaxed">{item.desc}</p>
                   </div>
                ))}
            </div>
         </div>
      </div>

      {/* 8. Learning Spaces */}
      <div className="py-24 bg-white">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16 animate-on-scroll">
               <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                  Learning Spaces That <span className="text-[#0EA5E9]">Strengthen Learning</span>
               </h2>
               <p className="text-gray-500 text-lg">Modern labs, digital classrooms and focused study environments.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {[
                  { title: "Science Labs", desc: "Fully equipped physics, chemistry, and biology laboratories", icon: <FlaskConical className="w-5 h-5" />, img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600" },
                  { title: "Digital Classrooms", desc: "Smart boards and interactive learning technology", icon: <Monitor className="w-5 h-5" />, img: "https://images.unsplash.com/photo-1577896337349-c1731d59846f?auto=format&fit=crop&q=80&w=600" },
                  { title: "Library & Reading Hall", desc: "Extensive collection and quiet study spaces", icon: <Library className="w-5 h-5" />, img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600" },
                  { title: "Computer Labs & ICT", desc: "Latest technology for digital learning", icon: <Laptop className="w-5 h-5" />, img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600" },
               ].map((item, idx) => (
                  <div key={idx} className={`bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100 group animate-scale delay-${(idx+1)*100}`}>
                      <div className="h-56 overflow-hidden relative">
                         <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
                         <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                         <div className="absolute top-4 right-4 bg-white p-2.5 rounded-xl text-[#0EA5E9] shadow-lg z-20">
                            {item.icon}
                         </div>
                      </div>
                      <div className="p-6">
                          <h3 className="font-bold text-gray-900 mb-2 text-lg">{item.title}</h3>
                          <p className="text-xs text-gray-500 leading-relaxed font-medium">{item.desc}</p>
                      </div>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* 9. Your 2-Year Journey (Timeline) */}
      <div className="py-24 bg-gray-50 relative overflow-hidden">
         {/* Background Watermark */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[300px] font-bold text-gray-100 opacity-50 select-none pointer-events-none">
             SRE
         </div>

         <div className="container mx-auto px-4 lg:px-8 max-w-5xl relative z-10">
            <div className="text-center mb-20 animate-on-scroll">
               <span className="text-[10px] font-bold text-[#0EA5E9] tracking-widest uppercase mb-3 block">ACADEMIC ROADMAP</span>
               <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                  Your 2-Year <span className="text-[#0EA5E9]">PU Journey</span> at SRE
               </h2>
               <p className="text-gray-500 text-lg">A planned roadmap from foundation to final revision.</p>
            </div>

            <div className="relative">
               {/* Vertical Line */}
               <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#0EA5E9] via-[#E11D48] to-[#0EA5E9] md:-translate-x-1/2 rounded-full"></div>

               <div className="space-y-16">
                  {[
                     { 
                        title: "Foundation Phase", 
                        months: "Months 1-6", 
                        desc: "Building strong conceptual foundation with basic principles and fundamental understanding.", 
                        icon: <BrainCircuit className="w-6 h-6" />,
                        color: "border-[#0EA5E9] text-[#0EA5E9]"
                     },
                     { 
                        title: "Concept Building", 
                        months: "Months 7-12", 
                        desc: "Advanced concept development with practical applications and problem-solving techniques.", 
                        icon: <BookOpen className="w-6 h-6" />,
                        color: "border-[#E11D48] text-[#E11D48]"
                     },
                     { 
                        title: "Monthly Evaluation", 
                        months: "Months 13-18", 
                        desc: "Regular assessments and performance tracking with continuous improvement strategies.", 
                        icon: <BarChart3 className="w-6 h-6" />,
                        color: "border-[#0EA5E9] text-[#0EA5E9]"
                     },
                     { 
                        title: "Intensive Preparation", 
                        months: "Months 19-22", 
                        desc: "Focused exam preparation with mock tests and competitive exam training.", 
                        icon: <Users className="w-6 h-6" />,
                        color: "border-[#E11D48] text-[#E11D48]"
                     },
                     { 
                        title: "Final Revision", 
                        months: "Months 23-24", 
                        desc: "Comprehensive revision and final preparation for board and competitive examinations.", 
                        icon: <GraduationCap className="w-6 h-6" />,
                        color: "border-[#0EA5E9] text-[#0EA5E9]"
                     },
                  ].map((step, idx) => (
                     <div key={idx} className={`relative flex items-center md:justify-between ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} animate-on-scroll delay-200`}>
                        {/* Center Node */}
                        <div className="absolute left-[20px] md:left-1/2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-4 border-white bg-white shadow-lg z-20 -translate-x-1/2 flex items-center justify-center">
                            <div className={`w-3 h-3 rounded-full ${idx % 2 === 0 ? 'bg-[#0EA5E9]' : 'bg-[#E11D48]'}`}></div>
                        </div>

                        {/* Spacer for Mobile layout adjustment */}
                        <div className="w-16 md:hidden shrink-0"></div>

                        {/* Content Card */}
                        <div className={`w-full md:w-[45%] bg-white p-8 rounded-[2rem] border border-gray-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] hover:shadow-2xl transition-all group relative overflow-hidden`}>
                           {/* Decorative number background */}
                           <div className="absolute -right-4 -bottom-8 text-9xl font-bold text-gray-50 opacity-50 pointer-events-none group-hover:scale-110 transition-transform">{idx + 1}</div>
                           
                           <div className="relative z-10">
                              <div className="flex items-center gap-4 mb-4">
                                  <div className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center ${step.color} bg-white shadow-sm`}>
                                      {step.icon}
                                  </div>
                                  <div className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-600 uppercase tracking-wide">
                                      {step.months}
                                  </div>
                              </div>
                              
                              <h3 className="font-serif font-bold text-gray-900 text-2xl mb-3">{step.title}</h3>
                              <p className="text-sm text-gray-500 leading-relaxed font-medium">{step.desc}</p>
                           </div>
                        </div>
                        
                        {/* Empty Space for alignment */}
                        <div className="hidden md:block w-[45%]"></div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>

      <AdmissionCta />
      <Testimonials />

    </div>
  );
};

export default Curriculum;
