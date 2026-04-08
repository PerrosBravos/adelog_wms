import { Types } from 'mongoose';
import { InputType, Field, ID } from '@nestjs/graphql';
import { ModuleEnum, PagesEnum, PermissionEnum } from 'src/common/enums';

@InputType()
export class CreateRoleDto {
  @Field(() => String!)
  name: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => [PagesInput!]!)
  pages: PagesInput[];
  @Field(() => [ModulesInput!]!)
  modules: ModulesInput[];
  @Field(() => Boolean, { nullable: false })
  status: boolean;
  @Field(() => ID, { nullable: true })
  createdBy: Types.ObjectId | null;
}

@InputType()
export class PagesInput {
  @Field(() => String!)
  url: string;
  @Field(() => PagesEnum!)
  page: PagesEnum;
}
@InputType()
export class ModulesInput {
  @Field(() => ModuleEnum!)
  module: ModuleEnum;
  @Field(() => PermissionEnum!)
  permission: PermissionEnum;
}
