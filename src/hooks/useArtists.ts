import { Artist } from '../types';
import { fetchArtists } from '../services/artistService';
import { useAsync } from './useAsync';

export const useArtists = () => {
  const { data, loading, error, retry } = useAsync(fetchArtists);
  return { artists: data ?? ([] as Artist[]), loading, error, retry };
};
