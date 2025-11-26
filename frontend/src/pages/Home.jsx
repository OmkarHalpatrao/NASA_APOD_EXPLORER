import React, { useState, useEffect } from "react";
import { Loader2, Calendar, Grid3x3 } from "lucide-react";

import ApodToday from "../components/ApodToday";
import ApodGallery from "../components/ApodGallery";
import ApodModal from "../components/ApodModal";
import DatePicker from "../components/DatePicker";

export default function Home() {
  const [todayApod, setTodayApod] = useState(null);
  const [recentApods, setRecentApods] = useState([]);
  const [selectedApod, setSelectedApod] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [dateLoading, setDateLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const formatDate = (date) => date.toISOString().split("T")[0];

  useEffect(() => {
    const loadGallery = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/api/apod/gallery");
        if (!res.ok) throw new Error(await res.text());
        const gallery = await res.json();
        setRecentApods(gallery);
        setTodayApod(gallery[0]);
      } catch (err) {
        console.error("Failed to fetch gallery:", err);
      } finally {
        setLoading(false);
      }
    };
    loadGallery();
  }, []);

  const handleDateSelect = async () => {
    if (!selectedDate) return;
    setDateLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/apod/${selectedDate}`);
      if (!res.ok) throw new Error(await res.text());
      const apod = await res.json();
      setSelectedApod(apod);
      setShowModal(true);
    } catch (err) {
      console.error("Failed to fetch APOD for selected date:", err);
    } finally {
      setDateLoading(false);
    }
  };

  const handleDownload = async (url, title) => {
    try {
      const r = await fetch(url);
      const blob = await r.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.jpg`;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Download failed:", error);
      window.open(url, '_blank');
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });

    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-400 text-lg">Loading NASA APOD Explorer...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-linear-to-r from-blue-900 to-purple-900 py-6 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-2">NASA APOD Explorer</h1>
          <p className="text-center text-gray-300">Astronomy Picture of the Day</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button
            onClick={() => scrollToSection('gallery')}
            className="group relative px-8 py-4 bg-linear-to-r from-blue-600 to-blue-700 
                     hover:from-blue-700 hover:to-blue-800 rounded-xl transition-all duration-300 
                     flex items-center gap-3 shadow-lg hover:shadow-blue-500/50 transform hover:scale-105
                     min-w-60 justify-center"
          >
            <Grid3x3 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <div className="text-left">
              <div className="font-bold text-lg">Browse Gallery</div>
              <div className="text-xs text-blue-200">Last 30 Days</div>
            </div>
          </button>

          <button
            onClick={() => scrollToSection('date-picker')}
            className="group relative px-8 py-4 bg-linear-to-r from-purple-600 to-purple-700 
            hover:from-purple-700 hover:to-purple-800 rounded-xl transition-all duration-300 
                     flex items-center gap-3 shadow-lg hover:shadow-purple-500/50 transform hover:scale-105
                     min-w-60 justify-center"
          >
            <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <div className="text-left">
              <div className="font-bold text-lg">Pick a Date</div>
              <div className="text-xs text-purple-200">Explore Archive</div>
            </div>
          </button>
        </div>

        <ApodToday todayApod={todayApod} handleDownload={handleDownload} />
        <DatePicker
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          dateLoading={dateLoading}
          handleDateSelect={handleDateSelect}
          getMaxDate={() => formatDate(new Date())}
        />

        <ApodGallery
          recentApods={recentApods}
          onClick={(apod) => {
            setSelectedApod(apod);
            setShowModal(true);
          }}
        />
      </div>

      {showModal && (
        <ApodModal
          selectedApod={selectedApod}
          close={() => setShowModal(false)}
          handleDownload={handleDownload}
        />
      )}
    </div>
  );
}