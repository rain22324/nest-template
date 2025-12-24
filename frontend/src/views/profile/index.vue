<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { http } from '@/api/request'
import type { FormInstance, FormRules } from 'element-plus'

const userStore = useUserStore()

const formRef = ref<FormInstance>()
const loading = ref(false)

const formData = reactive({
  nickname: userStore.userInfo?.nickname || '',
  avatar: userStore.userInfo?.avatar || '',
  phone: '',
})

const rules: FormRules = {
  nickname: [{ max: 30, message: '昵称长度不能超过30个字符', trigger: 'blur' }],
}

const handleSave = async () => {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  try {
    await http.patch(`/users/${userStore.userInfo?.id}`, formData)
    await userStore.fetchUserInfo()
    ElMessage.success('保存成功')
  } catch {
    // 错误已在拦截器中处理
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="profile-page">
    <el-row :gutter="20">
      <!-- 用户信息卡片 -->
      <el-col :span="8">
        <div class="user-card card">
          <div class="avatar-wrapper">
            <el-avatar :size="100" :src="userStore.userInfo?.avatar || undefined">
              {{ userStore.userInfo?.nickname?.charAt(0) || 'U' }}
            </el-avatar>
          </div>
          <h2 class="username">{{ userStore.userInfo?.nickname || userStore.userInfo?.username }}</h2>
          <p class="email">{{ userStore.userInfo?.email }}</p>
          <div class="info-list">
            <div class="info-item">
              <span class="label">用户名</span>
              <span class="value">{{ userStore.userInfo?.username }}</span>
            </div>
            <div class="info-item">
              <span class="label">角色</span>
              <el-tag size="small">{{ userStore.userInfo?.role }}</el-tag>
            </div>
            <div class="info-item">
              <span class="label">注册时间</span>
              <span class="value">{{ new Date(userStore.userInfo?.createdAt || '').toLocaleDateString('zh-CN') }}</span>
            </div>
          </div>
        </div>
      </el-col>

      <!-- 编辑表单 -->
      <el-col :span="16">
        <div class="edit-card card">
          <h3>编辑资料</h3>
          <el-form
            ref="formRef"
            :model="formData"
            :rules="rules"
            label-width="80px"
            style="max-width: 500px"
          >
            <el-form-item label="昵称" prop="nickname">
              <el-input v-model="formData.nickname" placeholder="请输入昵称" />
            </el-form-item>

            <el-form-item label="头像" prop="avatar">
              <el-input v-model="formData.avatar" placeholder="请输入头像 URL" />
            </el-form-item>

            <el-form-item label="手机号" prop="phone">
              <el-input v-model="formData.phone" placeholder="请输入手机号" />
            </el-form-item>

            <el-form-item>
              <el-button type="primary" :loading="loading" @click="handleSave">
                保存修改
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<style lang="scss" scoped>
.profile-page {
  .user-card {
    text-align: center;
    padding: 30px 20px;

    .avatar-wrapper {
      margin-bottom: 15px;
    }

    .username {
      font-size: 20px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 5px;
    }

    .email {
      font-size: 14px;
      color: #909399;
      margin-bottom: 20px;
    }

    .info-list {
      text-align: left;
      border-top: 1px solid #e4e7ed;
      padding-top: 20px;

      .info-item {
        display: flex;
        justify-content: space-between;
        padding: 10px 0;
        border-bottom: 1px solid #f5f7fa;

        .label {
          color: #909399;
        }

        .value {
          color: #303133;
        }
      }
    }
  }

  .edit-card {
    h3 {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 1px solid #e4e7ed;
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
