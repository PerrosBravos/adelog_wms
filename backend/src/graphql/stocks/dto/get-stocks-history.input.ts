import { InputType, Field, ID } from '@nestjs/graphql';
import { Types } from 'mongoose';
import { PaginationInput } from 'src/graphql/inputs/pagination.input';

@InputType()
export class GetStocksHistoryInput extends PaginationInput {
  @Field(() => ID, { nullable: true })
  stockId?: Types.ObjectId | null;
}
