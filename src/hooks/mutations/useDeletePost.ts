import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deletePost } from "../../api/posts";
import { queryKeys } from "../../lib/queryKeys";

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePost,

    onSuccess: async (_data, id) => {
      queryClient.removeQueries({
        queryKey: queryKeys.posts.detail(id),
        exact: true,
      });

      await queryClient.invalidateQueries({
        queryKey: queryKeys.posts.lists(),
      });
    },
  });
}
