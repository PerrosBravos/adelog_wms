import { Field, InputType } from '@nestjs/graphql';
import { SortOrderEnum } from 'src/common/enums';

@InputType()
export class GetErpOutOrdersInput {
  @Field(() => Number, { nullable: true, defaultValue: 1 })
  page: number;

  @Field(() => Number, { nullable: true, defaultValue: 10 })
  rows: number;

  @Field(() => String, { nullable: true })
  filter: string;

  @Field(() => String, { nullable: true })
  sortBy: string;

  @Field(() => SortOrderEnum, { nullable: true })
  sortOrder: SortOrderEnum;
}
