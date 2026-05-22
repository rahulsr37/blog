import { Link, useNavigate } from "react-router-dom";
import { BlogForm } from "../components/BlogForm";
import { useBlogs } from "../hooks/useBlogs";
import type { BlogDraft } from "../types/blog";

export function CreateBlogPage() {
  const navigate = useNavigate();
  const { createBlog } = useBlogs();

  const handleSubmit = (draft: BlogDraft) => {
    createBlog(draft);
    navigate("/");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-900">
          ← Back to posts
        </Link>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          New blog post
        </h1>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <BlogForm
          submitLabel="Publish"
          onSubmit={handleSubmit}
          onCancel={() => navigate("/")}
          draftKey="blog.draft.create"
        />
      </div>
    </div>
  );
}
