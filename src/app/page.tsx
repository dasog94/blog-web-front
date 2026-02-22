import { PostList } from "@/components/blog/PostList"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { PostMeta } from "@/types/post"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "DevLog",
  description: "개발 이야기를 나누는 블로그",
}

// 샘플 포스트 데이터 (추후 CMS/MDX/API로 교체)
const SAMPLE_POSTS: PostMeta[] = [
  {
    slug: "nextjs-16-new-features",
    title: "Next.js 16의 새로운 기능들 - Turbopack과 Server Actions",
    summary:
      "Next.js 16이 출시되며 Turbopack이 안정화되고 다양한 성능 향상이 이루어졌습니다. 이번 포스트에서는 주요 변경 사항과 마이그레이션 방법을 살펴봅니다.",
    date: "2026-02-20",
    tags: ["Next.js", "React", "웹개발"],
    author: { name: "DevLog", avatar: "" },
  },
  {
    slug: "shadcn-ui-deep-dive",
    title: "shadcn/ui 완전 정복 - 커스터마이징부터 배포까지",
    summary:
      "shadcn/ui는 복사-붙여넣기 방식의 컴포넌트 라이브러리로 완전한 소유권과 유연한 커스터마이징을 가능하게 합니다. 실전 예제와 함께 알아봅니다.",
    date: "2026-02-18",
    tags: ["shadcn/ui", "UI", "Tailwind"],
    author: { name: "DevLog", avatar: "" },
  },
  {
    slug: "typescript-tips-2026",
    title: "2026년 TypeScript 실전 팁 모음",
    summary:
      "TypeScript 5.x의 최신 기능들과 함께 실무에서 바로 적용할 수 있는 패턴과 팁을 정리했습니다. satisfies 연산자, const assertions, 그리고 새로운 유틸리티 타입들을 다룹니다.",
    date: "2026-02-15",
    tags: ["TypeScript", "JavaScript"],
    author: { name: "DevLog", avatar: "" },
  },
  {
    slug: "react-server-components",
    title: "React Server Components 실전 가이드",
    summary:
      "RSC는 서버에서 렌더링되는 컴포넌트로 번들 크기를 줄이고 성능을 향상시킵니다. 클라이언트 컴포넌트와의 경계를 설계하는 방법을 알아봅니다.",
    date: "2026-02-10",
    tags: ["React", "RSC", "성능"],
    author: { name: "DevLog", avatar: "" },
  },
  {
    slug: "tailwind-v4-migration",
    title: "Tailwind CSS v4 마이그레이션 실전기",
    summary:
      "Tailwind v4는 PostCSS를 버리고 Oxide 엔진으로 전환하며 성능이 크게 향상되었습니다. v3에서 v4로 마이그레이션하는 과정에서 겪은 이슈들을 공유합니다.",
    date: "2026-02-05",
    tags: ["Tailwind CSS", "CSS", "마이그레이션"],
    author: { name: "DevLog", avatar: "" },
  },
  {
    slug: "webview-app-blog",
    title: "웹 블로그를 WebView 앱으로 - React Native 연동",
    summary:
      "Next.js로 만든 블로그를 React Native WebView로 감싸 앱으로 배포하는 방법을 설명합니다. safe area, 딥링크, 메시지 브릿지 설정까지 포함합니다.",
    date: "2026-02-01",
    tags: ["WebView", "React Native", "모바일"],
    author: { name: "DevLog", avatar: "" },
  },
]

const ALL_TAGS = Array.from(new Set(SAMPLE_POSTS.flatMap((p) => p.tags)))

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {/* Hero */}
      <section className="mb-12">
        <h1 className="mb-3 text-4xl font-bold tracking-tight">
          안녕하세요, DevLog입니다 👋
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          개발하며 배운 것들을 기록합니다. Next.js, React, TypeScript, 그리고 웹
          생태계 전반을 다룹니다.
        </p>
      </section>

      <Separator className="mb-8" />

      {/* Tag Filter (정적 표시, 추후 클라이언트 필터링 연동) */}
      <section className="mb-8">
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" className="cursor-pointer">
            전체
          </Badge>
          {ALL_TAGS.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="hover:bg-secondary cursor-pointer transition-colors"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </section>

      {/* Post List */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">최근 포스트</h2>
          <span className="text-muted-foreground text-sm">
            총 {SAMPLE_POSTS.length}편
          </span>
        </div>
        <PostList posts={SAMPLE_POSTS} />
      </section>
    </div>
  )
}
