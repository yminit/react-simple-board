import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { queryKeys } from "../../lib/queryKeys";
import { getPosts } from "../../api/posts";

import type { GetPostsParams } from "../../types";

export function usePostsQuery({ page, search }: GetPostsParams) {
  return useQuery({
    queryKey: queryKeys.posts.list(page, search),
    queryFn: () =>
      getPosts({
        page,
        search,
      }),
    placeholderData: keepPreviousData,
  });
}
