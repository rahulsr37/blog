import { useEffect, useState } from "react";
import type { BlogDraft } from "../types/blog";

interface BlogFormProps {
  initial?: BlogDraft;
  submitLabel: string;
  onSubmit: (draft: BlogDraft) => void;
  onCancel: () => void;
  draftKey?: string;
}

export function BlogForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
  draftKey,
}: BlogFormProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!draftKey || initial) return;
    const raw = localStorage.getItem(draftKey);
    if (!raw) return;
    try {
      const draft = JSON.parse(raw) as BlogDraft;
      setTitle(draft.title ?? "");
      setContent(draft.content ?? "");
    } catch {
      // ignore
    }
  }, [draftKey, initial]);

  useEffect(() => {
    if (!draftKey) return;
    if (!title && !content) {
      localStorage.removeItem(draftKey);
      return;
    }
    localStorage.setItem(draftKey, JSON.stringify({ title, content }));
  }, [draftKey, title, content]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }
    if (!content.trim()) {
      setError("Please enter some content.");
      return;
    }
    setError(null);
    onSubmit({ title, content });
    if (draftKey) localStorage.removeItem(draftKey);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="title"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your post a title"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>
      <div>
        <label
          htmlFor="content"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Content{" "}
          <span className="font-normal text-slate-400">(Markdown supported)</span>
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={14}
          placeholder={"# Hello\n\nWrite your post here. Use **bold**, _italic_, lists and `code`."}
          className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm leading-relaxed text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>
      {error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
