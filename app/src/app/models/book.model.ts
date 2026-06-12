export interface Book {
  id: string;
  title: string;
  author: string;
  totalPages: number;
  currentPage: number;
  comment: string;
  readPercentage: number;
  quotes: string[];
  readingProgress: ReadingProgress[];
}

export interface ReadingProgress {
  page: number;
  updatedAt: string;
}

export interface CreateBookRequest {
  title: string;
  author: string;
  totalPages: number;
  currentPage?: number;
  comment?: string;
}

export interface AddQuoteRequest {
  text: string;
}
