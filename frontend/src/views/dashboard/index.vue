<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Document, User, View, ChatDotRound } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { postApi } from '@/api/post'

const userStore = useUserStore()

// 统计数据
const stats = ref({
  totalPosts: 0,
  publishedPosts: 0,
  totalViews: 0,
  totalComments: 0,
})

// 最近文章
const recentPosts = ref<any[]>([])
const loading = ref(false)

// 获取数据
onMounted(async () => {
  loading.value = true
  try {
    const res = await postApi.getList({ page: 1, pageSize: 5 })
    recentPosts.value = res.data
    stats.value.totalPosts = res.total
    stats.value.publishedPosts = res.data.filter((p: any) => p.published).length
    stats.value.totalViews = res.data.reduce((sum: number, p: any) => sum + p.viewCount, 0)
    stats.value.totalComments = res.data.reduce((sum: number, p: any) => sum + (p._count?.comments || 0), 0)
  } catch {
    // 忽略错误
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="dashboard">
    <!-- 欢迎信息 -->
    <div class="welcome-card">
      <div class="welcome-content">
        <h1>欢迎回来，{{ userStore.userInfo?.nickname || userStore.userInfo?.username }}！</h1>
        <p>今天是 {{ new Date().toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}</p>
      </div>
      <div class="welcome-icon">
        👋
      </div>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <div class="stat-card" style="--accent-color: #409eff;">
          <div class="stat-icon">
            <el-icon :size="24"><Document /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.totalPosts }}</div>
            <div class="stat-label">文章总数</div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card" style="--accent-color: #67c23a;">
          <div class="stat-icon">
            <el-icon :size="24"><Document /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.publishedPosts }}</div>
            <div class="stat-label">已发布</div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card" style="--accent-color: #e6a23c;">
          <div class="stat-icon">
            <el-icon :size="24"><View /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.totalViews }}</div>
            <div class="stat-label">总浏览量</div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card" style="--accent-color: #f56c6c;">
          <div class="stat-icon">
            <el-icon :size="24"><ChatDotRound /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.totalComments }}</div>
            <div class="stat-label">评论数量</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 最近文章 -->
    <div class="recent-posts card">
      <div class="card-header">
        <h3>最近文章</h3>
        <router-link to="/posts" class="view-all">查看全部</router-link>
      </div>

      <el-table :data="recentPosts" v-loading="loading" style="width: 100%">
        <el-table-column prop="title" label="标题" min-width="200">
          <template #default="{ row }">
            <router-link :to="`/posts/${row.id}/edit`" class="post-title">
              {{ row.title }}
            </router-link>
          </template>
        </el-table-column>
        <el-table-column prop="published" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.published ? 'success' : 'info'" size="small">
              {{ row.published ? '已发布' : '草稿' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="viewCount" label="浏览" width="100" align="center" />
        <el-table-column prop="createdAt" label="创建时间" width="180">
          <template #default="{ row }">
            {{ new Date(row.createdAt).toLocaleString('zh-CN') }}
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.dashboard {
  .welcome-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 12px;
    color: #fff;
    margin-bottom: 20px;

    h1 {
      font-size: 24px;
      font-weight: 600;
      margin-bottom: 8px;
    }

    p {
      opacity: 0.9;
    }

    .welcome-icon {
      font-size: 48px;
    }
  }

  .stats-row {
    margin-bottom: 20px;
  }

  .stat-card {
    display: flex;
    align-items: center;
    padding: 20px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);

    .stat-icon {
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--accent-color) 10%, transparent);
      color: var(--accent-color);
      border-radius: 10px;
      margin-right: 15px;
    }

    .stat-info {
      .stat-value {
        font-size: 24px;
        font-weight: 600;
        color: #303133;
      }

      .stat-label {
        font-size: 14px;
        color: #909399;
      }
    }
  }

  .recent-posts {
    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;

      h3 {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
      }

      .view-all {
        font-size: 14px;
        color: #409eff;

        &:hover {
          text-decoration: underline;
        }
      }
    }

    .post-title {
      color: #303133;

      &:hover {
        color: #409eff;
      }
    }
  }
}

.card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
</style>
