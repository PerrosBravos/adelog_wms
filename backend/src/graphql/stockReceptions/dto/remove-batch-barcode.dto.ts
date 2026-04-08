import { Types } from 'mongoose';
import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class RemoveBatchBarcodeDto {
  @Field(() => ID)
  id: Types.ObjectId;

  @Field(() => [String], { nullable: false })
  barcodes: string[];
}
