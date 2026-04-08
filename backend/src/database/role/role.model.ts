import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { PagesEnum, ModuleEnum, PermissionEnum } from 'src/common/enums';
import { BaseDocument } from '../generic/base-document.generic';
import { Field, ID, ObjectType } from '@nestjs/graphql';

export type RoleDocument = HydratedDocument<Role>;
@ObjectType()
@Schema({ timestamps: true, id: true })
export class Role extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Field(() => String!)
  @Prop()
  name: string;
  @Field(() => String!)
  @Prop()
  code: string;
  @Field(() => [Pages!], { nullable: false })
  @Prop({ type: Types.Array, default: [] })
  pages: Pages[];
  @Field(() => [Modules]!, { nullable: false })
  @Prop({ type: Types.Array, default: [] })
  modules: Modules[];
  @Field(() => String, { nullable: true })
  @Prop({ default: null })
  description?: string;
  @Field(() => Boolean!, { nullable: false })
  @Prop({ default: true })
  status: boolean;
  @Field(() => Number, { nullable: true })
  usersCount?: number;
}

export const RoleSchema = SchemaFactory.createForClass(Role);

@ObjectType()
@Schema({ _id: false })
export class Pages {
  @Field(() => String!)
  @Prop()
  url: string;
  @Field(() => PagesEnum!)
  @Prop()
  page: PagesEnum;
}
@ObjectType()
@Schema({ _id: false })
export class Modules {
  @Field(() => ModuleEnum!)
  @Prop()
  module: ModuleEnum;
  @Field(() => PermissionEnum!)
  @Prop()
  permission: PermissionEnum;
}
