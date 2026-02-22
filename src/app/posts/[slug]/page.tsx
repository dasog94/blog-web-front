import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"
import type { Post } from "@/types/post"
import { notFound } from "next/navigation"

// 샘플 포스트 (추후 CMS/MDX 연동)
const SAMPLE_POST: Omit<Post, "slug"> = {
  title: "Next.js 16의 새로운 기능들 - Turbopack과 Server Actions",
  summary:
    "Next.js 16이 출시되며 Turbopack이 안정화되고 다양한 성능 향상이 이루어졌습니다.",
  content: `
## Turbopack 정식 지원

Next.js 16에서 Turbopack이 드디어 안정화되어 기본 번들러로 사용할 수 있게 되었습니다.
Turbopack은 Webpack과 비교해 빌드 속도가 최대 10배 빠릅니다.

## Server Actions 개선

Server Actions의 API가 더욱 직관적으로 개선되었으며, 
스트리밍 응답과 낙관적 업데이트가 더 쉬워졌습니다.

## Partial Prerendering (PPR)

정적 셸과 동적 컨텐츠를 하나의 페이지에서 혼합할 수 있는 PPR이 더욱 안정화되었습니다.
  `.trim(),
  date: "2026-02-20",
  tags: ["Next.js", "React", "웹개발"],
  author: { name: "DevLog", bio: "풀스택 개발자" },
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  // 실제 앱에서는 slug로 포스트를 조회
  if (!slug) notFound()
  return {
    title: SAMPLE_POST.title,
    description: SAMPLE_POST.summary,
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  if (!slug) notFound()

  const post = { ...SAMPLE_POST, slug }

  return (
    <article className="mx-auto max-w-2xl px-4 py-12">
      {/* Back */}
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" size="sm" className="-ml-2 gap-1.5">
            <ArrowLeft className="h-3.5 w-3.5" />
            목록으로
          </Button>
        </Link>
      </div>

      {/* Tags */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {post.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Title */}
      <h1 className="mb-4 text-3xl leading-snug font-bold tracking-tight">
        {post.title}
      </h1>

      {/* Meta */}
      <div className="mb-8 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback>
              {post.author.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{post.author.name}</p>
            {post.author.bio && (
              <p className="text-muted-foreground text-xs">{post.author.bio}</p>
            )}
          </div>
        </div>
        <Separator orientation="vertical" className="h-8" />
        <div className="text-muted-foreground flex items-center gap-3 text-sm">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(post.date).toLocaleDateString("ko-KR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />약 3분
          </span>
        </div>
      </div>

      <Separator className="mb-8" />

      {/* Content */}
      <div className="prose prose-zinc dark:prose-invert max-w-none">
        <p className="text-muted-foreground mb-6 text-base leading-relaxed">
          {post.summary}
        </p>
        <div className="text-foreground leading-relaxed whitespace-pre-line">
          {post.content}
        </div>
      </div>
    </article>
  )
}
