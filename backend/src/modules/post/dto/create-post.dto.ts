import { IsString, IsNotEmpty, IsOptional, IsBoolean, MaxLength, IsArray, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({ description: '文章标题', example: '我的第一篇文章' })
  @IsString()
  @IsNotEmpty({ message: '标题不能为空' })
  @MaxLength(200, { message: '标题长度不能超过200字符' })
  title: string;

  @ApiProperty({ description: '文章内容', required: false })
  @IsOptional()
  @IsString()
  content?: string;

  @ApiProperty({ description: '文章摘要', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  summary?: string;

  @ApiProperty({ description: '封面图片', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  coverImage?: string;

  @ApiProperty({ description: '是否发布', default: false })
  @IsOptional()
  @IsBoolean()
  published?: boolean;

  @ApiProperty({ description: '标签 ID 列表', required: false, type: [Number] })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  tagIds?: number[];
}
