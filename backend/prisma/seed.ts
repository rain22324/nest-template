import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 开始填充数据...');

  // 创建管理员用户
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      username: 'admin',
      password: hashedPassword,
      nickname: '管理员',
      role: 'ADMIN',
      status: 1,
    },
  });

  console.log('✅ 创建管理员:', admin.username);

  // 创建测试用户
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      username: 'testuser',
      password: await bcrypt.hash('user123', 10),
      nickname: '测试用户',
      role: 'USER',
      status: 1,
    },
  });

  console.log('✅ 创建测试用户:', user.username);

  // 创建标签
  const tags = await Promise.all(
    ['技术', '前端', '后端', 'NestJS', 'Vue3', 'Prisma'].map((name) =>
      prisma.tag.upsert({
        where: { name },
        update: {},
        create: { name, color: `#${Math.floor(Math.random() * 16777215).toString(16)}` },
      }),
    ),
  );

  console.log('✅ 创建标签:', tags.length, '个');

  // 创建示例文章
  const post = await prisma.post.upsert({
    where: { id: 1 },
    update: {},
    create: {
      title: '欢迎使用 NestJS + Prisma 全栈模板',
      content: `
# 欢迎使用

这是一个基于 **NestJS + Vue3 + Prisma** 的全栈项目模板。

## 技术栈

- 后端: NestJS + Prisma + MySQL
- 前端: Vue3 + Vite + Pinia
- 认证: JWT

## 快速开始

1. 安装依赖
2. 配置数据库
3. 运行项目

祝你开发愉快！🎉
      `,
      summary: '这是一个基于 NestJS + Vue3 + Prisma 的全栈项目模板',
      published: true,
      publishedAt: new Date(),
      authorId: admin.id,
    },
  });

  // 关联标签
  for (const tag of tags.slice(0, 3)) {
    await prisma.postTag.upsert({
      where: { postId_tagId: { postId: post.id, tagId: tag.id } },
      update: {},
      create: { postId: post.id, tagId: tag.id },
    });
  }

  console.log('✅ 创建示例文章:', post.title);

  console.log('🎉 数据填充完成！');
}

main()
  .catch((e) => {
    console.error('❌ 填充失败:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
