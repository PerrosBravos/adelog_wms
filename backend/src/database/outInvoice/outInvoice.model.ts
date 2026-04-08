import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { Warehouse } from '../warehouse/warehouse.model';
import { OutInvoiceMovementTypeEnum, ProductTypeEnum } from 'src/common/enums';

@ObjectType()
@Schema({ _id: false })
export class Items {
  @Field(() => ID!)
  @Prop({ type: Types.ObjectId })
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
  isReadyToDiscountProcess: boolean;
  @Prop([String])
  @Field(() => [String!]!)
  stockBarcodes: string[];
  @Prop()
  @Field(() => ID, { nullable: true })
  batchId?: Types.ObjectId | null;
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
  @Prop({ type: Boolean })
  @Field(() => Boolean!)
  barcodeMandatory: boolean;
  @Prop({ type: String })
  @Field(() => OutInvoiceMovementTypeEnum!)
  movementType: OutInvoiceMovementTypeEnum;
}
export const ItemsSchema = SchemaFactory.createForClass(Items);

export type OutInvoiceDocument = HydratedDocument<OutInvoice>;

@ObjectType('OutInvoice')
@Schema({ timestamps: true, id: true })
export class OutInvoice extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Prop({ type: String, nullable: true })
  @Field(() => String, { nullable: true })
  externalId?: string;
  @Prop({ type: JSON })
  originalData: JSON;
  @Prop({ default: false })
  @Field(() => Boolean!)
  isReadyToDiscountProcess: boolean;
  @Prop({ default: false })
  @Field(() => Boolean!)
  isProcessStarted: boolean;
  @Prop({ default: false })
  @Field(() => Boolean!)
  isStockDiscounted: boolean;
  @Prop({ default: null })
  @Field(() => Date, { nullable: true })
  stockDiscountedDate: Date | null;
  @Prop({ type: [ItemsSchema], default: [] })
  @Field(() => [Items!]!)
  items: Items[];
  @Prop({ type: Types.ObjectId, ref: 'Warehouse' })
  @Field(() => ID!)
  warehouseId: Types.ObjectId;
  @Prop({ type: String, nullable: true })
  @Field(() => String, { nullable: true })
  note?: string;
  @Field(() => Warehouse, { nullable: true })
  warehouse?: Warehouse;
}
export const OutInvoiceSchema = SchemaFactory.createForClass(OutInvoice);
