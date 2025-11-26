import React from "react";
import { X, Download } from "lucide-react";

export default function ApodModal({ selectedApod, close, handleDownload }) {
  if (!selectedApod) return null;

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-left">{selectedApod.title}</h2>
          <button
            onClick={close}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          {/* Image  */}
          <div className="relative w-full rounded-lg overflow-hidden mb-4">
            <img
              src={selectedApod.url}
              alt={selectedApod.title}
              className="w-full h-auto object-contain rounded-md"
            />
          </div>

          {/* Date & Credit */}
          <div className="flex flex-col sm:flex-row justify-between text-gray-400 text-sm mb-4">
            <span>{selectedApod.date}</span>
            {selectedApod.copyright && <span className="sm:text-right"><b>Copyright :</b> {selectedApod.copyright}</span>}
          </div>

          {/* Description */}
          <p className="text-gray-300 text-justify max-w-3xl mx-auto leading-relaxed mb-6 whitespace-pre-line">
            {selectedApod.explanation}
          </p>

          {/* Download Button */}
          <div className="flex justify-center">
            <button
              onClick={() => handleDownload(selectedApod.url, selectedApod.title)}
              className="flex items-center justify-center gap-2 
                         bg-gradient-to-r from-blue-900 to-purple-900 
                         hover:from-purple-900 hover:to-blue-800 
                         px-6 py-3 rounded-lg transition-transform duration-200
                         w-full sm:w-auto"
            >
              <Download className="w-5 h-5" />
              Download Image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
