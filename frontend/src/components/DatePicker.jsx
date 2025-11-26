import React from "react";
import { Calendar, Loader2, Sparkles } from "lucide-react";

export default function DatePicker({
  selectedDate,
  setSelectedDate,
  dateLoading,
  handleDateSelect,
  getMaxDate,
}) {
  return (
    <section id="date-picker" className="mb-12 scroll-mt-20">
      <div className="bg-linear-to-r from-gray-800 to-gray-900 rounded-xl p-8 shadow-2xl border border-gray-700">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Sparkles className="w-6 h-6 text-purple-400" />
          <h3 className="text-2xl font-bold text-center bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Time Travel Through Space
          </h3>
          <Sparkles className="w-6 h-6 text-purple-400" />
        </div>
        
        <p className="text-gray-400 text-center mb-6 max-w-2xl mx-auto">
          Choose any date from June 16, 1995 to today and discover the cosmos through NASA's daily astronomy pictures
        </p>

        <div className="flex flex-col md:flex-row gap-4 items-stretch max-w-2xl mx-auto">
          <div className="flex-1 min-w-0">
            <label className="text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Select Your Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              max={getMaxDate()}
              min="1995-06-16"
              className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white 
                       focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
                       transition-all duration-200 hover:bg-gray-700"
            />
          </div>
          
          <div className="flex items-end">
            <button
              onClick={handleDateSelect}
              disabled={!selectedDate || dateLoading}
              className="w-full md:w-auto px-8 py-3 bg-linear-to-r from-blue-600 to-purple-600 
                       hover:from-blue-700 hover:to-purple-700 
                       disabled:from-gray-600 disabled:to-gray-600 
                       disabled:cursor-not-allowed rounded-lg transition-all duration-200 
                       flex items-center justify-center gap-2 font-semibold
                       shadow-lg hover:shadow-purple-500/25 transform hover:scale-105
                       disabled:transform-none"
            >
              {dateLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Exploring...
                </>
              ) : (
                <>
                  <Calendar className="w-5 h-5" />
                  View APOD
                </>
              )}
            </button>
          </div>
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          📅 Astronomy Picture of the Day archive spans over {Math.floor((new Date() - new Date('1995-06-16')) / (1000 * 60 * 60 * 24))} days
        </div>
      </div>
    </section>
  );
}