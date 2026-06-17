import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useArtworks } from '../hooks/useArtworks';
import { useArtists } from '../hooks/useArtists';
import ArtworkCard from '../components/ArtworkCard';
import FeaturedExhibitionCard from '../components/FeaturedExhibitionCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Exhibitions: React.FC = () => {
  useDocumentTitle('Exhibitions');

  const { artworks, loading, error, retry } = useArtworks(40);
  const { artists } = useArtists();
  const [activeTheme, setActiveTheme] = useState<string>('All Masterpieces');
  const collectionRef = useRef<HTMLDivElement>(null);

  // Filter artworks by thematic classifications matching our generated mock indexes
  const handleScrollToCollection = (themeName: string) => {
    setActiveTheme(themeName);
    if (collectionRef.current) {
      collectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Modern Masters map: artworks where id % 3 === 0
  // Contemporary Visions: artworks where id % 3 === 1
  // Timeless Classics: artworks where id % 3 === 2
  const getFilteredArtworks = () => {
    if (activeTheme === 'Modern Masters') {
      return artworks.filter((_, idx) => idx % 3 === 0);
    }
    if (activeTheme === 'Contemporary Visions') {
      return artworks.filter((_, idx) => idx % 3 === 1);
    }
    if (activeTheme === 'Timeless Classics') {
      return artworks.filter((_, idx) => idx % 3 === 2);
    }
    return artworks;
  };

  const filteredList = getFilteredArtworks();

  return (
    <div className="fade-in bg-bg-dark min-h-screen">
      {/* Premium Hero Banner Section */}
      <header className="relative bg-[#0a0c0a] text-white min-h-[550px] flex items-center justify-center overflow-hidden border-b border-white/10">
        {/* Soft atmospheric painting canvas background */}
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/hero_bg.png')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#0a0c0a]/95 z-0"></div>

        <div className="max-w-4xl mx-auto px-6 text-center z-10 space-y-6">
          <span className="font-mono text-xs uppercase text-gold-accent tracking-[0.4em] font-semibold">
            Welcome to the Veridian Gallery
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-wide leading-tight">
            Discover Extraordinary Art
          </h1>
          <p className="text-stone-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Explore curated exhibitions, iconic masterpieces, and emerging artistic voices from around the world.
          </p>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => handleScrollToCollection('All Masterpieces')}
              className="w-full sm:w-auto px-8 py-3.5 bg-veridian-green text-white font-mono text-xs uppercase tracking-widest font-semibold rounded-sm hover:bg-veridian-green/85 transition-all hover:shadow-lg active:scale-98 cursor-pointer"
            >
              Explore Collection
            </button>
            <Link
              to="/artists"
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-white/25 text-white font-mono text-xs uppercase tracking-widest font-semibold rounded-sm hover:bg-gold-accent hover:text-[#0a0c0a] hover:border-gold-accent transition-all active:scale-98 text-center"
            >
              Browse Artists
            </Link>
          </div>
        </div>
      </header>

      {/* Featured Curated Exhibitions Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 bg-bg-dark">
        <div className="text-center md:text-left space-y-2 mb-12">
          <span className="font-mono text-xs text-gold-accent uppercase tracking-widest font-bold">
            Curated Spaces
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">
            Featured Exhibitions
          </h2>
          <p className="text-stone-400 text-sm md:text-base max-w-xl">
            Select an exhibition hall below to filter our extensive catalog to that thematic medium.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <FeaturedExhibitionCard
            title="Modern Masters"
            description="Focusing on the revolutionary geometrical abstractions and high-contrast paint compositions of the mid-20th century."
            artworkCount={14}
            imageUrl="/modern_masters.png"
            onExplore={() => handleScrollToCollection('Modern Masters')}
          />
          <FeaturedExhibitionCard
            title="Contemporary Visions"
            description="A bold showcase of vibrant macro botanist illustrations and fluid resin sculptures from current active visionaries."
            artworkCount={13}
            imageUrl="/contemporary_visions.png"
            onExplore={() => handleScrollToCollection('Contemporary Visions')}
          />
          <FeaturedExhibitionCard
            title="Timeless Classics"
            description="Breathtaking deep mineral scenic watercolors alongside traditional fine-woven oils celebrating organic patterns."
            artworkCount={13}
            imageUrl="/timeless_classics.png"
            onExplore={() => handleScrollToCollection('Timeless Classics')}
          />
        </div>
      </section>

      {/* Current Masterpiece Collection Grid */}
      <section ref={collectionRef} className="bg-veridian-dark border-t border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between border-b border-white/10 pb-8 mb-12 gap-6">
            <div className="text-center md:text-left space-y-1">
              <span className="font-mono text-xs uppercase text-stone-500 font-semibold tracking-wider">
                Active Catalog
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {activeTheme}
              </h2>
            </div>

            {/* Quick tag switcher */}
            <div className="flex flex-wrap justify-center gap-2">
              {['All Masterpieces', 'Modern Masters', 'Contemporary Visions', 'Timeless Classics'].map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTheme(t)}
                  className={`px-4 py-2 border rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                    activeTheme === t
                      ? 'bg-veridian-green border-veridian-green text-white'
                      : 'bg-[#151815] border-white/5 text-stone-300 hover:border-gold-accent hover:text-gold-accent'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Loading, Error states or clean custom artwork maps */}
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <ErrorMessage message={error} onRetry={retry} />
          ) : filteredList.length === 0 ? (
            <p className="text-center text-stone-400 font-mono py-12">
              No artworks are currently displayed in this corridor.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredList.map((artwork) => {
                // Find artist name mapped to the artwork or fallback to studio master
                const matchedArtist = artists.find((a) => a.artistId === artwork.artistId);
                return (
                  <ArtworkCard
                    key={artwork.artworkId}
                    artwork={artwork}
                    artistName={matchedArtist?.artistName}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Exhibitions;
