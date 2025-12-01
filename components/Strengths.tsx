
import React from 'react';
import { ClipboardList, UserCheck, BrainCircuit, ShieldCheck, Plus, ArrowRight } from 'lucide-react';

const Strengths: React.FC = () => {
  return (
    <div className="bg-white py-16 lg:py-24 relative overflow-hidden font-sans">
        {/* Background Map - Abstract World Map Watermark */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.04] pointer-events-none select-none">
             <img 
               src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg" 
               alt="World Map" 
               className="w-[110%] h-auto object-cover"
             />
        </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20 animate-on-scroll">
           <div className="flex justify-center items-center gap-2 mb-3">
               {/* Small Logo Icon */}
               <div className="text-[#0EA5E9]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L14.5 9H21.5L16 13.5L18 20.5L12 16L6 20.5L8 13.5L2.5 9H9.5L12 2Z" fill="currentColor" opacity="0.5"/>
                      <path d="M16 18L18 12L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="12" cy="6" r="2" fill="currentColor" />
                      <path d="M12 9L10 14L7 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
               </div>
               <span className="text-[10px] sm:text-xs font-medium text-[#0EA5E9] tracking-widest uppercase">
                 OUR STRENGTHS
               </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            What Makes <span className="text-[#0EA5E9]">SRE Different</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto">
            A high-performance system built to transform effort into real results.
          </p>
        </div>

        {/* Visual Composition - Centered Cluster */}
        <div className="relative mb-24 max-w-6xl mx-auto flex flex-col md:flex-row justify-center items-center md:items-end h-auto md:h-[550px] pt-12">
            
            {/* Left Image (Purple) */}
            <div className="relative order-2 md:order-1 transform translate-y-0 md:translate-y-[-40px] z-10 animate-scale delay-200">
               <div className="w-56 h-[340px] md:w-[240px] md:h-[380px] rounded-[100px] overflow-hidden bg-[#E9D5FF] shadow-lg border-4 border-white mx-auto">
                  <img 
                     src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400" 
                     alt="Female Student" 
                     className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-700" 
                 />
               </div>
            </div>

            {/* Center Image (Blue) */}
            <div className="relative order-1 md:order-2 z-20 mx-0 md:-mx-12 mb-8 md:mb-0 animate-scale">
                 {/* Floating Badge - Top Left */}
                 <div className="absolute top-[10%] -left-[10%] md:-left-[20%] bg-white p-3 md:p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center gap-4 z-50 animate-in fade-in slide-in-from-bottom-4 duration-700 min-w-[220px]">
                     <div className="flex -space-x-2 shrink-0">
                         {[1,2,3].map(i => (
                             <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                                 <img src={`https://randomuser.me/api/portraits/thumb/men/${20+i}.jpg`} alt="Avatar" className="w-full h-full object-cover" />
                             </div>
                         ))}
                         <div className="w-9 h-9 rounded-full border-2 border-white bg-[#1E3A8A] text-white flex items-center justify-center">
                            <Plus className="w-4 h-4" />
                         </div>
                    </div>
                    <div>
                        <div className="text-[#0EA5E9] font-bold text-base leading-none">2k+</div>
                        <div className="text-[11px] font-semibold text-gray-800 leading-tight mt-1">PU Aspirants Guided</div>
                    </div>
                </div>

                {/* Main Blue Oval */}
                <div className="w-72 h-[450px] md:w-[340px] md:h-[500px] rounded-[160px] overflow-hidden bg-[#1E40AF] border-[6px] border-white shadow-2xl relative group">
                     <div className="absolute inset-0 bg-gradient-to-b from-blue-700 to-blue-900"></div>
                     <img 
                        src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=600" 
                        alt="Male Student" 
                        className="w-full h-full object-cover object-top pt-8 relative z-10 transform group-hover:scale-105 transition-transform duration-700"
                    />
                </div>
            </div>

            {/* Right Image (Purple) */}
            <div className="relative order-3 transform translate-y-0 md:translate-y-[-40px] z-10 animate-scale delay-200">
               <div className="w-56 h-[340px] md:w-[240px] md:h-[380px] rounded-[100px] overflow-hidden bg-[#E9D5FF] shadow-lg border-4 border-white mx-auto">
                   <img 
                     src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400" 
                     alt="Female Student" 
                     className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-700" 
                   />
               </div>

                {/* Floating Badge - Bottom Right */}
                <div className="absolute bottom-8 -right-4 md:-right-12 bg-white py-3 px-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] z-50 text-left min-w-[160px] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                    <div className="text-[#E11D48] font-bold text-2xl leading-none mb-1">5.8k</div>
                    <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Academic Milestones</div>
               </div>
            </div>

        </div>

        {/* Blue Info Bar */}
        <div className="bg-[#0EA5E9] rounded-2xl md:rounded-[2.5rem] py-10 px-6 md:px-12 shadow-xl relative z-30 max-w-6xl mx-auto mt-12 md:mt-0 animate-on-scroll">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Item 1 */}
                <div className="flex items-center gap-4 group">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm text-gray-800 group-hover:scale-110 transition-transform">
                        <ClipboardList className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <div>
                        <h4 className="text-white font-serif font-bold text-base mb-1 leading-tight">Get Disciplined Learning</h4>
                        <p className="text-white/80 text-[11px] font-medium tracking-wide">A Routine That Builds Toppers.</p>
                    </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-center gap-4 group">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm text-gray-800 group-hover:scale-110 transition-transform">
                        <UserCheck className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <div>
                        <h4 className="text-white font-serif font-bold text-base mb-1 leading-tight">High-Quality Teaching</h4>
                        <p className="text-white/80 text-[11px] font-medium tracking-wide">Expert Faculty Support.</p>
                    </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-center gap-4 group">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm text-gray-800 group-hover:scale-110 transition-transform">
                        <BrainCircuit className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <div>
                        <h4 className="text-white font-serif font-bold text-base mb-1 leading-tight">Continuous Improvement</h4>
                        <p className="text-white/80 text-[11px] font-medium tracking-wide">Track Progress Monthly.</p>
                    </div>
                </div>

                {/* Item 4 */}
                <div className="flex items-center gap-4 group">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm text-gray-800 group-hover:scale-110 transition-transform">
                        <ShieldCheck className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <div>
                        <h4 className="text-white font-serif font-bold text-base mb-1 leading-tight">Safe Campus</h4>
                        <p className="text-white/80 text-[11px] font-medium tracking-wide">Secure Environment.</p>
                    </div>
                </div>

            </div>
        </div>

      </div>
    </div>
  );
};

export default Strengths;
