import path from 'node:path';

// Các đường dẫn thư mục dùng chung trong dự án
export const ROOT_DIR = path.join(import.meta.dirname, '..', '..');
export const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
export const DATA_DIR = path.join(ROOT_DIR, 'src', 'data');
export const VIEWS_DIR = path.join(ROOT_DIR, 'src', 'views');
export const BOOTSTRAP_DIR = path.join(ROOT_DIR, 'node_modules', 'bootstrap', 'dist');
