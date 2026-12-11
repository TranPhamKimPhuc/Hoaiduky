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
  ...Array.from({ length: 34 }, (_, i) => createLetter(i + 2)),
];
