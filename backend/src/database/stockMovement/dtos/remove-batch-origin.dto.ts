import { Field, ID, InputType } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class RemoveBatchOriginFromStockMovementDto {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => [RemoveBatchOriginItemInput!]!)
  items: RemoveBatchOriginItemInput[];
}

@InputType()
export class RemoveBatchOriginItemInput {
  @Field(() => ID!)
  itemId: Types.ObjectId;
}
