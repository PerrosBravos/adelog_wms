import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { Field, Float, ID, ObjectType } from '@nestjs/graphql';
import { ProductTypeEnum } from 'src/common/enums';

export type VariantDocument = HydratedDocument<Variant>;
@ObjectType('Product', { description: 'Product' })
@Schema({ timestamps: true, id: true })
export class Variant extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Field(() => String!)
  @Prop({ default: '' })
  externalVariantId: string;
  @Field(() => String, { nullable: true })
  @Prop()
  productTitle: string | null;
  @Field(() => String, { nullable: true })
  @Prop({ default: null })
  category: string | null;
  @Field(() => String!)
  @Prop()
  externalProductId: string;
  @Field(() => String, { nullable: true })
  @Prop({ default: null })
  description: string | null;
  @Field(() => String)
  @Prop()
  code: string;
  originalData: JSON;
  @Field(() => Float, { nullable: true })
  @Prop({ type: Number, default: null })
  height: number | null;

  @Field(() => Float, { nullable: true })
  @Prop({ type: Number, default: null })
  length: number | null;

  @Field(() => Float, { nullable: true })
  @Prop({ type: Number, default: null })
  width: number | null;
  @Field(() => Float, { nullable: true })
  @Prop({ type: Number, default: null })
  weight: number | null;
  @Field(() => ProductTypeEnum, { nullable: false })
  @Prop({ required: true })
  productType: ProductTypeEnum;
  @Field(() => Boolean, { nullable: false })
  @Prop({ type: Boolean, default: true })
  barcodeMandatory: boolean;
  @Field(() => Float, { nullable: true })
  @Prop({ type: Number, default: null })
  defaultBatchHeight: number | null;

  @Field(() => Float, { nullable: true })
  @Prop({ type: Number, default: null })
  defaultBatchLength: number | null;

  @Field(() => Float, { nullable: true })
  @Prop({ type: Number, default: null })
  defaultBatchWidth: number | null;
  @Field(() => Float, { nullable: true })
  @Prop({ type: Number, default: null })
  defaultBatchWeight?: number | null;
}

export const VariantSchema = SchemaFactory.createForClass(Variant);
