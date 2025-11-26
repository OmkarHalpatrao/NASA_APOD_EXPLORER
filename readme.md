# NASA APOD Explorer

A web application to explore NASA's Astronomy Picture of the Day (APOD) with a gallery, date picker, and detailed image view.

## Project Structure

- **backend/** - Node.js backend serving RESTful APIs and handling caching.
- **frontend/** - React.js frontend rendering APOD data with a responsive UI.

## Features

- View today's APOD.
- Browse a gallery of the last 30 days of APODs.
- Pick a date to view APODs from the past.
- Detailed view with image explanation, title, and copyright.
- Download APOD images directly.
- Optimized caching for performance.

## Tech Stack

- Backend: Node.js, Express, Axios
- Frontend: React.js, Tailwind CSS
- API: NASA APOD API

## Installation

### Clone the Repository

```bash
https://github.com/OmkarHalpatrao/NASA_APOD_EXPLORER.git
```
### Backend
```bash
cd backend
npm install
cp .env.example .env
# Add your NASA API key in .env
npm run dev
```


FRONTEND
```
cd frontend
npm install
npm run dev
```

Caching

Last 30 days APODs are cached in memory for quick gallery loading.

Date-based searches are cached with a max size of 30 and LRU eviction.

Reduces API calls and improves performance.
