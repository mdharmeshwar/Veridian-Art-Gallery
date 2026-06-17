// Static artist data — mock roster, portrait URLs, movements, and bios.
// Consolidated here so both artistService.ts and artistMapper.ts stay lean.

export const MOCK_USERS = [
  { id: 1,  name: 'Elena Vasquez',  email: 'elena@veridian.art',  address: { city: 'Barcelona'    }, company: { catchPhrase: 'Painting the invisible breath of living cells.'            } },
  { id: 2,  name: 'Kai Nakamura',   email: 'kai@veridian.art',    address: { city: 'Kyoto'        }, company: { catchPhrase: 'Silence is the loudest composition.'                      } },
  { id: 3,  name: 'Amara Osei',     email: 'amara@veridian.art',  address: { city: 'Accra'        }, company: { catchPhrase: 'Forest light translated into watercolour time.'            } },
  { id: 4,  name: 'Dmitri Volkov',  email: 'dmitri@veridian.art', address: { city: 'St Petersburg'}, company: { catchPhrase: 'Nature and mass converge at the point of wonder.'          } },
  { id: 5,  name: 'Ingrid Solvang', email: 'ingrid@veridian.art', address: { city: 'Oslo'         }, company: { catchPhrase: 'Deconstruct to reconstruct the ecological gaze.'           } },
  { id: 6,  name: 'Marco Bellini',  email: 'marco@veridian.art',  address: { city: 'Florence'     }, company: { catchPhrase: 'Raw green oils for a raw and ancient world.'               } },
  { id: 7,  name: 'Priya Mehta',    email: 'priya@veridian.art',  address: { city: 'Mumbai'       }, company: { catchPhrase: 'Precision reveals the universe inside the grain.'          } },
  { id: 8,  name: 'Yael Ben-David', email: 'yael@veridian.art',   address: { city: 'Tel Aviv'     }, company: { catchPhrase: 'Steel and lichen: the border between still and alive.'     } },
  { id: 9,  name: 'Carlos Fuentes', email: 'carlos@veridian.art', address: { city: 'Mexico City'  }, company: { catchPhrase: 'Urban green is not an oxymoron — it is the future.'       } },
  { id: 10, name: 'Lena Hopper',    email: 'lena@veridian.art',   address: { city: 'Berlin'       }, company: { catchPhrase: 'Bio-signals as chromatic poetry on canvas.'                } },
];

// Curated Unsplash portrait photographs for each artist (human faces intentional on artist pages)
export const PORTRAITS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=500',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=500',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400&h=500',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=500',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400&h=500',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=500',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=400&h=500',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=500',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=500',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=400&h=500',
];

export const MOVEMENTS = [
  'Emerald Abstractionism',
  'Neo-Verdant Minimalism',
  'Sublime Botanical Impressionism',
  'Eco-Avant-Garde Sculpture',
  'Organic Conceptualism',
  'Veridian Fauvism',
  'Hyper-Naturalist Realism',
  'Constructive Foliage Assemblage',
  'Eco-Brutalist Architecture Art',
  'Verdant Digital Expressionism',
];

export const BIOS = [
  'Explores the sublime relationship between cellular plant geometry and wide canvas oil painting.',
  'Constructs minimalistic installations out of preserved moss, gold leaf, and high-contrast charcoal canvases.',
  'Translates ancient forest light dispersion into delicate, light-filled impressionistic watercolors.',
  'Uses reclaimed timber and river bed glass to construct colossal, fluid forms that examine human-nature friction.',
  'Deconstructs botanical elements to represent post-human ecological balance and architectural symmetry.',
  'Famous for raw, structural, heavily applied green oils celebrating primeval landscapes and wilderness.',
  'Captures precision macro portraits of organic micro-universes with deep mineral oil washes.',
  'Works with living lichen and high-density industrial steel to challenge boundaries of static art.',
  'Pioneers high-concept models of urban green infrastructures intersecting with human habitability.',
  'Merges virtual realities and generative bio-signals into hyper-chromatic canvas prints.',
];
