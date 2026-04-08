import { Field, ObjectType } from '@nestjs/graphql';
import { StatusEnum } from 'src/common/enums';
import { Variant } from 'src/database/variant/variant.model';
import {
  PaginatedQueryResponse,
  SingleQueryResponse,
} from 'src/graphql/generics/response.generic';

@ObjectType({ description: 'Products Response paginated' })
export class ProductsResponse extends PaginatedQueryResponse(Variant) {}

@ObjectType({ description: 'Product Response' })
export class ProductResponse extends SingleQueryResponse(Variant) {}

@ObjectType({ description: 'Product Response batch' })
export class ProductsBatchResponse {
  @Field(() => [String], { nullable: true })
  data: string;
  @Field(() => StatusEnum, { nullable: false })
  status: StatusEnum;
  @Field(() => String)
  message: string;
}
