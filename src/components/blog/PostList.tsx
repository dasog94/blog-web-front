import { PostCard } from "./PostCard"
import type { PostMeta } from "@/types/post"

interface PostListProps {
  posts: PostMeta[]
}

export function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-muted-foreground py-20 text-center">
        <p className="text-lg font-medium">아직 포스트가 없습니다.</p>
        <p className="mt-1 text-sm">첫 번째 글을 작성해보세요!</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  )
}
