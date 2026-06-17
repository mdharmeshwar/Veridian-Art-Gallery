import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { PatronWishlistProvider } from './context/PatronWishlistContext';

// Core UI components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Inline helper to reset scroll position on route transitions
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

// Page components
import Exhibitions from './pages/Exhibitions';
import Artists from './pages/Artists';
import ArtistPortfolio from './pages/ArtistPortfolio';
import ArtworkDetail from './pages/ArtworkDetail';
import Wishlist from './pages/Wishlist';
import Contact from './pages/Contact';
import GalleryNotFound from './pages/GalleryNotFound';

export default function App() {
  return (
    <PatronWishlistProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-stone-50 select-none">
          {/* Steady header visible on all routes */}
          <Navbar />

          {/* Main viewport area */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Exhibitions />} />
              <Route path="/artists" element={<Artists />} />
              <Route path="/artists/:artistId" element={<ArtistPortfolio />} />
              <Route path="/artwork/:artworkId" element={<ArtworkDetail />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<GalleryNotFound />} />
            </Routes>
          </main>

          {/* Persistent global footer */}
          <Footer />
        </div>
      </BrowserRouter>
    </PatronWishlistProvider>
  );
}
