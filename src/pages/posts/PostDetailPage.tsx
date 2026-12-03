import { Link, useParams } from "react-router";

import PostEditDialog from "../../components/posts/PostEditDialog";
import PostDeleteDialog from "../../components/posts/PostDeleteDialog";
import { usePostQuery } from "../../hooks/queries/usePostQuery";
import { ApiError } from "../../lib/api";

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();

  const { data: post, isPending, isError, error, refetch } = usePostQuery(id);

  if (!id) {
    return (
      <section className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <h1 className="text-xl font-bold">잘못된 게시글 주소입니다.</h1>

        <Link
          to="/"
          className="mt-6 inline-block text-blue-600 hover:underline"
        >
          목록으로 돌아가기
        </Link>
      </section>
    );
  }

  if (isPending) {
    return (
      <p role="status" className="text-gray-500">
        게시글을 불러오는 중입니다.
      </p>
    );
  }

  if (isError) {
    const isNotFound = error instanceof ApiError && error.status === 404;

    return (
      <section className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <h1 className="text-xl font-bold">
          {isNotFound
            ? "게시글을 찾을 수 없습니다."
            : "게시글을 불러오지 못했습니다."}
        </h1>

        <p role="alert" className="mt-3 text-sm text-gray-500">
          {error.message}
        </p>

        {!isNotFound && (
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-6 rounded-lg bg-gray-900 px-4 py-2 text-sm text-white"
          >
            다시 시도
          </button>
        )}

        <div className="mt-6">
          <Link to="/" className="text-sm text-blue-600 hover:underline">
            목록으로 돌아가기
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 sm:p-8">
      <header className="border-b border-gray-200 pb-6">
        {post.isSeed && (
          <span className="inline-block rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
            기본 게시글
          </span>
        )}

        <h1 className="mt-3 text-2xl font-bold wrap-break-word text-gray-900 sm:text-3xl">
          {post.title}
        </h1>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500">
          <time dateTime={post.createdAt}>
            작성일 {new Date(post.createdAt).toLocaleString("ko-KR")}
          </time>

          <time dateTime={post.updatedAt}>
            수정일 {new Date(post.updatedAt).toLocaleString("ko-KR")}
          </time>
        </div>
      </header>

      <div className="min-h-40 py-8">
        <p className="leading-7 wrap-break-word whitespace-pre-wrap text-gray-700">
          {post.content}
        </p>
      </div>

      <footer className="flex flex-wrap justify-between gap-3 border-t border-gray-200 pt-6">
        <Link
          to="/"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          목록으로
        </Link>

        {!post.isSeed && (
          <div className="flex items-center gap-3">
            <PostEditDialog post={post} />
            <PostDeleteDialog postId={post.id} />
          </div>
        )}
      </footer>
    </article>
  );
}
