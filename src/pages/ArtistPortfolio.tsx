import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useArtists } from '../hooks/useArtists';
import { useArtworks } from '../hooks/useArtworks';
import ArtworkCard from '../components/ArtworkCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { Mail, ChevronLeft, MapPin } from 'lucide-react';

const ArtistPortfolio: React.FC = () => {
  const { artistId } = useParams<{ artistId: string }>();
  const idNum = parseInt(artistId || '0', 10);

  const { artists, loading: artistsLoading, error: artistsError, retry: retryArtists } = useArtists();
  const { artworks, loading: artworksLoading, error: artworksError, retry: retryArtworks } = useArtworks(40);

  const [artistNameState, setArtistNameState] = useState<string>('Artist Portfolio');

  // Find targeted content
  const activeArtist = artists.find((a) => a.artistId === idNum);
  const artistWorks = artworks.filter((art) => art.artistId === idNum);

  // Set page headers whenever the artist resolves
  useEffect(() => {
    if (activeArtist) {
      setArtistNameState(`Artist: ${activeArtist.artistName}`);
    }
  }, [activeArtist]);

  useDocumentTitle(artistNameState);

  const handleRetry = () => {
    retryArtists();
    retryArtworks();
  };

  const isLoading = artistsLoading || artworksLoading;
  const errorMsg = artistsError || artworksError;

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

  if (!activeArtist) {
    return (
      <div className="bg-bg-dark min-h-screen flex flex-col items-center justify-center py-24 px-6 text-center space-y-4">
        <h3 className="font-serif text-3xl font-bold text-white">Artist Profile Not Found</h3>
        <p className="text-stone-400 text-sm max-w-sm">
          The requested artist portfolio does not exist in our active roster or is temporarily locked for private audits.
        </p>
        <div className="pt-2">
          <Link
            to="/artists"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-veridian-green text-white font-mono text-xs uppercase tracking-wider roundedAndShadow hover:bg-veridian-green/85 hover:shadow-lg"
          >
            <ChevronLeft size={16} />
            <span>Return to Register</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in bg-bg-dark min-h-screen py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Link */}
        <Link
          to="/artists"
          className="inline-flex items-center space-x-1.5 text-stone-400 hover:text-gold-accent text-xs font-mono uppercase tracking-wider mb-8 group"
        >
          <ChevronLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          <span>Artists Registry</span>
        </Link>

        {/* Artist detailed Profile Banner */}
        <header className="bg-card-dark border border-white/5 rounded-2xl overflow-hidden p-6 md:p-10 shadow-lg mb-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Portrait frame */}
          <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#0c0e0c] shadow-md relative">
            <img
              src={activeArtist.profileImageUrl}
              alt={`Portrait model snapshot of ${activeArtist.artistName}`}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Biography details layout */}
          <div className="md:col-span-2 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-gold-accent font-bold">
                    {activeArtist.artistMovement}
                  </span>
                  <h1 className="font-serif text-3xl sm:text-4xl font-black text-white leading-tight">
                    {activeArtist.artistName}
                  </h1>
                </div>
                <span className="inline-block sm:self-start bg-gold-accent/10 text-gold-accent border border-gold-accent/25 text-[10px] font-mono tracking-wider px-3.5 py-1.5 rounded-sm uppercase font-semibold">
                  Catalogued — {activeArtist.artworkCount} Pieces
                </span>
              </div>

              {/* Catchphrase Blockquote */}
              <blockquote className="border-l-4 border-veridian-green pl-4 italic text-stone-350 text-sm md:text-base">
                "{activeArtist.artistDescription}"
              </blockquote>

              {/* Biography text info */}
              <div className="space-y-3 pt-2">
                <h4 className="font-mono text-xs uppercase text-stone-450 font-semibold tracking-wider">
                  Biography & Creative Stance
                </h4>
                <p className="text-stone-300 text-sm leading-relaxed max-w-2xl font-light">
                  {activeArtist.bio} Under the guidance of the Veridian Fine Arts Curator guild,{' '}
                  {activeArtist.artistName} has gained international prestige for blending conceptual botanic structures with organic physical installations.
                </p>
              </div>
            </div>

            {/* Address and Interactive Contacts */}
            <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-400">
              <span className="flex items-center space-x-2">
                <MapPin size={14} className="text-gold-accent" />
                <span>Arts District, London &amp; New York Studio</span>
              </span>
              <a
                href={`mailto:${activeArtist.email}`}
                className="flex items-center space-x-2 text-gold-accent hover:text-white font-semibold transition-colors"
                aria-label={`Inquire artist ${activeArtist.artistName} directly via email`}
              >
                <Mail size={14} />
                <span>Contact Studio ({activeArtist.email})</span>
              </a>
            </div>
          </div>
        </header>

        {/* Featured Artistic works grid */}
        <section>
          <div className="border-b border-white/10 pb-4 mb-8">
            <h2 className="font-serif text-2xl font-bold text-white">
              Exhibited Portfolio
            </h2>
            <p className="text-stone-400 text-xs font-mono mt-1 uppercase tracking-wider">
              Works available in the Veridian catalog
            </p>
          </div>

          {artistWorks.length === 0 ? (
            <p className="text-center font-mono text-xs text-stone-450 py-16 bg-card-dark border border-white/5 rounded-xl">
              No individual paintings are registered in this curator corridor. Let's browse catalog updates.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {artistWorks.map((art) => (
                <ArtworkCard
                  key={art.artworkId}
                  artwork={art}
                  artistName={activeArtist.artistName}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ArtistPortfolio;
