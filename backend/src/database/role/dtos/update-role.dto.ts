import { InputType, Field, ID } from '@nestjs/graphql';
import { Types } from 'mongoose';
import { PagesInput, ModulesInput } from './create-role.dto';
@InputType()
export class UpdateRoleDto {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => [PagesInput!], { nullable: true })
  pages?: PagesInput[];
  @Field(() => [ModulesInput!], { nullable: true })
  modules?: ModulesInput[];
  @Field(() => Boolean, { nullable: true })
  status?: boolean;
}
