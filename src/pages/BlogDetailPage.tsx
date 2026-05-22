import { Link, useNavigate, useParams } from "react-router-dom";
import { MarkdownView } from "../components/MarkdownView";
import { useBlogs } from "../hooks/useBlogs";
import { formatDate } from "../utils/format";

export function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getBlog, deleteBlog } = useBlogs();
  const blog = id ? getBlog(id) : undefined;

  if (!blog) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-600">This post doesn't exist.</p>
        <Link
          to="/"
          className="mt-3 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          ← Back to posts
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Delete this post? This cannot be undone.",
    );
    if (!confirmed) return;
    deleteBlog(blog.id);
    navigate("/");
  };

  return (
    <article className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-900">
          ← All posts
        </Link>
        <div className="flex gap-2">
          <Link
            to={`/blog/${blog.id}/edit`}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>

      <header className="mb-6 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          {blog.title}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Published {formatDate(blog.createdAt)}
          {blog.updatedAt && blog.updatedAt !== blog.createdAt && (
            <span> · Updated {formatDate(blog.updatedAt)}</span>
          )}
        </p>
      </header>

      <MarkdownView content={blog.content} />
    </article>
  );
}
