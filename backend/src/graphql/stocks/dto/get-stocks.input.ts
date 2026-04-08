import { InputType, Field, ID } from '@nestjs/graphql';
import { Types } from 'mongoose';
import { PaginationInput } from 'src/graphql/inputs/pagination.input';

@InputType()
export class GetStocksInput extends PaginationInput {
  @Field(() => ID, { nullable: true })
  warehouseId?: Types.ObjectId;
}
