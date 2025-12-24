import { http } from './request'
import type { User, LoginParams, RegisterParams } from '@/types'

interface AuthResponse {
  user: User
  token: string
}

export const authApi = {
  /**
   * 用户登录
   */
  login(data: LoginParams): Promise<AuthResponse> {
    return http.post('/auth/login', data)
  },

  /**
   * 用户注册
   */
  register(data: RegisterParams): Promise<AuthResponse> {
    return http.post('/auth/register', data)
  },

  /**
   * 获取当前用户信息
   */
  getProfile(): Promise<User> {
    return http.get('/auth/profile')
  },

  /**
   * 刷新 Token
   */
  refreshToken(): Promise<{ token: string }> {
    return http.post('/auth/refresh')
  },
}
