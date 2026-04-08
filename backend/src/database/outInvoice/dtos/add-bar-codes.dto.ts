import { Field, ID, InputType } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class AddBarcodesOutInvoiceDto {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => [AddBarcodesOutInvoiceItemInput!]!)
  items: AddBarcodesOutInvoiceItemInput[];
}

@InputType()
export class AddBarcodesOutInvoiceItemInput {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => ID!)
  stockId: Types.ObjectId;

  @Field(() => [String!]!)
  barCodes: string[];
}
