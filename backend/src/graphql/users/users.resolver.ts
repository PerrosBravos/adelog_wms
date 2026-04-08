import {
  Resolver,
  Query,
  Mutation,
  Args,
  Context,
  ResolveField,
  Parent,
  ID,
} from '@nestjs/graphql';
import { UsersService } from './users.service';
import {
  LoginResponse,
  UserEntity,
  UserResponse,
  UsersResponse,
} from './entities/user.entity';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { PaginationInput } from '../inputs/pagination.input';
import {
  PagesResponse,
  RoleResponse,
  RolesResponse,
} from './entities/role.entity';
import { Types } from 'mongoose';
import { CreateRoleInput } from './dto/create-role.input';
import { UpdateRoleInput } from './dto/update-role.input';
import { UseGuards } from '@nestjs/common';
import {
  GuardPermissionRequested,
  RequireAuthGuard,
} from 'src/auth/auth-guard';
import { PermissionEnum, ModuleEnum } from 'src/common/enums';
import { pages } from '../../common/constants';
@Resolver()
export class UsersResolver {
  constructor(private readonly usersService: UsersService) { }

  @Query(() => LoginResponse, { name: 'login' })
  login(
    @Args('email', { type: () => String! }) email: string,
    @Args('password', { type: () => String! }) password: string,
  ) {
    return this.usersService.login(email, password);
  }
  @Query(() => UserResponse, { name: 'currentUser' })
  currentUser(@Context('req') req) {
    return this.usersService.currentUser(req['currentUser']?.id);
  }

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.USER)
  @UseGuards(RequireAuthGuard)
  @Query(() => UsersResponse, {
    name: 'getUsers',
    description: 'Get users paginated',
  })
  getUsers(@Args('paginationInput') paginationInput: PaginationInput) {
    return this.usersService.getUsers({
      ...paginationInput,
      filter: paginationInput.filter
        ? {
          $or: [
            { name: { $regex: paginationInput.filter, $options: 'i' } },
            { lastName: { $regex: paginationInput.filter, $options: 'i' } },
            { email: { $regex: paginationInput.filter, $options: 'i' } },
            { phone: { $regex: paginationInput.filter, $options: 'i' } },
          ],
        }
        : {},
    });
  }
  @Query(() => UserResponse, {
    name: 'getUserById',
    description: 'Get user by id',
  })
  getUserById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.usersService.getUserById(id);
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.CONFIGURATION)
  @UseGuards(RequireAuthGuard)
  @Query(() => RolesResponse, {
    name: 'getRoles',
    description: 'Get roles paginated',
  })
  getRoles(
    @Args('paginationInput') paginationInput: PaginationInput,
  ) {
    return this.usersService.getRoles(paginationInput);
  }
  @Query(() => RoleResponse, {
    name: 'getRoleById',
    description: 'Get role by id endpoint',
  })
  getRoleById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.usersService.getRoleById(id);
  }
  @Query(() => [PagesResponse!]!, {
    name: 'getPages',
    description: 'Get pages',
  })
  getPages() {
    return pages;
  }
  // MUTATIONS
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.USER)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => UserResponse, { name: 'createUser' })
  createUser(
    @Args('createUserInput') createUserInput: CreateUserInput,
    @Context('req') req,
  ) {
    return this.usersService.createUser({
      ...createUserInput,
      createdBy: req['currentUser']?.id || null,
    });
  }
  @Mutation(() => UserResponse, { name: 'updateUser' })
  updateUser(@Args('updateUserInput') updateUserInput: UpdateUserInput) {
    return this.usersService.updateUser(updateUserInput);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.USER)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => UserResponse, { name: 'deleteUser', description: 'Soft delete user by setting status to false' })
  deleteUser(@Args('id', { type: () => ID }) id: Types.ObjectId) {
    return this.usersService.deleteUser(id);
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.USER)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => RoleResponse, { name: 'createRole' })
  createRole(
    @Args('createRoleInput') createRoleInput: CreateRoleInput,
    @Context('req') req,
  ) {
    return this.usersService.createRole({
      ...createRoleInput,
      createdBy: req['currentUser']?.id || null,
    });
  }
  @Mutation(() => RoleResponse, { name: 'updateRole' })
  updateRole(@Args('updateRoleInput') updateRoleInput: UpdateRoleInput) {
    return this.usersService.updateRole(updateRoleInput);
  }
}
@Resolver(UserEntity)
export class UserResolver {
  constructor(private readonly usersService: UsersService) { }
  @ResolveField()
  async roleInfo(@Parent() user: UserEntity) {
    const { roleId } = user;
    const role = await this.usersService.getRoleById(roleId);
    return role.data || null;
  }
}
