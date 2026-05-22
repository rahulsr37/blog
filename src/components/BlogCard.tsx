import { Link } from "react-router-dom";
import type { Blog } from "../types/blog";
import { formatDate, getPreview } from "../utils/format";

interface BlogCardProps {
  blog: Blog;
}

export function BlogCard({ blog }: BlogCardProps) {
  return (
    <Link
      to={`/blog/${blog.id}`}
      className="group block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600">
          {blog.title || "Untitled"}
        </h2>
        <time className="shrink-0 text-xs text-slate-400">
          {formatDate(blog.createdAt)}
        </time>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {getPreview(blog.content) || "No content yet."}
      </p>
      <div className="mt-3 text-xs font-medium text-indigo-600 opacity-0 transition group-hover:opacity-100">
        Read more →
      </div>
    </Link>
  );
}
