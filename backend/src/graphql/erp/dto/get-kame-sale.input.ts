import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class GetKameSaleInput {
  @Field(() => String, { nullable: false })
  idSale: string;
}
