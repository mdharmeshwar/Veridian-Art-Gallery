import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useArtists } from '../hooks/useArtists';
import { useArtworks } from '../hooks/useArtworks';
import ArtworkCard from '../components/ArtworkCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import WishlistButton from '../components/WishlistButton';
import { ChevronLeft, MapPin, Mail, Calendar, Palette, Expand, X } from 'lucide-react';

const ArtworkDetail: React.FC = () => {
  const { artworkId } = useParams<{ artworkId: string }>();
  const idNum = parseInt(artworkId || '0', 10);

  const { artists, loading: artistsLoading, error: artistsError, retry: retryArtists } = useArtists();
  const { artworks, loading: artworksLoading, error: artworksError, retry: retryArtworks } = useArtworks(40);

  const [imgError, setImgError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const openLightbox = () => {
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox(); };
    if (lightboxOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, closeLightbox]);

  const artwork = artworks.find((a) => a.artworkId === idNum);
  const artist = artwork ? artists.find((a) => a.artistId === artwork.artistId) : undefined;
  const artistWorks = artwork ? artworks.filter((a) => a.artistId === artwork.artistId && a.artworkId !== idNum) : [];

  useDocumentTitle(artwork ? artwork.artworkTitle : 'Artwork');

  const isLoading = artistsLoading || artworksLoading;
  const errorMsg = artistsError || artworksError;

  const handleRetry = () => { retryArtists(); retryArtworks(); };

  if (isLoading) {
    return (
      <div className="bg-bg-dark min-h-screen py-24">
        <LoadingSpinner />
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="bg-bg-dark min-h-screen py-20">
        <ErrorMessage message={errorMsg} onRetry={handleRetry} />
      </div>
    );
  }

  if (!artwork) {
    return (
      <div className="bg-bg-dark min-h-screen flex flex-col items-center justify-center py-24 px-6 text-center space-y-4">
        <h3 className="font-serif text-3xl font-bold text-white">Artwork Not Found</h3>
        <p className="text-stone-400 text-sm max-w-sm">
          This piece is not currently available in the Veridian catalog.
        </p>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-veridian-green text-white font-mono text-xs uppercase tracking-wider hover:bg-veridian-green/85 transition-all"
        >
          <ChevronLeft size={16} />
          <span>Back to Exhibitions</span>
        </Link>
      </div>
    );
  }

  const displayImage = imgError
    ? '/artworks/art-1.jpg'
    : artwork.fullImageUrl || artwork.artworkThumbnail;

  return (
    <div className="fade-in bg-bg-dark min-h-screen">

      {/* ── Back nav ── */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-4">
        <Link
          to="/"
          className="inline-flex items-center space-x-1.5 text-stone-400 hover:text-gold-accent text-xs font-mono uppercase tracking-wider group transition-colors"
        >
          <ChevronLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          <span>Exhibitions</span>
        </Link>
      </div>

      {/* ══════════════════════════════════════════════
          SECTION 1 — Full portrait artwork
      ══════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Artwork image — tall portrait */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#0c0e0c] group">
            <img
              src={displayImage}
              alt={`Fine art painting titled ${artwork.artworkTitle}`}
              onError={() => setImgError(true)}
              className="w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              style={{ aspectRatio: '3/4', maxHeight: '80vh' }}
            />

            {/* Fullscreen button — appears on hover */}
            <button
              onClick={openLightbox}
              aria-label="View artwork fullscreen"
              className="absolute top-4 left-4 z-10 flex items-center space-x-1.5 px-3 py-2 bg-[#0a0c0a]/80 backdrop-blur-sm border border-white/10 rounded-lg text-white text-[10px] font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold-accent hover:border-gold-accent hover:text-stone-950 cursor-pointer"
            >
              <Expand size={13} />
              <span>Fullscreen</span>
            </button>

            {/* Wishlist overlay */}
            <div className="absolute top-4 right-4 z-10">
              <WishlistButton
                id={artwork.artworkId}
                title={artwork.artworkTitle}
                thumbnailUrl={artwork.artworkThumbnail}
                artistId={artwork.artistId}
              />
            </div>
            {/* Location badge */}
            <div className="absolute bottom-4 left-4 bg-[#0a0c0a]/90 text-[10px] text-gold-accent px-3 py-1.5 font-mono tracking-wider uppercase rounded-sm border border-white/10">
              {artwork.location}
            </div>
          </div>

          {/* Artwork metadata — sticky alongside image */}
          <div className="lg:sticky lg:top-24 space-y-8 pt-2">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-gold-accent font-bold">
                {artwork.medium}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-black text-white leading-tight">
                {artwork.artworkTitle}
              </h1>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card-dark border border-white/5 rounded-xl p-4 space-y-1">
                <div className="flex items-center space-x-2 text-stone-500">
                  <Calendar size={13} />
                  <span className="font-mono text-[10px] uppercase tracking-wider">Year</span>
                </div>
                <p className="font-serif text-xl font-bold text-white">{artwork.year}</p>
              </div>
              <div className="bg-card-dark border border-white/5 rounded-xl p-4 space-y-1">
                <div className="flex items-center space-x-2 text-stone-500">
                  <Palette size={13} />
                  <span className="font-mono text-[10px] uppercase tracking-wider">Medium</span>
                </div>
                <p className="font-serif text-sm font-bold text-white leading-snug">{artwork.medium}</p>
              </div>
              <div className="bg-card-dark border border-white/5 rounded-xl p-4 space-y-1 col-span-2">
                <div className="flex items-center space-x-2 text-stone-500">
                  <MapPin size={13} />
                  <span className="font-mono text-[10px] uppercase tracking-wider">Location</span>
                </div>
                <p className="font-serif text-sm font-bold text-white">{artwork.location}</p>
              </div>
            </div>

            {/* Artist preview chip */}
            {artist && (
              <Link
                to={`/artists/${artist.artistId}`}
                className="flex items-center space-x-4 bg-card-dark border border-white/5 hover:border-gold-accent/40 rounded-xl p-4 transition-all group"
              >
                <img
                  src={artist.profileImageUrl}
                  alt={artist.artistName}
                  className="w-14 h-14 rounded-full object-cover object-top border-2 border-white/10 group-hover:border-gold-accent/50 transition-all flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-stone-500">Artist</p>
                  <p className="font-serif font-bold text-white text-lg leading-tight truncate group-hover:text-gold-accent transition-colors">
                    {artist.artistName}
                  </p>
                  <p className="font-mono text-[10px] text-stone-400 uppercase tracking-wider mt-0.5">
                    {artist.artistMovement}
                  </p>
                </div>
                <ChevronLeft size={16} className="text-stone-600 rotate-180 ml-auto flex-shrink-0 group-hover:text-gold-accent group-hover:translate-x-1 transition-all" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SECTION 2 — Artist details
      ══════════════════════════════════════════════ */}
      {artist && (
        <section className="bg-[#0d0f0d] border-t border-white/5 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center space-x-3 mb-10">
              <div className="h-px flex-1 bg-white/5" />
              <span className="font-mono text-xs uppercase tracking-widest text-gold-accent font-bold">About the Artist</span>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
              {/* Portrait */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#0c0e0c] shadow-xl">
                <img
                  src={artist.profileImageUrl}
                  alt={`Portrait of ${artist.artistName}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Bio */}
              <div className="md:col-span-2 space-y-6 flex flex-col justify-center">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-gold-accent font-bold">
                    {artist.artistMovement}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-black text-white leading-tight mt-1">
                    {artist.artistName}
                  </h2>
                  <span className="inline-block mt-2 bg-gold-accent/10 text-gold-accent border border-gold-accent/25 text-[10px] font-mono tracking-wider px-3 py-1.5 rounded-sm uppercase font-semibold">
                    {artist.artworkCount} Catalogued Pieces
                  </span>
                </div>

                <blockquote className="border-l-4 border-veridian-green pl-4 italic text-stone-300 text-sm md:text-base">
                  "{artist.artistDescription}"
                </blockquote>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase text-stone-500 font-semibold tracking-wider">Biography</h4>
                  <p className="text-stone-300 text-sm leading-relaxed font-light">
                    {artist.bio} Under the guidance of the Veridian Fine Arts Curator guild,{' '}
                    {artist.artistName} has gained international prestige for blending conceptual
                    botanic structures with organic physical installations.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs font-mono text-stone-400">
                  <span className="flex items-center space-x-2">
                    <MapPin size={13} className="text-gold-accent" />
                    <span>Arts District, London &amp; New York Studio</span>
                  </span>
                  <a
                    href={`mailto:${artist.email}`}
                    className="flex items-center space-x-2 text-gold-accent hover:text-white font-semibold transition-colors"
                  >
                    <Mail size={13} />
                    <span>Contact Studio</span>
                  </a>
                </div>

                <div>
                  <Link
                    to={`/artists/${artist.artistId}`}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-transparent border border-white/20 text-white font-mono text-xs uppercase tracking-widest hover:bg-gold-accent hover:border-gold-accent hover:text-stone-950 transition-all rounded-sm"
                  >
                    <span>Full Portfolio</span>
                    <ChevronLeft size={14} className="rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════
          SECTION 3 — Artist's other works
      ══════════════════════════════════════════════ */}
      {artistWorks.length > 0 && (
        <section className="bg-bg-dark border-t border-white/5 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="border-b border-white/10 pb-5 mb-10 flex items-end justify-between">
              <div>
                <span className="font-mono text-xs uppercase text-stone-500 font-semibold tracking-wider">
                  More from this artist
                </span>
                <h2 className="font-serif text-2xl font-bold text-white mt-0.5">
                  {artist?.artistName}'s Collection
                </h2>
              </div>
              {artist && (
                <Link
                  to={`/artists/${artist.artistId}`}
                  className="hidden sm:inline-flex items-center space-x-1.5 text-gold-accent hover:text-white font-mono text-xs uppercase tracking-wider transition-colors group"
                >
                  <span>View All</span>
                  <ChevronLeft size={13} className="rotate-180 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {artistWorks.slice(0, 8).map((art) => (
                <ArtworkCard
                  key={art.artworkId}
                  artwork={art}
                  artistName={artist?.artistName}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════
          LIGHTBOX — Fullscreen image overlay
      ══════════════════════════════════════════════ */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{
            background: 'rgba(5,6,5,0.96)',
            backdropFilter: 'blur(12px)',
            animation: 'fadeIn 0.2s ease'
          }}
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            aria-label="Close fullscreen view"
            className="absolute top-5 right-5 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white hover:bg-gold-accent hover:border-gold-accent hover:text-stone-950 transition-all cursor-pointer"
          >
            <X size={18} />
          </button>

          {/* Title bar */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-center pointer-events-none">
            <p className="font-serif text-white font-bold text-sm tracking-wide">{artwork.artworkTitle}</p>
            <p className="font-mono text-[10px] text-gold-accent uppercase tracking-widest mt-0.5">{artwork.medium} · {artwork.year}</p>
          </div>

          {/* Image — stop click propagation so clicking image doesn't close */}
          <img
            src={displayImage}
            alt={`Fullscreen view of ${artwork.artworkTitle}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[90vw] max-h-[88vh] object-contain rounded-xl shadow-2xl"
            style={{ animation: 'scaleIn 0.25s cubic-bezier(0.34,1.56,0.64,1)' }}
          />

          {/* Keyboard hint */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[10px] text-stone-500 uppercase tracking-widest pointer-events-none">
            Press <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-stone-400">Esc</kbd> or click outside to close
          </div>

          <style>{`
            @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
            @keyframes scaleIn { from { opacity: 0; transform: scale(0.88) } to { opacity: 1; transform: scale(1) } }
          `}</style>
        </div>
      )}
    </div>
  );
};

export default ArtworkDetail;
