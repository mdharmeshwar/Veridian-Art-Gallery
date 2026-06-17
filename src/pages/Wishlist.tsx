import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useWishlist } from '../context/PatronWishlistContext';
import { useArtists } from '../hooks/useArtists';
import ArtworkCard from '../components/ArtworkCard';
import { Link } from 'react-router-dom';
import { Compass, ShoppingBag } from 'lucide-react';
import { Artwork } from '../types';

const Wishlist: React.FC = () => {
  useDocumentTitle('Patron Wishlist');

  const { curatedArtworks } = useWishlist();
  const { artists } = useArtists();

  return (
    <div className="fade-in bg-bg-dark min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial style page header */}
        <header className="text-center space-y-3 mb-16 max-w-2xl mx-auto">
          <span className="font-mono text-xs text-gold-accent tracking-[0.25em] uppercase font-bold block animate-pulse">
            Private Vault
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Patron Wishlist
          </h1>
          <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed">
            Curate your private gallery. Store visual masterpieces, historical canvas structures, and print editions for private inquiry reviews.
          </p>
          <div className="h-[2px] w-12 bg-gold-accent mx-auto mt-6"></div>
        </header>

        {/* Empty State vs. Master list presentation */}
        {curatedArtworks.length === 0 ? (
          <div className="max-w-md mx-auto text-center bg-card-dark border border-white/5 rounded-2xl p-10 md:p-12 shadow-lg space-y-6">
            <div className="p-4 bg-bg-dark border border-white/5 rounded-full inline-flex text-stone-400">
              <Compass size={36} />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-xl font-bold text-white">Your curated collection is empty</h3>
              <p className="text-stone-300 text-sm leading-relaxed font-light">
                Explore our exhibitions and artist portfolios to discover and collect artworks you love.
              </p>
            </div>
            <div className="pt-2">
              <Link
                to="/"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-veridian-green text-white text-xs font-mono font-semibold uppercase tracking-widest rounded-sm hover:bg-veridian-green/85 shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <span>Browse Exhibitions</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8">
              <span className="font-mono text-xs text-stone-400 font-semibold uppercase tracking-wider">
                Holding — {curatedArtworks.length} saved masterpieces
              </span>
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-gold-accent hover:text-white transition-colors"
              >
                <ShoppingBag size={14} />
                <span>Request Pricing Inquiries</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {curatedArtworks.map((item) => {
                // Reconstruct standard Artwork schema so standard ArtworkCard processes it perfectly
                const reconstructedArtwork: Artwork = {
                  artworkId: item.id,
                  artworkTitle: item.title,
                  artworkThumbnail: item.thumbnailUrl,
                  fullImageUrl: item.thumbnailUrl,
                  artistId: item.artistId,
                  year: 2024,
                  medium: "Curated Masterpiece Selection",
                  location: "Private Collector Hall"
                };

                // Retrieve the mapped author name
                const matchedArtist = artists.find((a) => a.artistId === item.artistId);

                return (
                  <ArtworkCard
                    key={item.id}
                    artwork={reconstructedArtwork}
                    artistName={matchedArtist?.artistName}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
