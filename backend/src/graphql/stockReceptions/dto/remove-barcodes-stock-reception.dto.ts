import { Types } from 'mongoose';
import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class RemoveBarcodeStockReceptionDto {
  @Field(() => ID)
  id: Types.ObjectId;

  @Field(() => [ItemRemoveBarcodesDto], { nullable: false })
  items: ItemRemoveBarcodesDto[];
}

@InputType()
export class ItemRemoveBarcodesDto {
  @Field(() => ID)
  id: Types.ObjectId;

  @Field(() => ID)
  stockId: Types.ObjectId;

  @Field(() => [String])
  barCodes: string[];
}
