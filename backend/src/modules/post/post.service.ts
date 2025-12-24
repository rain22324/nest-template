import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}

  /**
   * 创建文章
   */
  async create(authorId: number, createPostDto: CreatePostDto) {
    const { tagIds, ...postData } = createPostDto;

    return this.prisma.post.create({
      data: {
        ...postData,
        authorId,
        publishedAt: postData.published ? new Date() : null,
        tags: tagIds
          ? {
              create: tagIds.map((tagId) => ({
                tag: { connect: { id: tagId } },
              })),
            }
          : undefined,
      },
      include: {
        author: {
          select: { id: true, username: true, nickname: true, avatar: true },
        },
        tags: {
          include: { tag: true },
        },
      },
    });
  }

  /**
   * 获取文章列表（分页）
   */
  async findAll(params: {
    skip?: number;
    take?: number;
    published?: boolean;
    authorId?: number;
    keyword?: string;
  }) {
    const { skip = 0, take = 10, published, authorId, keyword } = params;

    const where: any = {};

    if (published !== undefined) {
      where.published = published;
    }

    if (authorId) {
      where.authorId = authorId;
    }

    if (keyword) {
      where.OR = [
        { title: { contains: keyword } },
        { content: { contains: keyword } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.post.findMany({
        skip,
        take,
        where,
        orderBy: { createdAt: 'desc' },
        include: {
          author: {
            select: { id: true, username: true, nickname: true, avatar: true },
          },
          tags: {
            include: { tag: true },
          },
          _count: {
            select: { comments: true },
          },
        },
      }),
      this.prisma.post.count({ where }),
    ]);

    return {
      data,
      total,
      page: Math.floor(skip / take) + 1,
      pageSize: take,
      totalPages: Math.ceil(total / take),
    };
  }

  /**
   * 获取单篇文章
   */
  async findOne(id: number, incrementView = true) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: {
        author: {
          select: { id: true, username: true, nickname: true, avatar: true },
        },
        tags: {
          include: { tag: true },
        },
        comments: {
          where: { parentId: null },
          include: {
            author: {
              select: { id: true, username: true, nickname: true, avatar: true },
            },
            replies: {
              include: {
                author: {
                  select: { id: true, username: true, nickname: true, avatar: true },
                },
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!post) {
      throw new NotFoundException('文章不存在');
    }

    // 增加浏览量
    if (incrementView) {
      await this.prisma.post.update({
        where: { id },
        data: { viewCount: { increment: 1 } },
      });
    }

    return post;
  }

  /**
   * 更新文章
   */
  async update(id: number, userId: number, updatePostDto: UpdatePostDto) {
    const post = await this.prisma.post.findUnique({ where: { id } });

    if (!post) {
      throw new NotFoundException('文章不存在');
    }

    if (post.authorId !== userId) {
      throw new ForbiddenException('无权修改此文章');
    }

    const { tagIds, ...postData } = updatePostDto;

    // 如果更新标签，先删除旧的关联
    if (tagIds) {
      await this.prisma.postTag.deleteMany({ where: { postId: id } });
    }

    return this.prisma.post.update({
      where: { id },
      data: {
        ...postData,
        publishedAt: postData.published ? new Date() : post.publishedAt,
        tags: tagIds
          ? {
              create: tagIds.map((tagId) => ({
                tag: { connect: { id: tagId } },
              })),
            }
          : undefined,
      },
      include: {
        author: {
          select: { id: true, username: true, nickname: true, avatar: true },
        },
        tags: {
          include: { tag: true },
        },
      },
    });
  }

  /**
   * 删除文章
   */
  async remove(id: number, userId: number, isAdmin = false) {
    const post = await this.prisma.post.findUnique({ where: { id } });

    if (!post) {
      throw new NotFoundException('文章不存在');
    }

    if (!isAdmin && post.authorId !== userId) {
      throw new ForbiddenException('无权删除此文章');
    }

    return this.prisma.post.delete({ where: { id } });
  }
}
