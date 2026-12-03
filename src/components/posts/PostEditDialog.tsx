import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";

import PostForm from "./PostForm";
import { useUpdatePost } from "../../hooks/mutations/useUpdatePost";

import type { CreatePostDto, Post } from "../../types";

interface PostEditDialogProps {
  post: Post;
}

export default function PostEditDialog({ post }: PostEditDialogProps) {
  const [open, setOpen] = useState(false);

  const { mutateAsync, isPending } = useUpdatePost();

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) {
      return;
    }

    setOpen(nextOpen);
  };

  const handleUpdate = async (data: CreatePostDto) => {
    await mutateAsync({
      id: post.id,
      data,
    });

    setOpen(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          수정
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50" />

        <Dialog.Content
          onEscapeKeyDown={(event) => {
            if (isPending) {
              event.preventDefault();
            }
          }}
          onPointerDownOutside={(event) => {
            if (isPending) {
              event.preventDefault();
            }
          }}
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl bg-white shadow-xl focus:outline-none"
        >
          <div className="border-b border-gray-200 px-5 py-4 sm:px-6">
            <Dialog.Title className="text-xl font-bold text-gray-900">
              게시글 수정
            </Dialog.Title>

            <Dialog.Description className="mt-1 text-sm text-gray-500">
              제목과 내용을 수정할 수 있습니다.
            </Dialog.Description>
          </div>

          <div className="overflow-y-auto p-5 sm:p-6">
            {open && (
              <PostForm
                initialValues={{
                  title: post.title,
                  content: post.content,
                }}
                onSubmit={handleUpdate}
                onCancel={() => setOpen(false)}
                submitLabel="수정 완료"
                isPending={isPending}
              />
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
