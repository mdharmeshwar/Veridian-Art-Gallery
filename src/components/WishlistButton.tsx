import React from 'react';
import { Heart } from 'lucide-react';
import { useWishlist, WishlistItem } from '../context/PatronWishlistContext';

interface WishlistButtonProps {
  id: number;
  title: string;
  thumbnailUrl: string;
  artistId: number;
  className?: string;
}

const WishlistButton: React.FC<WishlistButtonProps> = ({
  id,
  title,
  thumbnailUrl,
  artistId,
  className = '',
}) => {
  const { isArtworkInWishlist, addArtworkToWishlist, removeArtworkFromWishlist } = useWishlist();
  const isInWishlist = isArtworkInWishlist(id);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInWishlist) {
      removeArtworkFromWishlist(id);
    } else {
      addArtworkToWishlist({
        id,
        title,
        thumbnailUrl,
        artistId,
      });
    }
  };

  return (
    <button
      onClick={handleToggle}
      className={`p-2.5 rounded-full backdrop-blur-md bg-card-dark/95 border border-white/10 shadow-lg text-white transition-all active:scale-90 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gold-accent ${className}`}
      aria-label={isInWishlist ? `Remove "${title}" from patron wishlist` : `Add "${title}" to patron wishlist`}
    >
      <Heart
        size={18}
        className={`transition-colors duration-300 ${
          isInWishlist ? 'text-rose-500 fill-rose-500' : 'text-stone-350 hover:text-rose-400'
        }`}
      />
    </button>
  );
};

export default WishlistButton;
