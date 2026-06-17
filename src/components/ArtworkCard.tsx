import React, { useState } from 'react';
import { Artwork } from '../types';
import WishlistButton from './WishlistButton';
import { Link } from 'react-router-dom';

interface ArtworkCardProps {
  artwork: Artwork;
  artistName?: string;
}

const ArtworkCard: React.FC<ArtworkCardProps> = ({ artwork, artistName }) => {
  const [imageError, setImageError] = useState(false);

  // Fallback to first local artwork if image is broken/missing
  const displayImage = imageError 
    ? '/artworks/art-1.jpg'
    : artwork.artworkThumbnail;

  return (
    <div className="group relative bg-card-dark border border-white/5 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-gold-accent/30 hover:-translate-y-1">
      <div className="relative aspect-[4/5] bg-[#0c0e0c] overflow-hidden">
        <Link to={`/artwork/${artwork.artworkId}`} className="block w-full h-full">
          <img
            src={displayImage}
            alt={`Fine art painting titled ${artwork.artworkTitle}`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
          />
        </Link>
        
        {/* Floating Wishlist triggers */}
        <div className="absolute top-3 right-3 z-10">
          <WishlistButton
            id={artwork.artworkId}
            title={artwork.artworkTitle}
            thumbnailUrl={artwork.artworkThumbnail}
            artistId={artwork.artistId}
          />
        </div>

        {/* Gallery location badge on image tag */}
        <div className="absolute bottom-3 left-3 bg-[#0a0c0a]/90 text-[10px] text-gold-accent px-2.5 py-1 font-mono tracking-wider uppercase rounded-sm border border-white/10 pointer-events-none">
          {artwork.location}
        </div>
      </div>

      <div className="p-5 bg-card-dark">
        <span className="font-mono text-[10px] text-stone-400 tracking-wider uppercase">
          {artwork.medium}
        </span>
        <h3 className="font-serif text-base font-bold text-white mt-1 line-clamp-1 group-hover:text-gold-accent transition-colors">
          <Link to={`/artwork/${artwork.artworkId}`}>{artwork.artworkTitle}</Link>
        </h3>
        
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
          <div>
            <p className="text-[10px] text-stone-500 font-mono uppercase tracking-wider">Artist</p>
            <Link 
              to={`/artwork/${artwork.artworkId}`}
              className="text-gold-accent text-sm font-semibold hover:text-white transition-colors line-clamp-1"
            >
              {artistName || `Studio Master No. ${artwork.artistId}`}
            </Link>
          </div>
          <span className="font-serif italic text-sm text-white font-bold">
            {artwork.year}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ArtworkCard;
