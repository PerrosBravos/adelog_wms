import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';

export type BsaleConfigDocument = HydratedDocument<BsaleConfig>;
@Schema({ timestamps: true, id: true })
export class BsaleConfig extends BaseDocument {
  id: Types.ObjectId;
  @Prop()
  accessToken: string;
  @Prop()
  url: string;
  @Prop({ type: Types.Array })
  skuDeliveryItemIds: string[];
  @Prop({ type: Types.Array })
  outInvoiceCodes: string[];
  @Prop({ type: Types.Array })
  inInvoiceCodes: string[];
}

export const BsaleConfigSchema = SchemaFactory.createForClass(BsaleConfig);
