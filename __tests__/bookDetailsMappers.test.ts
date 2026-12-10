import { getDescription, mapWorkResponseToBookDetails } from '../src/features/books/mappers';

describe('book details mapping', () => {
  it('supports string and object descriptions', () => {
    expect(getDescription('A story')).toBe('A story');
    expect(getDescription({ value: 'A story' })).toBe('A story');
  });

  it('maps complete work data and safely handles missing fields', () => {
    expect(mapWorkResponseToBookDetails({ key: '/works/OL1W', title: 'Title', covers: [42], subjects: ['Fiction'], first_publish_date: '1901', description: { value: 'Summary' } }, ['Author'])).toEqual({
      id: 'OL1W', title: 'Title', authors: ['Author'], coverId: 42, description: 'Summary', subjects: ['Fiction'], firstPublishDate: '1901', year: 1901,
    });
    expect(mapWorkResponseToBookDetails({ key: '/works/OL2W' })).toEqual({ id: 'OL2W', title: 'Untitled', authors: [], coverId: undefined, description: undefined, subjects: [], firstPublishDate: undefined, year: undefined });
  });

  it('filters malformed subjects, authors and descriptions', () => {
    expect(mapWorkResponseToBookDetails({
      key: '/works/OL3W',
      title: 'Edge case',
      authors: [{ author: { key: '/authors/A1' } }],
      subjects: ['Fiction', { name: 'Adventure' }, { name: '' }, 42],
      description: { value: '  ' },
      first_publish_date: 'unknown',
      covers: ['bad', null],
    }, ['', 'Author'])).toEqual({
      id: 'OL3W', title: 'Edge case', authors: ['Author'], coverId: undefined,
      description: undefined, subjects: ['Fiction', 'Adventure'], firstPublishDate: 'unknown', year: undefined,
    });
  });
});
