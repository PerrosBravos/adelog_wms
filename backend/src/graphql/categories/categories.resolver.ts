import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { CategoriesService } from './categories.service';
import {
  CategoriesResponse,
  CategoryResponse,
} from './entities/category.entity';
import { PaginationInput } from '../inputs/pagination.input';
import { UseGuards } from '@nestjs/common';
import {
  GuardPermissionRequested,
  RequireAuthGuard,
} from 'src/auth/auth-guard';
import { PermissionEnum, ModuleEnum } from 'src/common/enums';
import { Types } from 'mongoose';
import { CreateCategoryInput } from './dto/create-category.input';
import { UpdateCategoryInput } from './dto/update-category.input';

@Resolver()
export class CategoriesResolver {
  constructor(private readonly categoriesService: CategoriesService) {}

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.PRODUCT)
  @UseGuards(RequireAuthGuard)
  @Query(() => CategoriesResponse, {
    name: 'getCategories',
    description: 'Get categories paginated',
  })
  getCategories(@Args('paginationInput') paginationInput: PaginationInput) {
    return this.categoriesService.getCategories(paginationInput);
  }

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.PRODUCT)
  @UseGuards(RequireAuthGuard)
  @Query(() => CategoriesResponse, {
    name: 'getAllCategories',
    description: 'Get all categories',
  })
  getAllCategories() {
    return this.categoriesService.getAllCategories();
  }

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.PRODUCT)
  @UseGuards(RequireAuthGuard)
  @Query(() => CategoryResponse, {
    name: 'getCategoryById',
    description: 'Get category by id',
  })
  getCategoryById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.categoriesService.getCategoryById(id.toString());
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.PRODUCT)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => CategoryResponse, {
    name: 'createCategory',
    description: 'Create category',
  })
  createCategory(@Args('createCategoryInput') createCategoryInput: CreateCategoryInput) {
    return this.categoriesService.createCategory(createCategoryInput);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.PRODUCT)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => CategoryResponse, {
    name: 'updateCategory',
    description: 'Update category',
  })
  updateCategory(
    @Args('id', { type: () => ID! }) id: Types.ObjectId,
    @Args('updateCategoryInput') updateCategoryInput: UpdateCategoryInput,
  ) {
    return this.categoriesService.updateCategory(id.toString(), updateCategoryInput);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.PRODUCT)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => CategoryResponse, {
    name: 'deleteCategory',
    description: 'Delete category',
  })
  deleteCategory(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.categoriesService.deleteCategory(id.toString());
  }
}
