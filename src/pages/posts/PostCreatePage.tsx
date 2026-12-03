import { useNavigate } from "react-router";
import PostForm from "../../components/posts/PostForm";
import { useCreatePost } from "../../hooks/mutations/useCreatePost";
import type { CreatePostDto } from "../../types";

export default function PostCreatePage() {
  const navigate = useNavigate();

  const { mutateAsync, isPending } = useCreatePost();

  const handleCreate = async (data: CreatePostDto) => {
    const post = await mutateAsync(data);
    navigate(`/posts/${post.id}`);
  };

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">게시글 등록</h1>

      <div>
        <PostForm
          onSubmit={handleCreate}
          onCancel={() => navigate("/")}
          submitLabel="등록"
          isPending={isPending}
        />
      </div>
    </section>
  );
}
