import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../../lib/queryKeys";
import { getPost } from "../../api/posts";

export function usePostQuery(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.posts.detail(id ?? ""),
    queryFn: () => {
      if (!id) {
        throw new Error("게시글 ID가 없습니다.");
      }

      return getPost(id);
    },
    enabled: Boolean(id),
  });
}
