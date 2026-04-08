import { InputType, Field, ID } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class AssignOutInvoiceInput {
  @Field(() => ID!, { description: 'ID del ErpOutOrder' })
  erpOutOrderId: Types.ObjectId;

  @Field(() => ID!, { description: 'ID del OutInvoice a asignar' })
  outInvoiceId: Types.ObjectId;
}
