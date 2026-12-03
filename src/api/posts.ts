import { apiRequest } from "../lib/api";
import type {
  Post,
  CreatePostDto,
  UpdatePostDto,
  GetPostsParams,
  PaginatedPosts,
} from "../types";

import { POSTS_PAGE_SIZE } from "../lib/pagination";

export function getPosts({
  page,
  search,
}: GetPostsParams): Promise<PaginatedPosts> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(POSTS_PAGE_SIZE),
  });

  const normalizedSearch = search.trim();

  if (normalizedSearch) {
    params.set("search", normalizedSearch);
  }

  return apiRequest<PaginatedPosts>(`/posts?${params.toString()}`);
}

export function getPost(id: string): Promise<Post> {
  return apiRequest<Post>(`/posts/${id}`);
}

export function createPost(data: CreatePostDto): Promise<Post> {
  return apiRequest<Post>("/posts", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updatePost(id: string, data: UpdatePostDto): Promise<Post> {
  return apiRequest<Post>(`/posts/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function deletePost(id: string): Promise<void> {
  return apiRequest<void>(`/posts/${id}`, {
    method: "DELETE",
  });
}
