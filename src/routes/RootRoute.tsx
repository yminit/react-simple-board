import { Navigate, Route, Routes } from "react-router";

import Layout from "../components/layout/Layout";
import PostListPage from "../pages/posts/PostListPage";
import PostDetailPage from "../pages/posts/PostDetailPage";
import PostCreatePage from "../pages/posts/PostCreatePage";
// import PostEditPage from "../pages/posts/PostEditPage";

export default function RootRoute() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<PostListPage />} />
        <Route path="posts/new" element={<PostCreatePage />} />
        <Route path="posts/:id" element={<PostDetailPage />} />
        {/* <Route path="posts/edit/:id" element={<PostEditPage />} /> */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
