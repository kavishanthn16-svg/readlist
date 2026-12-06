export function getBookCoverUrl(coverId?: number): string | undefined {
  return typeof coverId === 'number'
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : undefined;
}
