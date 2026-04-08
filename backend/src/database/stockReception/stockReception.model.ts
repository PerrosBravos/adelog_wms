import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { Warehouse } from '../warehouse/warehouse.model';
import { ProductTypeEnum } from 'src/common/enums';

@ObjectType()
@Schema({ _id: false })
export class ItemStockReception {
  @Prop({ type: Types.ObjectId })
  @Field(() => ID!)
  id: Types.ObjectId;
  @Prop()
  @Field(() => ID!)
  stockId: Types.ObjectId;
  @Prop()
  @Field(() => String!)
  sku: string;
  @Prop()
  @Field(() => Number!)
  stockQty: number;
  @Prop()
  @Field(() => Boolean!)
  isReadyToAddedProcess: boolean;
  @Prop([String])
  @Field(() => [String!]!)
  stockBarcodes: string[];
  @Prop()
  @Field(() => String, { nullable: true })
  batchBarcode?: string | null;
  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  height?: number | null;

  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  length?: number | null;

  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  width?: number | null;
  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  weight?: number | null;
  @Prop({ type: String })
  @Field(() => ProductTypeEnum!)
  productType: ProductTypeEnum;
}
export const ItemStockReceptionSchema =
  SchemaFactory.createForClass(ItemStockReception);

export type StockReceptionDocument = HydratedDocument<StockReception>;

@ObjectType('StockReception')
@Schema({ timestamps: true, id: true })
export class StockReception extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Prop({ type: String, default: null })
  @Field(() => String, { nullable: true })
  externalId?: string | null;
  @Prop({ type: JSON })
  originalData: JSON;
  @Prop({ default: false })
  @Field(() => Boolean!)
  isReadyToAddToStockProcess: boolean;
  @Prop({ default: false })
  @Field(() => Boolean!)
  isProcessStarted: boolean;
  @Prop({ default: false })
  @Field(() => Boolean!)
  isStockAdded: boolean;
  @Prop({ default: null })
  @Field(() => Date, { nullable: true })
  stockAddedDate: Date | null;
  @Prop({ type: [ItemStockReceptionSchema], default: [] })
  @Field(() => [ItemStockReception!]!)
  items: ItemStockReception[];
  @Prop({ default: null })
  @Field(() => String, { nullable: true })
  invoiceNumber: string | null;
  @Prop({ default: null })
  @Field(() => String, { nullable: true })
  note: string | null;
  @Prop({ type: Types.ObjectId, ref: Warehouse.name })
  @Field(() => ID!)
  warehouseId: Types.ObjectId;
  @Field(() => Warehouse, { nullable: true })
  warehouse?: Warehouse;
}
export const StockReceptionSchema =
  SchemaFactory.createForClass(StockReception);
