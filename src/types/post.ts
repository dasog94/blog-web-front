export interface Post {
  slug: string
  title: string
  summary: string
  content: string
  date: string
  tags: string[]
  author: Author
  coverImage?: string
}

export interface Author {
  name: string
  avatar?: string
  bio?: string
}

export type PostMeta = Omit<Post, "content">
