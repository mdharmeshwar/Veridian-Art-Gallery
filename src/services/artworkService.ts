import { Artwork } from '../types';
import { ARTWORK_TITLES, MEDIUMS, LOCATIONS } from '../data/artworkData';

export const fetchArtworks = async (limit = 40): Promise<Artwork[]> => {
  // Simulated async delay — data is local, no network required.
  await new Promise((resolve) => setTimeout(resolve, 300));

  return Array.from({ length: Math.min(limit, 40) }, (_, i) => {
    const n = i + 1;
    return {
      artworkId:       n,
      artworkTitle:    ARTWORK_TITLES[i] ?? `Masterpiece No. ${n}`,
      artworkThumbnail:`/artworks/art-${n}.jpg`,
      fullImageUrl:    `/artworks/art-${n}.jpg`,
      artistId:        (i % 10) + 1,
      year:            1840 + (n * 9 % 180),
      medium:          MEDIUMS[i % MEDIUMS.length],
      location:        LOCATIONS[i % LOCATIONS.length],
    };
  });
};
