import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

// 角色类型定义
export type Role = 'USER' | 'ADMIN' | 'SUPER_ADMIN';

/**
 * 角色权限装饰器
 * 
 * @example
 * @Roles('ADMIN', 'SUPER_ADMIN')
 * @Get('admin-only')
 * adminOnlyEndpoint() {}
 */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
