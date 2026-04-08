import { Field, ID, InputType } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class RemoveBatchOriginFromOutInvoiceInput {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => [OutInvoiceRemoveBatchOriginItemInput!]!)
  items: OutInvoiceRemoveBatchOriginItemInput[];
}

@InputType()
export class OutInvoiceRemoveBatchOriginItemInput {
  @Field(() => ID!)
  itemId: Types.ObjectId;
  @Field(() => ID!)
  stockId: Types.ObjectId;
}
