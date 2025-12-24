<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'
import { postApi } from '@/api/post'
import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()
const route = useRoute()

const formRef = ref<FormInstance>()
const loading = ref(false)
const saving = ref(false)

// 是否编辑模式
const isEdit = computed(() => !!route.params.id)
const postId = computed(() => Number(route.params.id))

// 表单数据
const formData = reactive({
  title: '',
  content: '',
  summary: '',
  coverImage: '',
  published: false,
})

const rules: FormRules = {
  title: [
    { required: true, message: '请输入文章标题', trigger: 'blur' },
    { max: 200, message: '标题长度不能超过200字符', trigger: 'blur' },
  ],
}

// 获取文章详情
const fetchPost = async () => {
  if (!isEdit.value) return

  loading.value = true
  try {
    const post = await postApi.getById(postId.value)
    formData.title = post.title
    formData.content = post.content || ''
    formData.summary = post.summary || ''
    formData.coverImage = post.coverImage || ''
    formData.published = post.published
  } catch {
    router.push('/posts')
  } finally {
    loading.value = false
  }
}

// 保存文章
const handleSave = async (publish = false) => {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  saving.value = true
  try {
    const data = {
      ...formData,
      published: publish ? true : formData.published,
    }

    if (isEdit.value) {
      await postApi.update(postId.value, data)
      ElMessage.success('保存成功')
    } else {
      await postApi.create(data)
      ElMessage.success('创建成功')
    }
    router.push('/posts')
  } catch {
    // 错误已在拦截器中处理
  } finally {
    saving.value = false
  }
}

// 返回
const handleBack = () => {
  router.push('/posts')
}

onMounted(() => {
  fetchPost()
})
</script>

<template>
  <div class="post-edit" v-loading="loading">
    <!-- 头部 -->
    <div class="page-header card">
      <el-button :icon="ArrowLeft" @click="handleBack">返回</el-button>
      <h2>{{ isEdit ? '编辑文章' : '创建文章' }}</h2>
      <div class="actions">
        <el-button @click="handleSave(false)" :loading="saving">保存草稿</el-button>
        <el-button type="primary" @click="handleSave(true)" :loading="saving">发布文章</el-button>
      </div>
    </div>

    <!-- 表单 -->
    <div class="form-container card">
      <el-form
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-width="80px"
        size="large"
      >
        <el-form-item label="标题" prop="title">
          <el-input
            v-model="formData.title"
            placeholder="请输入文章标题"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>

        <el-form-item label="摘要" prop="summary">
          <el-input
            v-model="formData.summary"
            type="textarea"
            placeholder="请输入文章摘要（选填）"
            :rows="3"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>

        <el-form-item label="封面图" prop="coverImage">
          <el-input
            v-model="formData.coverImage"
            placeholder="请输入封面图片 URL（选填）"
          />
        </el-form-item>

        <el-form-item label="内容" prop="content">
          <el-input
            v-model="formData.content"
            type="textarea"
            placeholder="请输入文章内容"
            :rows="15"
          />
        </el-form-item>

        <el-form-item label="状态">
          <el-switch
            v-model="formData.published"
            active-text="已发布"
            inactive-text="草稿"
          />
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.post-edit {
  .page-header {
    display: flex;
    align-items: center;
    margin-bottom: 20px;

    h2 {
      flex: 1;
      margin: 0 20px;
      font-size: 18px;
      font-weight: 600;
    }

    .actions {
      display: flex;
      gap: 10px;
    }
  }

  .form-container {
    :deep(.el-textarea__inner) {
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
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
