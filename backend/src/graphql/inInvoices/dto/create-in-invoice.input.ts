import { InputType, Field, ID } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class ItemInInvoiceInput {
  @Field(() => ID!)
  stockId: Types.ObjectId;
  @Field(() => String!)
  sku: string;
  @Field(() => Number!)
  qty: number;
  @Field(() => [String!]!)
  barCodes: string[];
  @Field(() => Boolean!)
  isReadyToAddedProcess: boolean;
}
@InputType()
export class CreateInInvoiceInput {
  @Field(() => [ItemInInvoiceInput!]!)
  items: ItemInInvoiceInput[];
}
