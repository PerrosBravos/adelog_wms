import { InputType, Field, ID } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class RemoveBarcodeItemStockMovementInput {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => ID!)
  stockId: Types.ObjectId;

  @Field(() => [String!]!)
  barCodes: string[];
}

@InputType()
export class RemoveBarcodesStockMovementDto {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => [RemoveBarcodeItemStockMovementInput!]!)
  items: RemoveBarcodeItemStockMovementInput[];
}
