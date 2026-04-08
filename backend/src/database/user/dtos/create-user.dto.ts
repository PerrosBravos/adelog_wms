import { Types } from 'mongoose';
import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class CreateUserDto {
  @Field(() => String)
  email: string;
  @Field(() => String)
  password: string;
  @Field(() => String)
  name: string;
  @Field(() => String)
  lastName: string;
  @Field(() => ID)
  roleId: Types.ObjectId;
  @Field(() => String, { nullable: true })
  phone?: string;
  @Field(() => Boolean, { nullable: false })
  isRoot: boolean;
  @Field(() => Boolean, { nullable: false })
  status: boolean;
  @Field(() => ID, { nullable: true })
  createdBy: Types.ObjectId | null;
}
