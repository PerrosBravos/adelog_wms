import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType('ErpOutOrderItem')
@Schema()
export class ErpOutOrderItem {
  @Field(() => String!)
  @Prop({ required: true })
  sku: string;

  @Field(() => String!)
  @Prop({ required: true })
  description: string;

  @Field(() => Number!)
  @Prop({ required: true })
  qty: number;

  @Field(() => Number, { nullable: true })
  @Prop()
  priceUnit?: number;

  @Field(() => Number, { nullable: true })
  @Prop()
  discount?: number;

  @Field(() => Number, { nullable: true })
  @Prop()
  total?: number;

  @Field(() => String, { nullable: true })
  @Prop()
  unitMeasure?: string;

  @Field(() => String, { nullable: true })
  @Prop()
  unitBusiness?: string;

  @Field(() => Number, { nullable: true })
  @Prop()
  discountPercentage?: number;
}
export const ErpOutOrderItemSchema =
  SchemaFactory.createForClass(ErpOutOrderItem);

export type ErpOutOrderDocument = HydratedDocument<ErpOutOrder>;

@ObjectType('ErpOutOrder', {
  description: 'ERP Out Order system configuration',
})
@Schema({ timestamps: true, id: true })
export class ErpOutOrder extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => String!)
  @Prop({ required: true })
  externalId: string;

  @Field(() => String!)
  @Prop({ required: true })
  documentType: string;

  @Field(() => String, { nullable: true })
  @Prop()
  rut?: string;

  @Field(() => String!)
  @Prop({ required: true })
  idFolio: string;

  @Field(() => String!)
  @Prop({ required: true })
  socialReason: string;

  @Field(() => Date!)
  @Prop({ required: true })
  date: Date;

  @Field(() => [ErpOutOrderItem!]!)
  @Prop({ required: true })
  items: ErpOutOrderItem[];

  @Field(() => String)
  @Prop()
  externalWarehouse?: string;
  @Prop({ type: Types.ObjectId, ref: 'OutInvoice', default: null })
  @Field(() => ID, { nullable: true })
  outInvoiceId?: Types.ObjectId | null;
  @Field(() => Date, { nullable: true })
  @Prop()
  assignedAt?: Date | null;
  @Prop({ type: JSON })
  originalData: JSON;
}

export const ErpOutOrderSchema = SchemaFactory.createForClass(ErpOutOrder);
