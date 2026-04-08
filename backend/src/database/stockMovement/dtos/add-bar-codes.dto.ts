import { Field, ID, InputType } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class AddBarcodesStockMovementDto {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => [AddBarcodeItemStockMovementInput!]!)
  items: AddBarcodeItemStockMovementInput[];
}

@InputType()
export class AddBarcodeItemStockMovementInput {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => ID!)
  stockId: Types.ObjectId;

  @Field(() => [String!]!)
  barCodes: string[];
}
