import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updatePost } from "../../api/posts";
import { queryKeys } from "../../lib/queryKeys";

import type { UpdatePostDto } from "../../types";

interface UpdatePostVariables {
  id: string;
  data: UpdatePostDto;
}

export function useUpdatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdatePostVariables) => updatePost(id, data),
    onSuccess: async (post) => {
      queryClient.setQueryData(queryKeys.posts.detail(post.id), post);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.posts.lists(),
      });
    },
  });
}
