import { ObjectType } from '@nestjs/graphql';
import { ErpOutOrder } from 'src/database/erpOutOrder/erpOutOrder.model';
import {
  PaginatedQueryResponse,
  SingleQueryResponse,
} from 'src/graphql/generics/response.generic';

@ObjectType({ description: 'ErpOutOrder Response paginated' })
export class ErpOutOrderResponse extends PaginatedQueryResponse(ErpOutOrder) {}

@ObjectType({ description: 'ErpOutOrder Response' })
export class ErpOutOrdersResponse extends SingleQueryResponse(ErpOutOrder) {}
