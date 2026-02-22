import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock } from "lucide-react"
import type { PostMeta } from "@/types/post"

interface PostCardProps {
  post: PostMeta
}

function estimateReadingTime(summary: string): number {
  const words = summary.split(" ").length
  return Math.max(1, Math.round(words / 200))
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.slug}`} className="group block h-full">
      <Card className="hover:border-primary/40 flex h-full flex-col overflow-hidden border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <CardHeader className="pb-3">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {post.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <h2 className="group-hover:text-primary line-clamp-2 text-lg leading-snug font-semibold transition-colors">
            {post.title}
          </h2>
        </CardHeader>

        <CardContent className="flex-1 pb-4">
          <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
            {post.summary}
          </p>
        </CardContent>

        <CardFooter className="bg-muted/20 border-t pt-0">
          <div className="flex w-full items-center justify-between pt-3">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={post.author.avatar} alt={post.author.name} />
                <AvatarFallback className="text-xs">
                  {post.author.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="text-muted-foreground text-xs">
                {post.author.name}
              </span>
            </div>
            <div className="text-muted-foreground flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {new Date(post.date).toLocaleDateString("ko-KR", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {estimateReadingTime(post.summary)}분
              </span>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  )
}
