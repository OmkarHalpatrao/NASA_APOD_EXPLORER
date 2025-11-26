import React from "react";

export default function ApodGallery({ recentApods, onClick }) {
  return (
    <section id="gallery" className="scroll-mt-20">
      <h2 className="text-3xl font-bold mb-6">Recent APODs (Last 30 Days)</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recentApods.map((apod, index) => (
          <div
            key={index}
            onClick={() => onClick(apod)}
            className="bg-gray-800 rounded-lg overflow-hidden shadow-lg cursor-pointer 
                     transform transition-all duration-300 hover:scale-105 hover:shadow-2xl
                     hover:ring-2 hover:ring-purple-500"
          >
            <div className="relative h-64 bg-black">
              <img
                src={apod.url}
                alt={apod.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                <div className="p-4 w-full">
                  <h3 className="text-lg font-semibold line-clamp-2">
                    {apod.title}
                  </h3>
                  <p className="text-gray-300 text-sm mt-1">{apod.date}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}