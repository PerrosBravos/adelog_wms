import { Field, ID, InputType } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class RemoveBarcodesOutInvoiceDto {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => [RemoveBarcodesOutInvoiceItemInput!]!)
  items: RemoveBarcodesOutInvoiceItemInput[];
}

@InputType()
export class RemoveBarcodesOutInvoiceItemInput {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => ID!)
  stockId: Types.ObjectId;

  @Field(() => [String!]!)
  barCodes: string[];
}
