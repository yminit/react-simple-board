export const queryKeys = {
  posts: {
    all: ["posts"] as const,

    lists: () =>
      [...queryKeys.posts.all, "list"] as const,

    list: (page: number, search: string) =>
      [
        ...queryKeys.posts.lists(),
        { page, search },
      ] as const,

    detail: (id: string) =>
      [...queryKeys.posts.all, "detail", id] as const,
  },
};