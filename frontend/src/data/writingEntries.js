const createChapter = (num, overrides = {}) => ({
  id: num,
  code: String(num).padStart(2, '0'),
  label: `Chương ${String(num).padStart(2, '0')}`,
  title: '',
  subtitle: '',
  date: '',
  content: '',
  ...overrides,
});

const createEntry = (num, accent, overrides = {}) => ({
  id: num,
  code: String(num).padStart(2, '0'),
  title: '',
  subtitle: '',
  date: '',
  coverImage: '',
  accent,
  content: '',
  chapters: Array.from({ length: 8 }, (_, i) => createChapter(i + 1)),
  ...overrides,
});

export const WRITING_ERAS = [
  {
    key: 'co-dai',
    code: '0.1',
    title: 'Cổ Đại',
    subtitle: 'Bút mặc cổ phong · Sơn thủy nhân gian',
    image: '/writing-01-codai.jpg',
    theme: 'era-codai',
    entries: [
      createEntry(1, '#4f6d82'),
      createEntry(2, '#6d7a69'),
      createEntry(3, '#8a7a5c'),
      createEntry(4, '#3f5666'),
      createEntry(5, '#2b343b'),
    ],
  },
  {
    key: 'can-hien-dai',
    code: '0.2',
    title: 'Cận Hiện Đại',
    subtitle: 'Dân quốc hoài niệm · Khói sương cũ',
    image: '/writing-02-canhiendai.jpg',
    theme: 'era-canhiendai',
    entries: [
      createEntry(1, '#8c7a49'),
      createEntry(2, '#5e5a50'),
      createEntry(3, '#7b5346'),
      createEntry(4, '#4c575c'),
      createEntry(5, '#2c2923'),
    ],
  },
  {
    key: 'hien-dai',
    code: '0.3',
    title: 'Hiện Đại',
    subtitle: 'Đô thị đương đại · Sắc mực tĩnh lặng',
    image: '/writing-03-hiendai.jpg',
    theme: 'era-hiendai',
    entries: [
      createEntry(1, '#1d4ed8'),
      createEntry(2, '#3c4043'),
      createEntry(3, '#b8322a'),
      createEntry(4, '#1b1d20'),
      createEntry(5, '#2c3539'),
    ],
  },
];
