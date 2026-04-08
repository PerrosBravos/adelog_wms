import { Types } from 'mongoose';
import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class AddBarcodeStockReceptionDto {
  @Field(() => ID)
  id: Types.ObjectId;

  @Field(() => [ItemStockReceptionDto], { nullable: false })
  items: ItemStockReceptionDto[];
}

@InputType()
export class ItemStockReceptionDto {
  @Field(() => ID)
  id: Types.ObjectId;

  @Field(() => ID)
  stockId: Types.ObjectId;

  @Field(() => [String])
  barCodes: string[];
}
