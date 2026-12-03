import { useEffect } from "react";
import { useSearchParams } from "react-router";

import PostCard from "../../components/posts/PostCard";
import Pagination from "../../components/posts/Pagination";

import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import { usePostsQuery } from "../../hooks/queries/usePostsQuery";
import { usePostFilterStore } from "../../store/usePostFilterStore";

export default function PostListPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = Number(searchParams.get("page"));

  const page = Number.isSafeInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

  const search = usePostFilterStore((state) => state.search);

  const setSearch = usePostFilterStore((state) => state.setSearch);

  const resetSearch = usePostFilterStore((state) => state.resetSearch);

  const debouncedSearch = useDebouncedValue(search.trim(), 300);

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
    isPlaceholderData,
  } = usePostsQuery({
    page,
    search: debouncedSearch,
  });

  const posts = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;

  const isSearchDebouncing = search.trim() !== debouncedSearch;

  const isUpdating = isSearchDebouncing || isFetching || isPlaceholderData;

  useEffect(() => {
    if (!data || isPlaceholderData) {
      return;
    }

    const lastPage = Math.max(1, data.totalPages);

    if (page > lastPage) {
      setSearchParams(
        (previous) => {
          const params = new URLSearchParams(previous);

          if (lastPage === 1) {
            params.delete("page");
          } else {
            params.set("page", String(lastPage));
          }

          return params;
        },
        { replace: true },
      );
    }
  }, [data, isPlaceholderData, page, setSearchParams]);

  function handlePageChange(nextPage: number) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) {
      return;
    }

    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      if (nextPage === 1) {
        params.delete("page");
      } else {
        params.set("page", String(nextPage));
      }

      return params;
    });
  }

  function handleSearchChange(value: string) {
    setSearch(value);

    setSearchParams(
      (previous) => {
        const params = new URLSearchParams(previous);
        params.delete("page");
        return params;
      },
      { replace: true },
    );
  }

  function handleResetSearch() {
    resetSearch();

    setSearchParams(
      (previous) => {
        const params = new URLSearchParams(previous);
        params.delete("page");
        return params;
      },
      { replace: true },
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-bold">게시글 목록</h1>

      {!isPending && !isError && !isUpdating && (
        <p className="mt-4 text-gray-500">총 {total}개의 게시글</p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder="제목 또는 내용을 검색하세요."
          aria-label="게시글 검색"
          className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <button
          type="button"
          onClick={handleResetSearch}
          disabled={!search}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          초기화
        </button>
      </div>

      {isPending && (
        <p role="status" className="mt-6 text-gray-500">
          게시글을 불러오는 중입니다.
        </p>
      )}

      {isError && (
        <div className="mt-6">
          <p role="alert" className="text-red-600">
            {error.message}
          </p>

          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-4 rounded-lg bg-gray-900 px-4 py-2 text-white"
          >
            다시 시도
          </button>
        </div>
      )}

      {!isPending && !isError && (
        <>
          {isUpdating && (
            <p role="status" className="mt-4 text-sm text-gray-500">
              게시글을 업데이트하는 중입니다.
            </p>
          )}

          {debouncedSearch && !isUpdating && (
            <p className="mt-4 text-sm text-gray-500">검색 결과 {total}개</p>
          )}

          {!isUpdating && posts.length === 0 ? (
            <div className="mt-6 rounded-lg border border-gray-200 bg-white p-8 text-center text-gray-500">
              {debouncedSearch
                ? "검색 결과가 없습니다."
                : "등록된 게시글이 없습니다."}
            </div>
          ) : (
            <div
              aria-busy={isUpdating}
              className={isUpdating ? "opacity-60" : undefined}
            >

              {posts.length > 0 && (
                <ul className="mt-6 space-y-4">
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </ul>
              )}

              {!isSearchDebouncing && !isPlaceholderData && (
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  disabled={isUpdating || page > totalPages}
                />
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}
