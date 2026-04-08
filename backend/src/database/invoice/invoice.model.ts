import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';

export type InvoiceDocument = HydratedDocument<Invoice>;

@Schema({ timestamps: true, id: true })
export class Invoice extends BaseDocument {
  id: Types.ObjectId;
  @Prop({ type: JSON })
  originalData: JSON;
  @Prop({ required: true })
  idBsale: string;
  @Prop()
  invoiceDate: Date;
}
export const InvoiceSchema = SchemaFactory.createForClass(Invoice);
