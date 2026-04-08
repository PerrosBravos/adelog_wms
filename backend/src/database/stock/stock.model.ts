import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { Warehouse } from '../warehouse/warehouse.model';
import { ProductTypeEnum } from 'src/common/enums';
import { Variant } from '../variant/variant.model';

@ObjectType()
@Schema({ _id: false })
export class Batch {
  @Field(() => ID!)
  @Prop({ type: Types.ObjectId, required: true, default: new Types.ObjectId() })
  id: Types.ObjectId;
  @Field(() => String!)
  @Prop()
  batchBarcode: string;
  @Prop()
  @Field(() => Number!)
  stockQty: number;
  @Prop([String])
  @Field(() => [String!]!)
  stockBarCodes: string[];
  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  height: number | null;

  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  length: number | null;

  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  width: number | null;
  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  weight: number | null;
  @Field(() => Date, { nullable: true })
  @Prop()
  createdAt: Date;
  @Prop({ type: Types.ObjectId })
  createdBy: Types.ObjectId | null;
}
export const BatchSchema = SchemaFactory.createForClass(Batch);

export type StockDocument = HydratedDocument<Stock>;

@ObjectType('Stock', { description: 'Stock from a warehouse' })
@Schema({ timestamps: true, id: true })
export class Stock extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Field(() => Float!)
  @Prop({ default: 0 })
  alertStock: number;
  @Field(() => String!)
  @Prop()
  // stockId from bsale
  code: string;
  @Field(() => Float!)
  @Prop()
  qty: number;
  @Field(() => ID!)
  @Prop({ type: Types.ObjectId, ref: Warehouse.name })
  warehouseId: Types.ObjectId;
  @Field(() => ID!)
  @Prop({ type: Types.ObjectId, ref: 'Variant' })
  variantId: Types.ObjectId;
  @Field(() => String!)
  @Prop()
  sku: string;
  @Prop()
  externalQuantity: number;
  @Field(() => Float!)
  @Prop()
  externalQuantityReserved: number;
  @Field(() => Float!)
  @Prop()
  externalQuantityAvailable: number;
  @Field(() => Float!)
  @Prop()
  externalQuantityLastUpdated: Date;
  @Field(() => [String])
  @Prop({ type: Types.Array, default: [] })
  stockBarCodes: string[];
  @Field(() => [Batch])
  @Prop({ type: [BatchSchema], default: [] })
  batches: Batch[];
  @Field(() => ProductTypeEnum, { nullable: false })
  @Prop({ required: true })
  productType: ProductTypeEnum;
  @Field(() => Boolean, { nullable: false })
  @Prop({ type: Boolean, default: true })
  barcodeMandatory: boolean;
  @Field(() => Variant, { nullable: true })
  productInfo?: Variant;
}

export const StockSchema = SchemaFactory.createForClass(Stock);
