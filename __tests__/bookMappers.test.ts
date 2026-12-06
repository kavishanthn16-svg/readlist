import { extractWorkId, mapOpenLibraryDoc, mapSearchResponseToBooks } from '../src/features/books/mappers';

describe('book mappers', () => {
  it('extracts a work ID from a valid key', () => {
    expect(extractWorkId('/works/OL123W')).toBe('OL123W');
  });

  it('maps title, multiple authors, cover and publication year', () => {
    expect(mapOpenLibraryDoc({ key: '/works/OL123W', title: 'A Book', author_name: ['First Author', 'Second Author'], cover_i: 42, first_publish_year: 2020 })).toEqual({ id: 'OL123W', title: 'A Book', authors: ['First Author', 'Second Author'], coverId: 42, year: 2020 });
  });

  it('handles missing optional fields', () => {
    expect(mapOpenLibraryDoc({ key: '/works/OL123W', title: 'A Book' })).toEqual({ id: 'OL123W', title: 'A Book', authors: [], coverId: undefined, year: undefined });
  });

  it('rejects invalid or missing work keys', () => {
    expect(mapOpenLibraryDoc({ key: 'OL123W', title: 'Invalid' })).toBeUndefined();
    expect(mapOpenLibraryDoc({ title: 'Missing key' })).toBeUndefined();
  });

  it('maps empty search results to an empty list', () => {
    expect(mapSearchResponseToBooks({ docs: [] })).toEqual([]);
    expect(mapSearchResponseToBooks({})).toEqual([]);
  });
});
