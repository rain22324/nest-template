import { http } from './request'
import type { Post, PaginatedResponse, CreatePostParams, UpdatePostParams } from '@/types'

export const postApi = {
  /**
   * 获取文章列表
   */
  getList(params: {
    page?: number
    pageSize?: number
    published?: boolean
    keyword?: string
  }): Promise<PaginatedResponse<Post>> {
    return http.get('/posts', { params })
  },

  /**
   * 获取文章详情
   */
  getById(id: number): Promise<Post> {
    return http.get(`/posts/${id}`)
  },

  /**
   * 创建文章
   */
  create(data: CreatePostParams): Promise<Post> {
    return http.post('/posts', data)
  },

  /**
   * 更新文章
   */
  update(id: number, data: UpdatePostParams): Promise<Post> {
    return http.patch(`/posts/${id}`, data)
  },

  /**
   * 删除文章
   */
  delete(id: number): Promise<void> {
    return http.delete(`/posts/${id}`)
  },
}
