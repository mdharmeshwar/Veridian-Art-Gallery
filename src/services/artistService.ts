import { Artist } from '../types';
import { mapArtist } from '../utils/artistMapper';
import { MOCK_USERS } from '../data/artistData';

export const fetchArtists = async (): Promise<Artist[]> => {
  // Simulated async delay — data is local, no network required.
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_USERS.map(mapArtist);
};
