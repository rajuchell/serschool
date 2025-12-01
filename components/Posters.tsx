
import React from 'react';

const Posters: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4 lg:px-8 space-y-8">
        {/* Placeholder for Poster 1 */}
        <div className="w-full bg-yellow-50 border-4 border-dashed border-yellow-200 rounded-xl h-64 md:h-96 flex flex-col items-center justify-center text-yellow-800 p-8 text-center animate-scale">
          <p className="font-bold text-xl mb-2">Poster Area 1</p>
          <p className="text-sm opacity-70">(Replace with independent PU college poster)</p>
          {/* Simulating content from image */}
          <div className="mt-4 flex gap-4 opacity-50">
             <div className="w-20 h-20 bg-yellow-200 rounded-full"></div>
             <div className="w-20 h-20 bg-yellow-200 rounded-full"></div>
             <div className="w-20 h-20 bg-yellow-200 rounded-full"></div>
          </div>
        </div>

        {/* Placeholder for Poster 2 */}
        <div className="w-full bg-red-50 border-4 border-dashed border-red-200 rounded-xl h-64 md:h-96 flex flex-col items-center justify-center text-red-800 p-8 text-center animate-scale delay-200">
          <p className="font-bold text-xl mb-2">Poster Area 2</p>
          <p className="text-sm opacity-70">(Replace with college admission banner)</p>
        </div>
      </div>
    </div>
  );
};

export default Posters;
