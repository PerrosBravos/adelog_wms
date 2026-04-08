import { InputType, Field } from '@nestjs/graphql';
import {
  PagesInput,
  ModulesInput,
} from 'src/database/role/dtos/create-role.dto';

@InputType()
export class CreateRoleInput {
  @Field(() => String!)
  name: string;
  @Field(() => String!)
  code: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => [PagesInput!]!)
  pages: PagesInput[];
  @Field(() => [ModulesInput!]!)
  modules: ModulesInput[];
  @Field(() => Boolean, { nullable: false })
  status: boolean;
}
