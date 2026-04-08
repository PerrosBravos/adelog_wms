import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ _id: false })
export class ItemInInvoice {
  @Prop()
  @Field(() => ID!)
  stockId: Types.ObjectId;
  @Prop()
  @Field(() => String!)
  sku: string;
  @Prop()
  @Field(() => Number!)
  qty: number;
  @Prop()
  @Field(() => Boolean!)
  isReadyToAddedProcess: boolean;
  @Prop([String])
  @Field(() => [String!]!)
  barCodes: string[];
}
export const ItemInInvoiceSchema = SchemaFactory.createForClass(ItemInInvoice);

export type InInvoiceDocument = HydratedDocument<InInvoice>;

@ObjectType('InInvoice')
@Schema({ timestamps: true, id: true })
export class InInvoice extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Prop({ type: JSON })
  originalData: JSON;
  @Prop({ required: true })
  @Field(() => String!)
  idBsale: string;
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
  @Prop({ type: [ItemInInvoiceSchema], default: [] })
  @Field(() => [ItemInInvoice!]!)
  items: ItemInInvoice[];
  @Prop()
  @Field(() => String!)
  invoiceNumber: string;
  @Prop()
  @Field(() => String!)
  invoiceDocumentType: string;
  @Prop()
  @Field(() => String!)
  urlPublicView: string;
}
export const InInvoiceSchema = SchemaFactory.createForClass(InInvoice);
