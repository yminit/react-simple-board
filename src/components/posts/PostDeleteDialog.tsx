import { useState } from "react";
import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { useNavigate } from "react-router";

import { useDeletePost } from "../../hooks/mutations/useDeletePost";

interface PostDeleteDialogProps {
  postId: string;
}

export default function PostDeleteDialog({ postId }: PostDeleteDialogProps) {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const { mutateAsync, isPending } = useDeletePost();

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) {
      return;
    }

    if (nextOpen) {
      setDeleteError("");
    }

    setOpen(nextOpen);
  };

  const handleDelete = async () => {
    if (isPending) {
      return;
    }

    setDeleteError("");

    try {
      await mutateAsync(postId);

      setOpen(false);
      navigate("/");
    } catch (error) {
      setDeleteError(
        error instanceof Error
          ? error.message
          : "게시글 삭제 중 오류가 발생했습니다.",
      );
    }
  };

  return (
    <AlertDialog.Root open={open} onOpenChange={handleOpenChange}>
      <AlertDialog.Trigger asChild>
        <button
          type="button"
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          삭제
        </button>
      </AlertDialog.Trigger>

      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-40 bg-black/50" />

        <AlertDialog.Content
          onEscapeKeyDown={(event) => {
            if (isPending) {
              event.preventDefault();
            }
          }}
          className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6 shadow-xl focus:outline-none"
        >
          <AlertDialog.Title className="text-lg font-bold text-gray-900">
            게시글 삭제
          </AlertDialog.Title>

          <AlertDialog.Description className="mt-3 text-sm leading-6 text-gray-600">
            게시글을 삭제하시겠습니까? 삭제한 게시글은 복구할 수 없습니다.
          </AlertDialog.Description>

          {deleteError && (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {deleteError}
            </p>
          )}

          <div className="mt-6 flex justify-end gap-3">
            <AlertDialog.Cancel asChild>
              <button
                type="button"
                disabled={isPending}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                취소
              </button>
            </AlertDialog.Cancel>

            <AlertDialog.Action asChild>
              <button
                type="button"
                disabled={isPending}
                onClick={(event) => {
                  event.preventDefault();
                  void handleDelete();
                }}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPending ? "삭제 중..." : "삭제"}
              </button>
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
