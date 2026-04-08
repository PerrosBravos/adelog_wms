import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { Field, ID, ObjectType } from '@nestjs/graphql';

export type UserDocument = HydratedDocument<User>;
@ObjectType()
@Schema({ timestamps: true, id: true })
export class User extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Field(() => String!)
  @Prop()
  name: string;
  @Field(() => String!)
  @Prop()
  lastName: string;
  @Field(() => String!)
  @Prop({ unique: true, required: true })
  email: string;
  @Prop()
  password: string;
  @Field(() => String, { nullable: true })
  @Prop()
  phone?: string;
  @Prop({ default: null })
  @Field(() => Date, { nullable: true })
  lastLogin: Date | null;
  @Prop({ default: null })
  activeToken?: string;
  @Field(() => Boolean!, { nullable: false })
  @Prop({ default: false })
  isRoot: boolean;
  @Field(() => ID!)
  @Prop({ type: Types.ObjectId, ref: 'Role' })
  roleId: Types.ObjectId;
}

export const UserSchema = SchemaFactory.createForClass(User);
