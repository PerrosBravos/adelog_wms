import { InputType, Field } from '@nestjs/graphql';
import { WarehouseTypeEnum } from 'src/common/enums';

@InputType()
export class CreateWarehouseInput {
  @Field(() => String)
  name: string;

  @Field(() => String, { nullable: true })
  code?: string;

  @Field(() => String, { nullable: true })
  officeId?: string;

  @Field(() => WarehouseTypeEnum, { nullable: true })
  warehouseType?: WarehouseTypeEnum;

  @Field(() => Boolean, { nullable: true })
  status?: boolean;
}

@InputType()
export class UpdateWarehouseInput {
  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  code?: string;

  @Field(() => String, { nullable: true })
  officeId?: string;

  @Field(() => WarehouseTypeEnum, { nullable: true })
  warehouseType?: WarehouseTypeEnum;

  @Field(() => Boolean, { nullable: true })
  status?: boolean;
}
