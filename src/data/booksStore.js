import { books as seedBooks, BOOK_CATEGORIES } from './books';

const STORAGE_KEY = 'chc_admin_books_override_v1';

export function getBooks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedBooks;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return seedBooks;
  } catch {
    return seedBooks;
  }
}

export function saveBooks(nextBooks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBooks));
}

export function resetBooks() {
  localStorage.removeItem(STORAGE_KEY);
}

export { BOOK_CATEGORIES };
