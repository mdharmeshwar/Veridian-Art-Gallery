import { Artist } from '../types';
import { PORTRAITS, MOVEMENTS, BIOS } from '../data/artistData';

export const mapArtist = (user: {
  id: number;
  name: string;
  email: string;
  address?: { city?: string };
  company?: { catchPhrase?: string };
}): Artist => {
  const idx = (user.id - 1) % 10;
  return {
    artistId:          user.id,
    artistName:        user.name,
    email:             user.email,
    profileImageUrl:   PORTRAITS[idx],
    artistMovement:    MOVEMENTS[idx],
    bio:               `${user.name} is a seminal visual artist based in ${user.address?.city ?? 'the Veridian community'}. ${BIOS[idx]}`,
    artistDescription: user.company?.catchPhrase ?? 'Reinterpreting nature through premium contemporary composition.',
    artworkCount:      4 + (user.id % 3),
  };
};
