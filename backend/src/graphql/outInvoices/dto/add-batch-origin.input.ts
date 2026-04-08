import { Field, Float, ID, InputType, Int } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class AddBatchOriginToOutInvoiceInput {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => [OutInvoiceBatchOriginItemInput!]!)
  items: OutInvoiceBatchOriginItemInput[];
}

@InputType()
export class OutInvoiceBatchOriginItemInput {
  @Field(() => ID!)
  itemId: Types.ObjectId;

  @Field(() => ID!)
  stockId: Types.ObjectId;

  @Field(() => ID!)
  batchIdOrigin: Types.ObjectId;

  @Field(() => Int!)
  stockQty: number;

  @Field(() => Float!)
  width: number;

  @Field(() => Float!)
  length: number;

  @Field(() => Float!)
  height: number;

  @Field(() => Float!)
  weight: number;
}
