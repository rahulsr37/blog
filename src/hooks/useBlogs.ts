import { useCallback, useEffect, useState } from "react";
import type { Blog, BlogDraft } from "../types/blog";
import { generateId, loadBlogs, saveBlogs } from "../utils/storage";

const STORAGE_EVENT = "blog.posts.changed";

export function useBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>(() => loadBlogs());

  useEffect(() => {
    const sync = () => setBlogs(loadBlogs());
    window.addEventListener(STORAGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(STORAGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const persist = useCallback((next: Blog[]) => {
    saveBlogs(next);
    setBlogs(next);
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }, []);

  const createBlog = useCallback(
    (draft: BlogDraft): Blog => {
      const blog: Blog = {
        id: generateId(),
        title: draft.title.trim(),
        content: draft.content,
        createdAt: new Date().toISOString(),
      };
      persist([blog, ...loadBlogs()]);
      return blog;
    },
    [persist],
  );

  const updateBlog = useCallback(
    (id: string, draft: BlogDraft): Blog | null => {
      const current = loadBlogs();
      const index = current.findIndex((b) => b.id === id);
      if (index === -1) return null;
      const updated: Blog = {
        ...current[index],
        title: draft.title.trim(),
        content: draft.content,
        updatedAt: new Date().toISOString(),
      };
      const next = [...current];
      next[index] = updated;
      persist(next);
      return updated;
    },
    [persist],
  );

  const deleteBlog = useCallback(
    (id: string) => {
      persist(loadBlogs().filter((b) => b.id !== id));
    },
    [persist],
  );

  const getBlog = useCallback(
    (id: string): Blog | undefined => blogs.find((b) => b.id === id),
    [blogs],
  );

  return { blogs, createBlog, updateBlog, deleteBlog, getBlog };
}
