export interface Artist {
  artistId: number;
  artistName: string;
  email: string;
  profileImageUrl: string;
  bio: string;
  artistMovement: string;
  artistDescription: string;
  artworkCount: number;
}

export interface Artwork {
  artworkId: number;
  artworkTitle: string;
  artworkThumbnail: string;
  fullImageUrl: string;
  artistId: number;
  year: number;
  medium: string;
  location: string;
}

// Note: WishlistItem is defined in PatronWishlistContext.tsx (uses id/title/thumbnailUrl shape)
