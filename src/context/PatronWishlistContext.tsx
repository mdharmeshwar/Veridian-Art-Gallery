import { createContext, useContext, useState, useEffect, ReactNode, FC } from 'react';

export interface WishlistItem {
  id: number;
  title: string;
  thumbnailUrl: string;
  artistId: number;
}

interface PatronWishlistContextType {
  curatedArtworks: WishlistItem[];
  addArtworkToWishlist: (artwork: WishlistItem) => void;
  removeArtworkFromWishlist: (artworkId: number) => void;
  isArtworkInWishlist: (artworkId: number) => boolean;
}

const PatronWishlistContext = createContext<PatronWishlistContextType | undefined>(undefined);

export const PatronWishlistProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const STORAGE_KEY = 'VeridianGalleryPatronWishlist';

  const [curatedArtworks, setCuratedArtworks] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Error reading wishlist from localStorage:', e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(curatedArtworks));
    } catch (e) {
      console.error('Error writing wishlist to localStorage:', e);
    }
  }, [curatedArtworks]);

  const addArtworkToWishlist = (artwork: WishlistItem) => {
    setCuratedArtworks((prev) => {
      if (prev.some((item) => item.id === artwork.id)) return prev;
      return [...prev, artwork];
    });
  };

  const removeArtworkFromWishlist = (artworkId: number) => {
    setCuratedArtworks((prev) => prev.filter((item) => item.id !== artworkId));
  };

  const isArtworkInWishlist = (artworkId: number) => {
    return curatedArtworks.some((item) => item.id === artworkId);
  };

  return (
    <PatronWishlistContext.Provider
      value={{
        curatedArtworks,
        addArtworkToWishlist,
        removeArtworkFromWishlist,
        isArtworkInWishlist,
      }}
    >
      {children}
    </PatronWishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(PatronWishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a PatronWishlistProvider');
  }
  return context;
};
