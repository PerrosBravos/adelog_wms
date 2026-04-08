import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class GetErpInPurchaseOrdersInput {
  @Field(() => Int, { defaultValue: 1 })
  page: number;

  @Field(() => Int, { defaultValue: 10 })
  rows: number;

  @Field(() => String, { nullable: true })
  filter?: string;
}
