const createLetter = (id, overrides = {}) => ({
  id,
  code: String(id).padStart(2, '0'),
  name: '',
  alias: '',
  branch: '',
  relation: '',
  quote: '',
  note: '',
  signature: 'text',
  stampImage: '',
  postcardImage: '',
  linerImage: '',
  ...overrides,
});

export const RELATIONSHIP_LETTERS = [
  createLetter(1, { linerImage: '/rel-letter-1.jpg' }),
  createLetter(2, {
    postcardImage: '/rel-postcard-2.jpg',
    postcardPosition: 'center 24%',
    stampImage: '/rel-stamp-2.jpg',
  }),
  ...Array.from({ length: 33 }, (_, i) => createLetter(i + 3)),
];
