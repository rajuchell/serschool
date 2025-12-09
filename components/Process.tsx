
import React from 'react';
import success from "../assets/success.png";
import { Layout, Lightbulb, FileText, ClipboardCheck, Award } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    {
      title: "Foundation Phase",
      subtitle: "Orientation & Baseline Tests",
      desc: "Students begin with clarity, study planning and early concept strengthening.",
      icon: <Layout className="w-5 h-5 text-secondary" />
    },
    {
      title: "Concept Building",
      subtitle: "Daily Classes & Labs",
      desc: "Strong conceptual teaching through explanations, labs and visual learning.",
      icon: <Lightbulb className="w-5 h-5 text-secondary" />
    },
    {
      title: "Monthly Evaluations",
      subtitle: "Tests & Mentor Feedback",
      desc: "Regular tests track progress and highlight areas for improvement.",
      icon: <FileText className="w-5 h-5 text-secondary" />
    },
    {
      title: "Preparatory Exams",
      subtitle: "Exam Simulation",
      desc: "Two full preparatory exams build exam stamina, confidence and problem accuracy.",
      icon: <ClipboardCheck className="w-5 h-5 text-secondary" />
    },
    {
      title: "Final Revision",
      subtitle: "Strategy + Refinement",
      desc: "High-value revision cycles and strategy sessions for maximum PU performance.",
      icon: <Award className="w-5 h-5 text-secondary" />
    }
  ];

  return (
    <div className="py-24 bg-[#F9FAFB] font-sans">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left: Content & Image */}
          <div className="lg:w-5/12 sticky top-24 animate-on-scroll">
             <span className="text-[10px] uppercase font-bold text-[#0EA5E9] tracking-[0.2em] mb-3 block">OUR WORK PROCESS</span>
             <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
               A Structured <br />
               Journey to <span className="text-[#0EA5E9]">Success</span>
             </h2>
             <p className="text-gray-500 text-base mb-10 leading-relaxed">
               Every student follows a clear academic path designed for PU Board mastery.
             </p>
             <div className="rounded-2xl overflow-hidden shadow-2xl h-[450px] lg:h-[550px] border-4 border-white animate-scale delay-200">
               <img src= {success}
               alt="Students studying" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
             </div>
          </div>

          {/* Right: Steps */}
          <div className="lg:w-7/12 flex flex-col justify-center space-y-6 mt-8">
            {steps.map((step, idx) => (
              <div key={idx} className={`bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-lg transition-all flex gap-6 items-start group animate-on-scroll delay-${(idx+1)*100}`}>
                 <div className="mt-1 w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0EA5E9] transition-colors flex items-center justify-center shrink-0 group-hover:scale-110 transform duration-300">
                    {React.cloneElement(step.icon as React.ReactElement<any>, { className: "w-6 h-6 text-[#0EA5E9] group-hover:text-white transition-colors" })}
                 </div>
                 <div>
                    <h3 className="font-serif font-bold text-xl text-gray-900 mb-1">{step.title}</h3>
                    <h4 className="text-xs font-bold text-[#0EA5E9] uppercase mb-3 tracking-wide">{step.subtitle}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                 </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Process;
