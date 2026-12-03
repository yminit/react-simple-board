import { useId, useState } from "react";
import type { SubmitEvent } from "react";

import type { CreatePostDto } from "../../types";

interface PostFormProps {
  initialValues?: CreatePostDto;
  onSubmit: (data: CreatePostDto) => Promise<void>;
  onCancel: () => void;
  submitLabel: string;
  isPending: boolean;
}

export default function PostForm({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel,
  isPending,
}: PostFormProps) {
  const titleId = useId();
  const contentId = useId();

  const [title, setTitle] = useState(initialValues?.title ?? "");

  const [content, setContent] = useState(initialValues?.content ?? "");

  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPending) {
      return;
    }

    setSubmitError("");

    const data: CreatePostDto = {
      title: title.trim(),
      content: content.trim(),
    };

    if (!data.title || !data.content) {
      setSubmitError("제목과 내용을 입력해 주세요.");
      return;
    }

    try {
      await onSubmit(data);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "요청 처리 중 오류가 발생했습니다.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor={titleId}
          className="block text-sm font-medium text-gray-700"
        >
          제목
        </label>

        <input
          id={titleId}
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          disabled={isPending}
          required
          placeholder="제목을 입력하세요."
          className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
        />
      </div>

      <div>
        <label
          htmlFor={contentId}
          className="block text-sm font-medium text-gray-700"
        >
          내용
        </label>

        <textarea
          id={contentId}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          disabled={isPending}
          required
          rows={10}
          placeholder="내용을 입력하세요."
          className="mt-2 w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm leading-6 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
        />
      </div>

      {submitError && (
        <p role="alert" className="text-sm text-red-600">
          {submitError}
        </p>
      )}

      <div className="flex justify-end gap-3 border-t border-gray-200 pt-6">
        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          취소
        </button>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "처리 중..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
