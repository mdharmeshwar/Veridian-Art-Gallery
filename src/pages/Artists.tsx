import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useArtists } from '../hooks/useArtists';
import ArtistCard from '../components/ArtistCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Artists: React.FC = () => {
  useDocumentTitle('Artists');

  const { artists, loading, error, retry } = useArtists();

  return (
    <div className="fade-in bg-bg-dark min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial style page header */}
        <header className="text-center space-y-3 mb-16 max-w-2xl mx-auto">
          <span className="font-mono text-xs text-gold-accent tracking-[0.25em] uppercase font-bold block animate-pulse">
            Veridian Guild Roll
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Discover Our Artists
          </h1>
          <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed">
            Unveiling contemporary masters, structural abstract expressionists, and micro-botanist creators. Browse their professional movements and portfolios.
          </p>
          <div className="h-[2px] w-12 bg-gold-accent mx-auto mt-6"></div>
        </header>

        {/* Dynamic status feedback or complete grid presentation */}
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <ErrorMessage message={error} onRetry={retry} />
        ) : artists.length === 0 ? (
          <p className="text-center font-mono text-xs text-stone-400 py-16">
            The artist register is currently locked. Please contact curation desks.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artists.map((artist) => (
              <ArtistCard key={artist.artistId} artist={artist} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Artists;
