import type { Album, Photo } from '@/types';
import { photos } from './photos';

// Pick photos by id from the shared pool so albums stay easy to edit.
const pick = (...ids: string[]): Photo[] =>
  ids
    .map((id) => photos.find((photo) => photo.id === id))
    .filter((photo): photo is Photo => Boolean(photo));

export const albums: Album[] = [
  {
    slug: 'portrait-sessions',
    title: 'Portrait Sessions',
    description:
      'Close, candid frames with friends and couples — casual jerseys, matching outfits, and easy afternoons.',
    year: '2024',
    photos: pick(
      'portrait-jersey',
      'portrait-jersey-stairs',
      'portrait-duo',
      'portrait-stall'
    ),
  },
  {
    slug: 'prewedding-garden',
    title: 'Prewedding Garden',
    description:
      'A soft afternoon session in Bogor: striped shirts, garden paths, and open fields before the rain.',
    year: '2024',
    location: 'Bogor',
    photos: pick(
      'portrait-prewedding-garden',
      'portrait-prewedding-walk',
      'portrait-prewedding-outdoor',
      'portrait-prewedding-field'
    ),
  },
  {
    slug: 'street-and-city',
    title: 'Street & City',
    description:
      'Jakarta intersections and a night crowd around a fire — quick frames from the street.',
    year: '2024–2025',
    location: 'Jakarta · Depok',
    photos: pick('street-city', 'street-fire'),
  },
];

export const getAlbum = (slug: string) =>
  albums.find((album) => album.slug === slug);
