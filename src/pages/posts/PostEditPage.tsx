import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";

import { usePostQuery } from "../../hooks/queries/usePostQuery";
import { useUpdatePost } from "../../hooks/mutations/useUpdatePost";
import { ApiError } from "../../lib/api";

import type { Post } from "../../types";

interface EditFormProps {
  post: Post;
}

function EditForm({ post }: EditFormProps) {
  const navigate = useNavigate();

  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const [submitError, setSubmitError] = useState("");

  const { mutateAsync, isPending } = useUpdatePost();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPending) {
      return;
    }

    setSubmitError("");

    const data = {
      title: title.trim(),
      content: content.trim(),
    };

    if (!data.title || !data.content) {
      setSubmitError("제목과 내용을 입력해 주세요.");
      return;
    }

    try {
      const updatedPost = await mutateAsync({
        id: post.id,
        data,
      });

      navigate(`/posts/${updatedPost.id}`);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "게시글 수정 중 오류가 발생했습니다.",
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 space-y-6 rounded-xl border border-gray-200 bg-white p-5 sm:p-8"
    >
      <div>
        <label
          htmlFor="edit-title"
          className="block text-sm font-medium text-gray-700"
        >
          제목
        </label>

        <input
          id="edit-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          disabled={isPending}
          required
          className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
        />
      </div>

      <div>
        <label
          htmlFor="edit-content"
          className="block text-sm font-medium text-gray-700"
        >
          내용
        </label>

        <textarea
          id="edit-content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          disabled={isPending}
          required
          rows={12}
          className="mt-2 w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm leading-6 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
        />
      </div>

      {submitError && (
        <p role="alert" className="text-sm text-red-600">
          {submitError}
        </p>
      )}

      <div className="flex justify-end gap-3 border-t border-gray-200 pt-6">
        <Link
          to={`/posts/${post.id}`}
          aria-disabled={isPending}
          onClick={(event) => {
            if (isPending) {
              event.preventDefault();
            }
          }}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          취소
        </Link>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "수정 중..." : "수정 완료"}
        </button>
      </div>
    </form>
  );
}

export default function PostEditPage() {
  const { id } = useParams<{ id: string }>();

  const { data: post, isPending, isError, error, refetch } = usePostQuery(id);

  if (!id) {
    return (
      <section>
        <h1 className="text-2xl font-bold">잘못된 게시글 주소입니다.</h1>

        <Link to="/" className="mt-4 inline-block text-blue-600">
          목록으로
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
      <section className="rounded-xl border border-gray-200 bg-white p-8">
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
            className="mt-4 rounded-lg bg-gray-900 px-4 py-2 text-sm text-white"
          >
            다시 시도
          </button>
        )}

        <Link to="/" className="mt-4 block text-sm text-blue-600">
          목록으로
        </Link>
      </section>
    );
  }

  if (post.isSeed) {
    return (
      <section className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <h1 className="text-xl font-bold">수정할 수 없는 게시글입니다.</h1>

        <p className="mt-3 text-sm text-gray-500">
          기본 게시글은 수정할 수 없습니다.
        </p>

        <Link
          to={`/posts/${post.id}`}
          className="mt-6 inline-block text-blue-600 hover:underline"
        >
          게시글로 돌아가기
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">게시글 수정</h1>

      <EditForm key={post.id} post={post} />
    </section>
  );
}
