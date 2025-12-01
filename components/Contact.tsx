import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  CalendarDays,
  User 
} from 'lucide-react';
import Testimonials from './Testimonials';
import AdmissionCta from './AdmissionCta';

const Contact: React.FC = () => {
  const contactCards = [
    {
      title: "Our Address",
      info: "Basaveshwar Nagar, Near Vijayapur Cross, Behind Sofi Multispeciality Hospital, Jewargi – 585310",
      icon: <MapPin className="w-6 h-6 text-[#0EA5E9]" />,
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Phone Numbers",
      info: "+91 99724 92401\n+91 96635 02271",
      icon: <Phone className="w-6 h-6 text-[#0EA5E9]" />,
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Email Address",
      info: "srecollege@gmail.com",
      icon: <Mail className="w-6 h-6 text-[#0EA5E9]" />,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="bg-white font-sans animate-in fade-in duration-700">
      
      {/* 1. Hero Section */}
      <div className="relative py-24 lg:py-32 bg-black overflow-hidden">
         {/* Background Elements */}
         <div className="absolute top-10 left-10 w-32 h-32 border border-white/10 rounded-full animate-pulse"></div>
         <div className="absolute bottom-10 right-10 w-48 h-48 border border-white/10 rounded-full animate-pulse animation-delay-2000"></div>
         
         <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
             <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 animate-on-scroll">
                Contact SRE Independent PU College
             </h1>
             <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed animate-on-scroll delay-100">
                Reach our admissions team for stream guidance, counselling and visit bookings. We're here to help you make the right academic choice.
             </p>
         </div>
      </div>

      {/* 2. Get In Touch Cards */}
      <div className="py-20 bg-gray-50">
         <div className="container mx-auto px-4 lg:px-8">
             <div className="text-center mb-16 animate-on-scroll">
                 <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                    Get in <span className="text-[#0EA5E9]">Touch</span> With Us
                 </h2>
                 <p className="text-gray-500 text-lg">Find all the information you need to connect with our admissions team and visit our campus.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {contactCards.map((card, idx) => (
                    <div key={idx} className={`bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-gray-100 hover:-translate-y-2 animate-on-scroll delay-${(idx+1)*100}`}>
                        {/* Image Top */}
                        <div className="h-48 overflow-hidden relative">
                           <img src={card.image} alt={card.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                           <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                        </div>
                        
                        {/* Content */}
                        <div className="p-8 pt-10 relative">
                            {/* Floating Icon */}
                            <div className="absolute -top-8 left-8 w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center border border-gray-50 group-hover:scale-110 transition-transform">
                                {card.icon}
                            </div>

                            <h3 className="font-serif font-bold text-xl text-gray-900 mb-3">{card.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed whitespace-pre-line">{card.info}</p>
                        </div>
                    </div>
                 ))}
             </div>
         </div>
      </div>

      {/* 3. Admissions Seat Tracker */}
      <div className="py-24 bg-white">
         <div className="container mx-auto px-4 lg:px-8">
             <div className="text-center mb-12 animate-on-scroll">
                 <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-2">
                    Admissions <span className="text-[#0EA5E9]">2025–26</span> Now Open
                 </h2>
                 <p className="text-gray-500">Seats for Science, Commerce & Arts are filling fast</p>
             </div>

             <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 flex flex-col lg:flex-row max-w-5xl mx-auto animate-scale delay-200">
                 {/* Left: Tracker */}
                 <div className="w-full lg:w-1/2 p-8 md:p-12 bg-white">
                     <div className="flex justify-between items-center mb-8">
                        <h3 className="font-serif font-bold text-2xl text-gray-900">Seat Tracker</h3>
                        <span className="bg-pink-100 text-[#E11D48] text-xs font-bold px-3 py-1.5 rounded-full animate-pulse">
                           Hurry — Limited Availability
                        </span>
                     </div>

                     <div className="space-y-6 mb-10">
                        {[
                           { stream: "Science Stream", seats: "14 Seats Left", color: "bg-[#E11D48]" },
                           { stream: "Commerce Stream", seats: "21 Seats Left", color: "bg-[#0EA5E9]" },
                           { stream: "Arts Stream", seats: "11 Seats Left", color: "bg-[#8B5CF6]" }
                        ].map((item, i) => (
                           <div key={i} className="bg-gray-50 p-4 rounded-xl flex items-center justify-between group hover:bg-gray-100 transition-colors cursor-default">
                               <div className="flex items-center gap-3">
                                   <div className={`w-3 h-3 rounded-full ${item.color} group-hover:scale-125 transition-transform`}></div>
                                   <span className="font-bold text-gray-800">{item.stream}</span>
                               </div>
                               <span className="font-bold text-[#E11D48] text-sm">{item.seats}</span>
                           </div>
                        ))}
                     </div>

                     <button className="w-full bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold py-4 rounded-xl transition-all flex items-center justify-between px-6 shadow-lg shadow-pink-100 group transform hover:-translate-y-1">
                        <span>Apply Now - Secure Your Seat</span>
                        <div className="bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition-colors">
                           <ArrowRight className="w-5 h-5" />
                        </div>
                     </button>
                 </div>

                 {/* Right: Image */}
                 <div className="w-full lg:w-1/2 relative min-h-[300px] lg:min-h-full">
                     <img 
                       src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" 
                       alt="Students Counselling" 
                       className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                     />
                 </div>
             </div>
         </div>
      </div>

      {/* 4. Contact Form */}
      <div className="py-20 bg-[#F9FAFB]">
         <div className="container mx-auto px-4 lg:px-8">
             <div className="text-center mb-12 animate-on-scroll">
                 <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-2">
                    Get in <span className="text-[#0EA5E9]">Touch</span> With Us
                 </h2>
                 <p className="text-gray-500">Our admissions team will respond within 24 hours</p>
             </div>

             <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto items-stretch">
                 {/* Form */}
                 <div className="w-full lg:w-1/2 bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-gray-100 animate-on-scroll delay-200">
                     <form className="space-y-6">
                        <div className="space-y-2">
                           <label className="text-sm font-bold text-gray-800 ml-1">Full Name</label>
                           <input type="text" placeholder="Enter your full name" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all shadow-sm focus:shadow-md" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-sm font-bold text-gray-800 ml-1">Phone Number</label>
                           <input type="tel" placeholder="Enter your phone number" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all shadow-sm focus:shadow-md" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-sm font-bold text-gray-800 ml-1">Email Address</label>
                           <input type="email" placeholder="Enter your email address" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all shadow-sm focus:shadow-md" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-sm font-bold text-gray-800 ml-1">Preferred Stream</label>
                           <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all appearance-none text-gray-500 shadow-sm focus:shadow-md">
                              <option>Select your preferred stream</option>
                              <option>Science (PCMB/PCMC)</option>
                              <option>Commerce (HEBA/CEBA)</option>
                              <option>Arts (HEPS/HESP)</option>
                           </select>
                        </div>
                        <div className="space-y-2">
                           <label className="text-sm font-bold text-gray-800 ml-1">Message</label>
                           <textarea rows={3} placeholder="Tell us about your academic goals and any questions you have" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all shadow-sm focus:shadow-md"></textarea>
                        </div>
                        
                        <div className="pt-2">
                           <button className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold py-3.5 px-8 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-100 group w-full sm:w-auto justify-center hover:-translate-y-1">
                              <span>Send Message</span>
                              <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center group-hover:scale-105 transition-transform">
                                 <ArrowRight className="w-4 h-4 text-[#E11D48]" />
                              </div>
                           </button>
                        </div>
                     </form>
                 </div>

                 {/* Image */}
                 <div className="w-full lg:w-1/2 animate-on-scroll delay-300">
                    <div className="h-full rounded-[2.5rem] overflow-hidden shadow-2xl relative min-h-[400px]">
                       <img 
                          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                          alt="Counsellor" 
                          className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                       />
                    </div>
                 </div>
             </div>
         </div>
      </div>

      {/* 5. Visit Our Campus */}
      <div className="py-24 bg-white">
         <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
             <div className="flex flex-col lg:flex-row gap-16 items-center">
                 {/* Image Left */}
                 <div className="w-full lg:w-1/2 animate-on-scroll">
                    <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[450px] group border-[8px] border-white bg-gray-100">
                        <img 
                           src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800" 
                           alt="Campus Building" 
                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold text-[#0EA5E9] shadow-md flex items-center gap-2 animate-bounce">
                            <Clock className="w-4 h-4" /> Open 9 AM - 5 PM
                        </div>
                    </div>
                 </div>

                 {/* Content Right */}
                 <div className="w-full lg:w-1/2 animate-on-scroll delay-200">
                     <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                        Visit Our <span className="text-[#0EA5E9]">Campus</span>
                     </h2>
                     <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                        Schedule a guided tour of our classrooms, labs and learning spaces to experience the SRE environment firsthand.
                     </p>
                     
                     <ul className="space-y-4 mb-10">
                        {[
                           "Walk-in visits allowed 9 AM – 5 PM",
                           "Book appointment through contact form",
                           "Meet faculty and view classrooms",
                           "See labs, library and study zones"
                        ].map((item, i) => (
                           <li key={i} className="flex items-center gap-4 group">
                              <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[#0EA5E9] group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors">
                                 <CheckCircle2 className="w-3.5 h-3.5" />
                              </div>
                              <span className="text-gray-700 font-medium">{item}</span>
                           </li>
                        ))}
                     </ul>

                     <button className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold py-3.5 px-8 rounded-full transition-all flex items-center gap-4 shadow-lg shadow-pink-100 group hover:-translate-y-1">
                        <span>Book a Campus Visit</span>
                        <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center group-hover:scale-105 transition-transform">
                           <ArrowRight className="w-4 h-4 text-[#E11D48]" />
                        </div>
                     </button>
                 </div>
             </div>
         </div>
      </div>

      {/* 6. Map Section */}
      <div className="py-20 bg-gray-50">
         <div className="container mx-auto px-4 lg:px-8">
             <div className="text-center mb-12 animate-on-scroll">
                 <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-2">
                    Find <span className="text-[#0EA5E9]">Us</span> Easily
                 </h2>
                 <p className="text-gray-500">Located at the center of Jewargi for easy access</p>
             </div>

             <div className="relative rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white h-[400px] w-full max-w-6xl mx-auto bg-gray-200 animate-scale delay-200">
                 {/* Map Placeholder */}
                 <img 
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1600" 
                    alt="Map Location" 
                    className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
                 />
                 
                 {/* Location Card Overlay */}
                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-2xl flex items-center gap-4 max-w-sm w-full animate-bounce">
                     <div className="w-12 h-12 bg-[#0EA5E9] rounded-xl flex items-center justify-center text-white shrink-0">
                        <MapPin className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="font-bold text-gray-900 text-lg">SRE Independent PU College</h4>
                        <p className="text-xs text-gray-500">Jewargi, Karnataka 585310</p>
                     </div>
                 </div>
             </div>
             
             {/* Wide Image Below Map */}
             <div className="mt-8 rounded-[2rem] overflow-hidden h-64 shadow-lg max-w-6xl mx-auto animate-on-scroll delay-300">
                 <img 
                    src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1600" 
                    alt="Campus Wide" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                 />
             </div>
         </div>
      </div>

      <Testimonials />
      
      <AdmissionCta />

    </div>
  );
};

export default Contact;