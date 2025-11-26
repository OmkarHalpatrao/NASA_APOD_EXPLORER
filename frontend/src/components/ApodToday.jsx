import React from "react";
import { Download } from "lucide-react";

export default function ApodToday({ todayApod, handleDownload }) {
  if (!todayApod) return null;

  return (
    <section className="mb-16 flex flex-col p-2 items-center">
  <h2 className="text-3xl font-bold mb-8 text-center">
    Today's Astronomy Picture from NASA
  </h2>

 
  <div className="rounded-lg shadow-xl w-full max-w-[1100px] overflow-hidden">

    {/* Title */}
    <h2 className="text-2xl font-semibold px-4 sm:px-6 pt-6 text-gray-200 text-center">
  {todayApod.title}
</h2>

    {/* Image */}
<div className="flex justify-center mt-4">
  <div className="relative w-full max-w-[700px] h-[300px] sm:h-[400px] md:h-[450px] lg:h-[400px] bg-black rounded-md overflow-hidden">
    <img
      src={todayApod.url}
      alt={todayApod.title}
      className="w-full h-full object-cover"
    />
  </div>
</div>



    {/* Content */}
    <div className="px-4 sm:px-6 py-6 text-gray-300">

      {todayApod.copyright && (
        <p className="text-gray-400 text-sm mb-1">
          Image Credit: {todayApod.copyright}
        </p>
      )}

      <p className="text-gray-500 text-sm mb-5">{todayApod.date}</p>

      <p className="leading-relaxed mb-6 text-justify max-w-3xl mx-auto whitespace-pre-line">
        {todayApod.explanation}
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
  <button
    onClick={() => handleDownload(todayApod.url, todayApod.title)}
    className="flex items-center justify-center gap-2 
               bg-linear-to-r from-blue-900 to-purple-900 
               hover:from-purple-900 hover:to-blue-800 
               px-4 py-2 rounded-lg transition-transform duration-200
               w-full sm:w-auto"
  >
    <Download className="w-4 h-4" />
    Download Image
  </button>
</div>


    </div>
  </div>
</section>

  );
}
