
import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "SRE’s structured teaching and regular tests helped me understand my strengths and improve every month",
      author: "Kathy S.",
      role: "Parent"
    },
    {
      quote: "The mentors guided me personally, and the discipline here completely changed my study habits.",
      author: "Eliza D.",
      role: "Student"
    },
    {
      quote: "The academic system at SRE gave my child confidence, clarity and consistent performance.",
      author: "Rashmi P.",
      role: "Parent"
    },
    // Duplicates for seamless scrolling loop
    {
      quote: "SRE’s structured teaching and regular tests helped me understand my strengths and improve every month",
      author: "Kathy S.",
      role: "Parent"
    },
    {
      quote: "The mentors guided me personally, and the discipline here completely changed my study habits.",
      author: "Eliza D.",
      role: "Student"
    },
    {
      quote: "The academic system at SRE gave my child confidence, clarity and consistent performance.",
      author: "Rashmi P.",
      role: "Parent"
    }
  ];

  return (
    <div className="py-24 bg-white font-sans overflow-hidden">
        {/* CSS for marquee animation */}
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}</style>

      <div className="container mx-auto px-4 lg:px-8 mb-16 text-center">
         <div className="flex justify-center items-center gap-2 mb-4">
             {/* Icon */}
             <div className="text-[#3B82F6]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                     <path d="M12 2L14.5 9H21.5L16 13.5L18 20.5L12 16L6 20.5L8 13.5L2.5 9H9.5L12 2Z" fill="currentColor" opacity="0.5"/>
                     <path d="M16 18L18 12L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                     <circle cx="12" cy="6" r="2" fill="currentColor" />
                     <path d="M12 9L10 14L7 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
             </div>
             <span className="text-[11px] font-bold text-[#6366F1] tracking-widest uppercase font-sans">TESTIMONIAL</span>
         </div>
         
         <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
           Creating A Community Of <span className="text-[#0EA5E9]">Life-Long</span>
           <br />
           <span className="text-[#0EA5E9]">Learners</span>
         </h2>
      </div>

      <div className="w-full relative">
        <div className="flex w-max gap-8 animate-marquee px-4">
           {testimonials.map((t, idx) => (
             <div key={idx} className="w-[320px] md:w-[400px] h-full bg-white rounded-2xl border border-blue-900/10 p-8 pt-10 relative flex-shrink-0 flex flex-col select-none hover:shadow-lg transition-shadow duration-300">
                 {/* Quote Mark overlapping the top border */}
                 <div className="absolute -top-5 left-8 bg-white px-2">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="#CBD5E1">
                       <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                    </svg>
                 </div>

                 <p className="text-gray-600 font-medium text-sm md:text-base leading-relaxed mb-8">
                   “{t.quote}”
                 </p>
                 
                 <div className="mt-auto">
                    <p className="text-gray-900 font-bold text-base">
                      – {t.author}, <span className="font-normal text-gray-500">{t.role}</span>
                    </p>
                 </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
