import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { ProductTypeEnum, StockActionEnum } from 'src/common/enums';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { Stock } from '../stock/stock.model';

export type StockHistoryDocument = HydratedDocument<StockHistory>;

@ObjectType('StockHistory')
@Schema({ timestamps: true, id: true })
export class StockHistory extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: Stock.name })
  stockId: Types.ObjectId;
  @Field(() => ProductTypeEnum!)
  @Prop()
  productType: ProductTypeEnum;
  @Field(() => Float!)
  @Prop()
  qtyMovment: number;
  @Field(() => StockActionEnum!)
  @Prop()
  action: StockActionEnum;
  @Field(() => Float!)
  @Prop()
  qtyBefore: number;
  @Field(() => Float!)
  @Prop()
  qtyAfter: number;
  @Field(() => [String])
  @Prop({ type: Types.Array })
  barCodes: string[];
  @Field(() => [String])
  @Prop({ type: Types.Array })
  barCodesBefore: string[];
  @Field(() => [String])
  @Prop({ type: Types.Array })
  barCodesAfter: string[];
  @Field(() => ID, { nullable: true })
  @Prop({ type: Types.ObjectId })
  invoiceId?: Types.ObjectId | null;
  @Field(() => ID, { nullable: true })
  @Prop({ type: Types.ObjectId })
  warehouseOriginId?: Types.ObjectId | null;
  @Field(() => ID, { nullable: true })
  @Prop({ type: Types.ObjectId })
  warehouseDestinationId?: Types.ObjectId | null;
  @Field(() => [String])
  @Prop({ type: Types.Array })
  batchsBefore: string[];
  @Field(() => [String])
  @Prop({ type: Types.Array })
  batchsAfter: string[];
}
export const StockHistorySchema = SchemaFactory.createForClass(StockHistory);
