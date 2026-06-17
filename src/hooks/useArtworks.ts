import { Artwork } from '../types';
import { fetchArtworks } from '../services/artworkService';
import { useAsync } from './useAsync';

export const useArtworks = (limit = 40) => {
  const { data, loading, error, retry } = useAsync(() => fetchArtworks(limit), [limit]);
  return { artworks: data ?? ([] as Artwork[]), loading, error, retry };
};
