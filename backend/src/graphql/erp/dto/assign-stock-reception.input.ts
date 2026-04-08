import { InputType, Field, ID } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class AssignStockReceptionInput {
  @Field(() => ID!, { description: 'ID del ErpInPurchase' })
  erpInPurchaseId: Types.ObjectId;

  @Field(() => ID!, { description: 'ID del StockReception a asignar' })
  stockReceptionId: Types.ObjectId;
}
