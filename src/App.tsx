import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { CreateBlogPage } from "./pages/CreateBlogPage";
import { BlogDetailPage } from "./pages/BlogDetailPage";
import { EditBlogPage } from "./pages/EditBlogPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreateBlogPage />} />
        <Route path="/blog/:id" element={<BlogDetailPage />} />
        <Route path="/blog/:id/edit" element={<EditBlogPage />} />
        <Route
          path="*"
          element={
            <div className="text-center text-slate-500">
              <p className="text-lg font-medium text-slate-700">
                Page not found
              </p>
              <a href="/" className="mt-2 inline-block text-indigo-600">
                ← Home
              </a>
            </div>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
