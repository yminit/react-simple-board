import { Link, Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 py-4 sm:px-6">
          <Link to="/" className="text-lg font-bold text-gray-900 sm:text-xl">
            Simple Board
          </Link>

          <Link
            to="/posts/new"
            className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            글쓰기
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 md:py-8">
        <Outlet />
      </main>
    </div>
  );
}
