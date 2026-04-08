import { Field, ID, InputType } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class AddBatchOriginToOutInvoiceDto {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => [BatchOriginItemInput!]!)
  items: BatchOriginItemInput[];
}

@InputType()
export class BatchOriginItemInput {
  @Field(() => ID!)
  itemId: Types.ObjectId;

  @Field(() => ID!)
  stockId: Types.ObjectId;

  @Field(() => ID!)
  batchIdOrigin: Types.ObjectId;

  @Field(() => Number!)
  stockQty: number;
}
