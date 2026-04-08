import { Types } from 'mongoose';
import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class UpdateUserDto {
  @Field(() => ID)
  id: Types.ObjectId;
  @Field(() => String, { nullable: true })
  password?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  lastName?: string;
  @Field(() => ID, { nullable: true })
  roleId?: Types.ObjectId;
  @Field(() => String, { nullable: true })
  phone?: string;
  @Field(() => Boolean, { nullable: true })
  isRoot?: boolean;
  @Field(() => Boolean, { nullable: true })
  status?: boolean;
}
