import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth'
import type { User, LoginParams, RegisterParams } from '@/types'

export const useUserStore = defineStore('user', () => {
  // State
  const token = ref<string | null>(localStorage.getItem('token'))
  const userInfo = ref<User | null>(null)

  // Getters
  const isLoggedIn = computed(() => !!token.value)
  const isAdmin = computed(() => userInfo.value?.role === 'ADMIN' || userInfo.value?.role === 'SUPER_ADMIN')

  // Actions
  /**
   * 登录
   */
  async function login(params: LoginParams) {
    const res = await authApi.login(params)
    token.value = res.token
    userInfo.value = res.user
    localStorage.setItem('token', res.token)
    return res
  }

  /**
   * 注册
   */
  async function register(params: RegisterParams) {
    const res = await authApi.register(params)
    token.value = res.token
    userInfo.value = res.user
    localStorage.setItem('token', res.token)
    return res
  }

  /**
   * 获取用户信息
   */
  async function fetchUserInfo() {
    if (!token.value) return null
    try {
      const user = await authApi.getProfile()
      userInfo.value = user
      return user
    } catch (error) {
      logout()
      throw error
    }
  }

  /**
   * 登出
   */
  function logout() {
    token.value = null
    userInfo.value = null
    localStorage.removeItem('token')
  }

  /**
   * 刷新 Token
   */
  async function refreshToken() {
    const res = await authApi.refreshToken()
    token.value = res.token
    localStorage.setItem('token', res.token)
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    isAdmin,
    login,
    register,
    fetchUserInfo,
    logout,
    refreshToken,
  }
})
