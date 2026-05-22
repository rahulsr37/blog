import { Link, Outlet } from "react-router-dom";

export function Layout() {
  return (
    <div className="min-h-full">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link
            to="/"
            className="text-xl font-semibold tracking-tight text-slate-900 hover:text-indigo-600"
          >
            Inkwell
          </Link>
          <nav className="text-sm text-slate-500">
            <Link to="/" className="hover:text-slate-900">
              All posts
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Outlet />
      </main>
      <footer className="mx-auto max-w-4xl px-4 py-8 text-center text-xs text-slate-400">
        Stored locally in your browser.
      </footer>
    </div>
  );
}
