import { Types } from 'mongoose';
import { InputType, Field, ID } from '@nestjs/graphql';
import { RemoveBarcodesOutInvoiceItemInput } from 'src/database/outInvoice/dtos/remove-bar-codes.dto';

@InputType()
export class RemoveBarcodesOutInvoiceDto {
  @Field(() => ID)
  id: Types.ObjectId;
  @Field(() => [RemoveBarcodesOutInvoiceItemInput], { nullable: false })
  items: RemoveBarcodesOutInvoiceItemInput[];
}
