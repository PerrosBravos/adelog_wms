import {
  CanActivate,
  ExecutionContext,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { Reflector, ModuleRef } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import { UserRepository } from 'src/database/user/user.repository';
import { ModuleEnum, PermissionEnum } from 'src/common/enums';
import { RoleRepository } from 'src/database/role/role.repository';
export const GuardPermissionRequested = (
  permission: PermissionEnum,
  action: ModuleEnum,
) => SetMetadata('actionGuard', { permission, action });

@Injectable()
export class RequireAuthGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private moduleRef: ModuleRef,
  ) { }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const guard = this.reflector.get<{
      permission: PermissionEnum;
      action: ModuleEnum;
    }>('actionGuard', context.getHandler());
    if (!guard) return false;
    // const operation = this.reflector.get<EntityOperationEnum>(
    //   'operation',
    //   context.getHandler(),
    // );

    const ctx = GqlExecutionContext.create(context);

    const req = ctx.getContext().req;
    const { permission, action } = guard;

    // Check if currentUser exists
    if (!req['currentUser'] || !req['currentUser'].id) {
      return false;
    }

    // get user
    const user = await this.moduleRef
      .get(UserRepository, { strict: false })
      .getUserByArgs({
        _id: req['currentUser'].id,
      });
    if (!user) return false;
    if (user.isRoot) return true;
    // get role
    const role = await this.moduleRef
      .get(RoleRepository, { strict: false })
      .getRoleById(user.roleId);
    if (!role) return false;
    // check permission
    const permissionIndex = role.modules.findIndex((p) => {
      if (p.module !== action) return false;
      if (permission === p.permission) {
        return true;
      } else if (
        permission === PermissionEnum.R &&
        p.permission === PermissionEnum.RW
      ) {
        return true;
      } else {
        return false;
      }
    });
    if (permissionIndex === -1) return false;
    return true;
  }
}
