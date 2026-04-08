import { Field, ObjectType } from '@nestjs/graphql';
import { Category } from 'src/database/category/category.model';

@ObjectType()
export class CategoryEntity {
  @Field(() => String!)
  id: string;

  @Field(() => String!)
  name: string;

  @Field(() => Boolean!)
  status: boolean;

  @Field(() => String, { nullable: true })
  createdAt: string;

  @Field(() => String, { nullable: true })
  updatedAt: string;
}

@ObjectType()
export class CategoryResponse {
  @Field(() => Boolean!)
  success: boolean;

  @Field(() => String!)
  message: string;

  @Field(() => CategoryEntity, { nullable: true })
  data: CategoryEntity | null;
}

@ObjectType()
export class CategoriesResponse {
  @Field(() => Boolean!)
  success: boolean;

  @Field(() => String!)
  message: string;

  @Field(() => [CategoryEntity!]!)
  data: CategoryEntity[];

  @Field(() => Number!)
  currentPage: number;

  @Field(() => Number!)
  totalPages: number;

  @Field(() => Number!)
  rows: number;

  @Field(() => Number!)
  total: number;
}
