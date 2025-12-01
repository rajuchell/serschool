import React from 'react';
import { 
  ArrowRight, 
  Monitor, 
  FlaskConical, 
  Library, 
  Laptop, 
  Cctv, 
  Armchair, 
  Clock, 
  Shirt, 
  Smartphone, 
  Users, 
  CheckCircle,
  Search
} from 'lucide-react';
import Testimonials from './Testimonials';
import AdmissionCta from './AdmissionCta';

const CampusLife: React.FC = () => {
  const facilities = [
    { title: "Digital Classrooms", desc: "Smart boards & structured seating for enhanced learning experience", icon: <Monitor className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1577896337349-c1731d59846f?auto=format&fit=crop&q=80&w=600" },
    { title: "Science Laboratories", desc: "Modern equipment for physics, chemistry & biology experiments", icon: <FlaskConical className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600" },
    { title: "Library & Reading Hall", desc: "Quiet, resource-rich space for focused study and research", icon: <Library className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600" },
    { title: "Computer Labs", desc: "ICT-enabled research & project learning facilities", icon: <Laptop className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600" },
    { title: "CCTV & Safety", desc: "24x7 surveillance ensuring clean and safe campus environment", icon: <Cctv className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1504384308090-c54be3852f92?auto=format&fit=crop&q=80&w=600" },
    { title: "Study Zones", desc: "Peaceful spots designed for after-class work and reflection", icon: <Armchair className="w-6 h-6" />, img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600" },
  ];

  const moments = [
    { title: "Classroom Teaching", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600" },
    { title: "Science Lab Practical", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600" },
    { title: "Library Reading Session", img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=600" },
    { title: "Campus Discipline", img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600" },
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1427504746696-ea5abc71a380?auto=format&fit=crop&q=80&w=600"
  ];

  return (
    <div className="bg-white font-sans animate-in fade-in duration-700">
      
      {/* 1. Hero Section - Updated to match screenshot with building background and specific grid */}
      <div className="relative py-20 lg:py-28 overflow-hidden">
         {/* Background Image */}
         <div className="absolute inset-0 z-0">
             <img 
               src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=2000" // Building Facade
               alt="Campus Building" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
         </div>

         <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
             <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 drop-shadow-xl tracking-wide animate-on-scroll">
                Campus Life at SRE
             </h1>
             <p className="text-white/90 text-lg md:text-xl mb-16 max-w-2xl mx-auto drop-shadow-lg font-medium animate-on-scroll delay-100">
                A safe, disciplined and academically charged environment
             </p>

             {/* Asymmetric Image Grid */}
             <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 max-w-7xl mx-auto items-center">
                 {/* Large Entrance Image - Dominant */}
                 <div className="lg:col-span-3 h-80 lg:h-[450px] rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white/20 hover:border-white/40 transition-all duration-500 group animate-scale delay-200">
                    <img 
                      src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1200" 
                      alt="Entrance" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                    />
                 </div>
                 
                 {/* Smaller Side Images */}
                 <div className="lg:col-span-1 h-64 lg:h-72 rounded-3xl overflow-hidden shadow-xl border-[4px] border-white/20 hover:border-white/40 transition-all duration-500 group animate-scale delay-300">
                    <img 
                      src="https://images.unsplash.com/photo-1507842217343-583bb7260b66?auto=format&fit=crop&q=80&w=600" 
                      alt="Library" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                    />
                 </div>
                 
                 <div className="lg:col-span-1 h-64 lg:h-72 rounded-3xl overflow-hidden shadow-xl border-[4px] border-white/20 hover:border-white/40 transition-all duration-500 group animate-scale delay-400">
                    <img 
                      src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600" 
                      alt="Lab" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                    />
                 </div>
             </div>
         </div>
      </div>

      {/* 2. Focused Learning Section */}
      <div className="py-20 bg-white">
         <div className="container mx-auto px-4 lg:px-8">
             <div className="flex flex-col lg:flex-row gap-16 items-center">
                 {/* Image Collage Left */}
                 <div className="w-full lg:w-1/2 relative animate-on-scroll">
                     <div className="w-full h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl group">
                         <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800" alt="Campus Life" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                     </div>
                     <div className="absolute -bottom-10 -right-4 w-48 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-lg hidden md:block animate-on-scroll delay-200">
                         <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=400" alt="Detail" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                     </div>
                 </div>

                 {/* Text Content */}
                 <div className="w-full lg:w-1/2 animate-on-scroll delay-300">
                     <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                         A Campus Built for <span className="text-[#0EA5E9]">Focused Learning</span>
                     </h2>
                     <h4 className="text-lg font-bold text-gray-700 mb-4">Where discipline and comfort come together</h4>
                     <p className="text-gray-600 text-lg leading-relaxed mb-6">
                         SRE offers a well-structured campus designed to support concentration, safety and long-term academic growth. Every classroom, corridor and facility reflects clarity, order and a calm learning environment that nurtures academic excellence and personal development.
                     </p>
                 </div>
             </div>
         </div>
      </div>

      {/* 3. Campus in Motion */}
      <div className="py-20 bg-gray-50">
         <div className="container mx-auto px-4 lg:px-8">
             <div className="text-center mb-12 animate-on-scroll">
                 <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                     Campus in <span className="text-[#0EA5E9]">Motion</span>
                 </h2>
                 <p className="text-gray-500 text-lg">Real moments from everyday student life</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                 {moments.map((item, idx) => (
                     <div key={idx} className={`bg-white p-3 rounded-2xl shadow-sm hover:shadow-lg transition-all animate-on-scroll delay-${(idx+1)*100}`}>
                         <div className="h-64 rounded-xl overflow-hidden mb-4">
                             <img src={item.img} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                         </div>
                         <p className="text-center font-bold text-gray-800 pb-2">{item.title}</p>
                     </div>
                 ))}
             </div>
         </div>
      </div>

      {/* 4. Facilities */}
      <div className="py-24 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
              <div className="text-center mb-16 animate-on-scroll">
                   <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Facilities That <span className="text-[#0EA5E9]">Support Success</span></h2>
                   <p className="text-gray-500 text-lg">Every SRE space is designed for focus and growth</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                  {facilities.map((item, idx) => (
                      <div key={idx} className={`bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col animate-on-scroll delay-${(idx % 3) * 100}`}>
                          <div className="h-56 overflow-hidden relative">
                             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10"></div>
                             <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                          <div className="p-6 flex-grow relative">
                              <div className="absolute -top-8 right-6 w-12 h-12 bg-[#0EA5E9] rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                                  {item.icon}
                              </div>
                              <h3 className="font-serif font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                          </div>
                      </div>
                  ))}
              </div>
              
              <div className="flex justify-center animate-scale delay-300">
                 <button 
                    onClick={() => window.dispatchEvent(new CustomEvent('navigateTo', { detail: 'contact' }))}
                    className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold py-3 pl-8 pr-2 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-100 group uppercase tracking-wide text-sm hover:-translate-y-1"
                 >
                    <span>Admission Open</span>
                    <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <ArrowRight className="w-5 h-5 text-[#E11D48]" />
                    </div>
                 </button>
              </div>
          </div>
       </div>

       {/* 5. Activities & Engagement */}
       <div className="py-24 bg-gray-50">
           <div className="container mx-auto px-4 lg:px-8">
               <div className="text-center mb-12 animate-on-scroll">
                   <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                       Activities & <span className="text-[#0EA5E9]">Engagement</span>
                   </h2>
                   <p className="text-gray-500 text-lg">Growth beyond the classroom</p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {[1,2,3,4,5,6].map((i) => (
                       <div key={i} className={`h-64 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow animate-scale delay-${(i % 3)*100}`}>
                           <img src={`https://picsum.photos/600/400?random=${30+i}`} alt="Activity" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                       </div>
                   ))}
               </div>
           </div>
       </div>

       {/* 6. Discipline */}
       <div className="py-24 bg-white">
           <div className="container mx-auto px-4 lg:px-8">
               <div className="text-center mb-16 animate-on-scroll">
                   <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                       Discipline That <span className="text-[#0EA5E9]">Builds Character</span>
                   </h2>
                   <p className="text-gray-500 text-lg">A system that cultivates responsibility and respect</p>
               </div>

               <div className="flex flex-col lg:flex-row gap-12 items-center">
                   {/* Left Image */}
                   <div className="w-full lg:w-5/12 animate-on-scroll delay-200">
                       <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px] hover:shadow-blue-200/50 transition-shadow">
                           <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800" alt="Discipline" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                       </div>
                   </div>

                   {/* Right Grid */}
                   <div className="w-full lg:w-7/12">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                           {[
                             { icon: <Shirt className="w-8 h-8" />, title: "Strict Uniform Policy", desc: "Professional appearance standards maintained", color: "bg-[#E0F2FE]", text: "text-[#0EA5E9]" },
                             { icon: <Smartphone className="w-8 h-8" />, title: "Mobile-Free Campus", desc: "Distraction-free learning environment", color: "bg-[#FFF1F2]", text: "text-[#E11D48]" },
                             { icon: <CheckCircle className="w-8 h-8" />, title: "Daily Attendance", desc: "Regular monitoring and tracking system", color: "bg-[#E0F2FE]", text: "text-[#0EA5E9]" },
                             { icon: <Users className="w-8 h-8" />, title: "Respect Guidelines", desc: "Mutual respect and positive behavior", color: "bg-[#E0F2FE]", text: "text-[#0EA5E9]" }
                           ].map((item, idx) => (
                             <div key={idx} className={`bg-gray-50 p-8 rounded-3xl border border-gray-100 flex flex-col items-center text-center hover:border-blue-200 transition-all hover:-translate-y-1 shadow-sm hover:shadow-md animate-on-scroll delay-${(idx+1)*100}`}>
                               <div className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center ${item.text} mb-4 transform hover:rotate-12 transition-transform`}>
                                   {item.icon}
                               </div>
                               <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                               <p className="text-sm text-gray-500">{item.desc}</p>
                           </div>
                           ))}
                       </div>
                   </div>
               </div>
           </div>
       </div>

       {/* 7. A Day in the Life */}
       <div className="py-24 bg-white border-t border-gray-50">
           <div className="container mx-auto px-4 lg:px-8">
               <div className="flex flex-col lg:flex-row gap-16 items-center">
                   <div className="w-full lg:w-1/2 order-2 lg:order-1 animate-on-scroll">
                       <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                           A Day in the <span className="text-[#0EA5E9]">Life at SRE</span>
                       </h2>
                       <h4 className="text-lg font-bold text-gray-600 mb-6">Structured, engaging and academically driven</h4>
                       <p className="text-gray-600 text-lg leading-relaxed mb-6">
                           Students begin with attendance checks and morning instructions, followed by concept-based classes, practice sessions, lab work, and doubt clearing.
                       </p>
                       <p className="text-gray-600 text-lg leading-relaxed">
                           Evenings include quiet study, mentoring and progress tracking to ensure comprehensive academic development.
                       </p>
                   </div>
                   <div className="w-full lg:w-1/2 order-1 lg:order-2 animate-on-scroll delay-200">
                       <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[400px]">
                           <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b955?auto=format&fit=crop&q=80&w=1000" alt="Day in Life" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                       </div>
                   </div>
               </div>
           </div>
       </div>

       {/* 8. Gallery */}
       <div className="py-24 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
             <div className="text-center mb-12 animate-on-scroll">
                 <h2 className="text-4xl font-serif font-bold text-gray-900 mb-2">See Our <span className="text-[#0EA5E9]">Gallery</span></h2>
                 <p className="text-gray-500 text-lg">Explore moments that define SRE</p>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                 {galleryImages.map((src, i) => (
                    <div key={i} className={`rounded-xl overflow-hidden h-48 md:h-64 shadow-md group relative animate-scale delay-${(i % 4)*100}`}>
                        <img 
                           src={src} 
                           alt="Gallery" 
                           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                        <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                            <Search className="w-4 h-4 text-white" />
                        </div>
                    </div>
                 ))}
             </div>

             <div className="flex justify-center animate-scale delay-300">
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

export default CampusLife;