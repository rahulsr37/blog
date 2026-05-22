import type { Blog } from "../types/blog";

const STORAGE_KEY = "blog.posts.v1";

export function loadBlogs(): Blog[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Blog[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBlogs(blogs: Blog[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
}

export function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
