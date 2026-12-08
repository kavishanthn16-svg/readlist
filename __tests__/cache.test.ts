import { appStorage } from '../src/services/mmkvStorage';
import { loadDetails, loadList, saveDetails, saveList } from '../src/features/books/cache';
import type { Book, BookDetails } from '../src/features/books/types';

const storage = appStorage as unknown as { set: jest.Mock; getString: jest.Mock; remove: jest.Mock };
const book: Book = { id: 'OL1W', title: 'Book', authors: ['Author'], coverId: 10, year: 2020 };
const details: BookDetails = { ...book, description: 'Summary', subjects: ['Fiction'], firstPublishDate: '2020' };

describe('book cache', () => {
  beforeEach(() => {
    storage.remove('readlist.cache.v1.list.fiction');
    storage.remove('readlist.cache.v1.list.history');
    storage.remove('readlist.cache.v1.list.missing');
    storage.remove('readlist.cache.v1.details.OL1W');
    jest.clearAllMocks();
  });

  it('saves and loads independent list query snapshots with timestamps', () => {
    saveList('fiction', [book], 1000);
    saveList('history', [], 2000);

    expect(loadList('fiction')).toEqual({ version: 1, queryKey: 'fiction', books: [book], savedAt: 1000 });
    expect(loadList('history')).toEqual({ version: 1, queryKey: 'history', books: [], savedAt: 2000 });
  });

  it('saves and loads details snapshots', () => {
    saveDetails(book.id, details, 3000);
    expect(loadDetails(book.id)).toEqual({ version: 1, id: book.id, data: details, savedAt: 3000 });
  });

  it('returns null for missing, invalid and corrupted entries', () => {
    expect(loadList('missing')).toBeNull();
    storage.getString.mockReturnValueOnce('{bad json');
    expect(loadList('fiction')).toBeNull();
    storage.getString.mockReturnValueOnce(JSON.stringify({ version: 1, queryKey: 'fiction', books: [{ id: 'bad' }], savedAt: 1000 }));
    expect(loadList('fiction')).toBeNull();
    storage.getString.mockReturnValueOnce(JSON.stringify({ version: 1, id: book.id, data: details }));
    expect(loadDetails(book.id)).toBeNull();
  });

  it('swallows storage exceptions and rejects invalid writes', () => {
    storage.set.mockImplementationOnce(() => { throw new Error('storage unavailable'); });
    expect(() => saveList('fiction', [book], 1000)).not.toThrow();
    expect(() => saveList('fiction', [{ id: 'bad' } as Book], 1000)).not.toThrow();
    storage.getString.mockImplementationOnce(() => { throw new Error('storage unavailable'); });
    expect(loadDetails(book.id)).toBeNull();
  });
});
