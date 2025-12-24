// 用户相关类型
export interface User {
  id: number
  email: string
  username: string
  nickname: string | null
  avatar: string | null
  role: 'USER' | 'ADMIN' | 'SUPER_ADMIN'
  status: number
  createdAt: string
  updatedAt: string
}

export interface LoginParams {
  username: string
  password: string
}

export interface RegisterParams {
  email: string
  username: string
  password: string
  nickname?: string
}

// 文章相关类型
export interface Post {
  id: number
  title: string
  content: string | null
  summary: string | null
  coverImage: string | null
  published: boolean
  viewCount: number
  publishedAt: string | null
  createdAt: string
  updatedAt: string
  author: Pick<User, 'id' | 'username' | 'nickname' | 'avatar'>
  tags: Array<{ tag: Tag }>
  _count?: { comments: number }
}

export interface CreatePostParams {
  title: string
  content?: string
  summary?: string
  coverImage?: string
  published?: boolean
  tagIds?: number[]
}

export interface UpdatePostParams extends Partial<CreatePostParams> {}

// 标签类型
export interface Tag {
  id: number
  name: string
  color: string | null
}

// 通用分页响应
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// API 响应格式
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
  timestamp: string
}
