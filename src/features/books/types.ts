export interface Book {
  id: string;
  title: string;
  authors: string[];
  coverId?: number;
  year?: number;
}

export interface BookDetails extends Book {
  description?: string;
  subjects: string[];
  firstPublishDate?: string;
}
