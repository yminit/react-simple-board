export interface Post {
  id: string;
  title: string;
  content: string;
  isSeed: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CreatePostDto = Pick<Post, "title" | "content">;

export type UpdatePostDto = Partial<CreatePostDto>;

export type PostSummary = Pick<
  Post,
  "id" | "title" | "isSeed" | "createdAt" | "updatedAt"
> & {
  preview: string;
};

export interface PaginatedPosts {
  items: PostSummary[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface GetPostsParams {
  page: number;
  search: string;
}
