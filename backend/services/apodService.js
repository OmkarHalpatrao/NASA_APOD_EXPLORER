const axios = require("axios");

const NASA_URL = "https://api.nasa.gov/planetary/apod";
const API_KEY = process.env.NASA_API_KEY;

// In-memory cache with LRU behavior
let galleryCache = []; // last 30 days from today
let dateCache = new Map(); 
const MAX_DATE_CACHE = 30;

const getDateString = (date) => date.toISOString().split("T")[0];

// Generate last 30 days from today
function getLast30Days() {
  const dates = [];
  const today = new Date();
  for (let i = 1; i <= 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(getDateString(date));
  }
  return dates;
}

// Fetch from NASA API
async function fetchApod(date) {
  const params = date ? { date } : {};
  const response = await axios.get(NASA_URL, {
    params,
    paramsSerializer: (p) => new URLSearchParams(p).toString(),
    headers: {
      "X-API-KEY": API_KEY
    }
  });
  return response.data;
}

// Initialize gallery cache on server start
async function initializeGalleryCache() {
 
  const dates = getLast30Days();
  
  try {
    const promises = dates.map(date => fetchApod(date));
    const results = await Promise.all(promises);
    
    galleryCache = results.filter(apod => apod !== null);
    
    // Sort by date descending (newest first)
    galleryCache.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    
  } catch (error) {
    console.error("❌ Error initializing gallery cache:", error.message);
  }
}

// Initialize date cache with random 30 dates
async function initializeDateCache() {

  
  const startDate = new Date("1995-06-16");
  const today = new Date();
  const diffTime = Math.abs(today - startDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  const randomDates = new Set();
  
  // Generate 30 random dates
  while (randomDates.size < 30) {
    const randomDayOffset = Math.floor(Math.random() * diffDays);
    const randomDate = new Date(startDate);
    randomDate.setDate(randomDate.getDate() + randomDayOffset);
    randomDates.add(getDateString(randomDate));
  }
  
  try {
    const promises = Array.from(randomDates).map(date => fetchApod(date));
    const results = await Promise.all(promises);
    
    results.forEach((apod, index) => {
      if (apod) {
        dateCache.set(apod.date, apod);
      }
    });
    
    
  } catch (error) {
    console.error("❌ Error initializing date cache:", error.message);
  }
}

// LRU Cache management for date searches
function addToDateCache(date, apod) {
  // If cache is full, remove oldest (first) entry
  if (dateCache.size >= MAX_DATE_CACHE) {
    const firstKey = dateCache.keys().next().value;
    dateCache.delete(firstKey);
  }
  
  // Remove if already exists (to re-add at end)
  if (dateCache.has(date)) {
    dateCache.delete(date);
  }
  
  // Add to cache (will be at the end)
  dateCache.set(date, apod);
}

// Fetch today's APOD
async function getTodayApod() {
  const todayStr = getDateString(new Date());
  
  // Check if it's in gallery cache
  const cached = galleryCache.find(apod => apod.date === todayStr);
  if (cached) return cached;
  
  // Fetch from API
  const data = await fetchApod();
  
  // Add to gallery cache at the beginning
  galleryCache.unshift(data);
  
  // Keep only last 30
  if (galleryCache.length > 30) {
    galleryCache.pop();
  }
  
  return data;
}

// Fetch APOD by specific date
async function getApodByDate(date) {
  // Check date cache first
  if (dateCache.has(date)) {
    
    const apod = dateCache.get(date);
    
    // Move to end (most recently used)
    dateCache.delete(date);
    dateCache.set(date, apod);
    
    return apod;
  }
  
  // Check gallery cache
  const inGallery = galleryCache.find(apod => apod.date === date);
  if (inGallery) {
    
    addToDateCache(date, inGallery);
    return inGallery;
  }
  
  // Fetch from API

  const data = await fetchApod(date);
  
  // Add to date cache with LRU management
  addToDateCache(date, data);
  
  return data;
}

// Get gallery cache (last 30 days)
function getGalleryCache() {
  return [...galleryCache];
}

// Get date cache info (for debugging)
function getCacheInfo() {
  return {
    gallerySize: galleryCache.length,
    dateCacheSize: dateCache.size,
    dateCacheDates: Array.from(dateCache.keys())
  };
}

module.exports = { 
  getTodayApod, 
  getApodByDate, 
  getGalleryCache,
  getCacheInfo,
  initializeGalleryCache,
  initializeDateCache
};