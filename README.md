# Pinterest-Style Image Gallery

**GitHub Repository:** [https://github.com/harshita552/pinterest-gallery](https://github.com/harshita552/pinterest-gallery)  
**Live Demo (Netlify):** [https://Pinterest-style-gallery.netlify.app](https://Pinterest-style-gallery.netlify.app)

A responsive Pinterest-style image gallery built with React, Vite, and Tailwind CSS. Fetches high-quality images from the Unsplash API with infinite scroll, search, recent keywords, and pagination support.

---

## Table of Contents
- [Project Description](#project-description)
- [Technology Stack](#technology-stack)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Environment Variables](#environment-variables)
- [Running the Project Locally](#running-the-project-locally)
- [Assumptions & Design Decisions](#assumptions--design-decisions)
- [Known Issues / Future Improvements](#known-issues--future-improvements)

---

## Project Description
This project is a responsive image gallery inspired by Pinterest. Users can:
- Search for images by keywords
- View recent search keywords
- Scroll infinitely to load more images
- Navigate with pagination controls
- Click images to view them in a modal
- See loader and friendly error messages for API issues

---

## Technology Stack
- **Node.js** v20.9.0  
- **React** 19.1.1  
- **Vite** 5.2.0  
- **Tailwind CSS** 4.1.16  
- **Unsplash API** for fetching images  
- **TanStack Query** for API data fetching & caching  
- **react-hot-toast** for error & info notifications  
- **react-icons** for UI icons  

---

## Features
- Responsive gallery layout like Pinterest  
- Search images by keyword  
- Recent keywords tracking (max 6) with persistence via `localStorage`  
- Infinite scrolling for seamless browsing  
- Pagination controls (Previous / Next)  
- Modal view for enlarged images  
- Loader at the bottom while fetching new images  
- User-friendly error messages for API/network issues  
- Smooth animations on hover  

---

## Prerequisites
- Node.js v20.9.0 or higher  
- npm (comes with Node.js) or yarn  

---

## Project Structure
pinterest-gallery/
├─ public/ # Static assets (favicon, index.html, etc.)
├─ src/
│ ├─ api/
│ │ └─ unsplash.js # API fetching functions
│ ├─ components/
│ │ ├─ Gallery.jsx # Gallery layout component
│ │ ├─ Header.jsx # Header and search component
│ │ ├─ ImageCard.jsx # Individual image layout
│ │ └─ Modal.jsx # Modal for enlarged image view
│ ├─ App.jsx # Main app component
│ ├─ main.jsx # ReactDOM render
│ └─ index.css # Tailwind CSS imports
├─ .env # Environment variables (Unsplash API key)
├─ package.json
├─ tailwind.config.js
└─ vite.config.js

---

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/harshita552/pinterest-gallery.git
   cd pinterest-gallery

   npm install
# or
   yarn


2. Create a .env file in the root and add your Unsplash API key:

   VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key

## Running the Project Locally   

   npm run dev
# or
   yarn dev

---


## Assumptions & Design Decisions
- The gallery is designed to be responsive on both mobile and desktop using Tailwind CSS.  
- Recent search keywords are limited to 6 and are stored in `localStorage` to persist across sessions.  
- Infinite scroll is implemented with a bottom loader for seamless browsing.  
- TanStack Query is used for API data fetching, caching, and managing loading/error states.  
- All image cards use a modal for enlarged views, activated on click.  
- Loader appears only at the bottom, not per image, for a cleaner UX.  
- Default search keyword is `"nature"` if no input is provided.  

---

## Known Issues / Future Improvements
- Currently, API rate limits of Unsplash are not handled beyond a simple error toast; retry/backoff could be added.  
- Gallery layout may shift if images of very different aspect ratios are loaded; consider using a consistent height for cards.  
- Dark mode support is not implemented.  
- Could add filtering by orientation, color, or categories from Unsplash API.  
- Accessibility improvements (ARIA attributes, keyboard navigation) could be enhanced.  


