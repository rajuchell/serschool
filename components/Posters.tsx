
import React from 'react';
import banner from "../assets/banner1.png";
import banner1 from "../assets/banner2.png";
import banner2 from "../assets/sre11.jpeg";

const Posters: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4 lg:px-8 space-y-8">

        {/* Poster 1 */}
        <div className="w-full rounded-xl overflow-hidden animate-scale">
          <img
            src={banner}
            alt="Poster 1"
            className="w-full h-64 md:h-auto object-cover rounded-xl"
          />
        </div>

        {/* Poster 2 */}
        <div className="w-full rounded-xl overflow-hidden animate-scale delay-200">
          <img
            src={banner1}
            alt="Poster 2"
            className="w-full h-64 md:h-auto object-cover rounded-xl"
          />
        </div>
         {/* Poster 2 */}
        <div className="w-full rounded-xl overflow-hidden animate-scale delay-200">
          <img
            src={banner2}
            alt="Poster 2"
            className="w-full h-64 md:h-auto object-cover rounded-xl"
          />
        </div>
        
      </div>
    </div>
  );
};

export default Posters;

