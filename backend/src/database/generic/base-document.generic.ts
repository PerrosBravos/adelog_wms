import { Field, ObjectType } from '@nestjs/graphql';
import { Schema, Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@ObjectType()
@Schema()
export class BaseDocument {
  @Field(() => Boolean!)
  @Prop({ default: true })
  status: boolean;
  @Prop({ default: false })
  deleted: boolean;
  @Prop({ default: null, type: Types.ObjectId })
  createdBy: Types.ObjectId | null;
  @Prop({ default: null, type: Types.ObjectId })
  deletedAt: Date | null;
  @Prop({ default: null, type: Types.ObjectId })
  deletedBy: Types.ObjectId | null;
  @Field(() => Date, { nullable: true })
  @Prop()
  createdAt: Date;
  @Field(() => Date, { nullable: true })
  @Prop()
  updatedAt: Date;
}
