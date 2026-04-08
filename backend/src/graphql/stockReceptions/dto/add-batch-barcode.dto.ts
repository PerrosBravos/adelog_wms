import { InputType, Field, ID } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
export class AddBatchBarcodeDto {
  @Field(() => ID)
  id: Types.ObjectId;

  @Field(() => [BatchBarcodeItemDto], { nullable: false })
  items: BatchBarcodeItemDto[];
}

@InputType()
export class BatchBarcodeItemDto {
  @Field(() => ID)
  stockId: Types.ObjectId;
  @Field(() => ID)
  id: Types.ObjectId;

  @Field(() => String)
  batchBarcode: string;
}
