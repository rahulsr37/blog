import { Link, useNavigate, useParams } from "react-router-dom";
import { BlogForm } from "../components/BlogForm";
import { useBlogs } from "../hooks/useBlogs";
import type { BlogDraft } from "../types/blog";

export function EditBlogPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getBlog, updateBlog } = useBlogs();
  const blog = id ? getBlog(id) : undefined;

  if (!blog) {
    return (
      <div className="text-center text-slate-500">
        <p>Post not found.</p>
        <Link
          to="/"
          className="mt-2 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          ← Back to posts
        </Link>
      </div>
    );
  }

  const handleSubmit = (draft: BlogDraft) => {
    updateBlog(blog.id, draft);
    navigate(`/blog/${blog.id}`);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <Link
          to={`/blog/${blog.id}`}
          className="text-sm text-slate-500 hover:text-slate-900"
        >
          ← Back to post
        </Link>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          Edit post
        </h1>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <BlogForm
          initial={{ title: blog.title, content: blog.content }}
          submitLabel="Save changes"
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/blog/${blog.id}`)}
        />
      </div>
    </div>
  );
}
