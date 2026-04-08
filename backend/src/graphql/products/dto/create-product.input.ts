import { InputType, Field, Float } from '@nestjs/graphql';
import { ProductTypeEnum } from 'src/common/enums';

@InputType()
export class CreateProductInput {
  @Field(() => String, { nullable: true })
  description: string | null;
  @Field(() => String)
  code: string;
  @Field(() => String, { nullable: true })
  barcode: string | null;
  @Field(() => String, { nullable: true })
  productTitle: string | null;
  @Field(() => ProductTypeEnum, { nullable: false })
  productType: ProductTypeEnum;
  @Field(() => Boolean, { nullable: false })
  barcodeMandatory: boolean;
  @Field(() => Float, { nullable: true })
  height: number | null;
  @Field(() => Float, { nullable: true })
  length: number | null;
  @Field(() => Float, { nullable: true })
  width: number | null;
  @Field(() => Float, { nullable: true })
  weight: number | null;
  @Field(() => Float, { nullable: true })
  defaultBatchHeight?: number | null;

  @Field(() => Float, { nullable: true })
  defaultBatchLength?: number | null;

  @Field(() => Float, { nullable: true })
  defaultBatchWidth?: number | null;

  @Field(() => Float, { nullable: true })
  defaultBatchWeight?: number | null;
  @Field(() => String, { nullable: true })
  externalVariantId?: string | null;

  @Field(() => String, { nullable: true })
  category?: string | null;
}

@InputType()
export class UpdateProductInput {
  @Field(() => String, { nullable: true })
  externalVariantId?: string | null;

  @Field(() => String, { nullable: true })
  productTitle?: string | null;

  @Field(() => String, { nullable: true })
  description?: string | null;

  @Field(() => Float, { nullable: true })
  height?: number | null;

  @Field(() => Float, { nullable: true })
  length?: number | null;

  @Field(() => Float, { nullable: true })
  width?: number | null;

  @Field(() => Float, { nullable: true })
  weight?: number | null;

  @Field(() => Float, { nullable: true })
  defaultBatchHeight?: number | null;

  @Field(() => Float, { nullable: true })
  defaultBatchLength?: number | null;

  @Field(() => Float, { nullable: true })
  defaultBatchWidth?: number | null;

  @Field(() => Float, { nullable: true })
  defaultBatchWeight?: number | null;

  @Field(() => String, { nullable: true })
  category?: string | null;

  @Field(() => Boolean, { nullable: true })
  status?: boolean | null;
}

@InputType()
export class CreateProductsBatchInput {
  @Field(() => [CreateProductInput])
  products: CreateProductInput[];
}
