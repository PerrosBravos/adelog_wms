import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class GetKamePurchaseInput {
  @Field(() => String, { nullable: false })
  idPurchase: string;
}
