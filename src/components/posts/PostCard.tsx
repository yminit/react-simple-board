import { Link } from "react-router";

import { formatDate } from "../../lib/formatDate";

import type { PostSummary } from "../../types";

interface PostCardProps {
  post: PostSummary;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <li>
      <Link
        to={`/posts/${post.id}`}
        className="block rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-blue-300 hover:bg-blue-50/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:p-6"
      >
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-semibold break-all text-gray-900">
            {post.title}
          </h2>

          {post.isSeed && (
            <span className="shrink-0 rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
              기본 게시글
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-6 wrap-break-word whitespace-pre-line text-gray-600">
          {post.preview}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-gray-500">
          <time dateTime={post.createdAt}>
            작성일 {formatDate(post.createdAt)}
          </time>
        </div>
      </Link>
    </li>
  );
}
