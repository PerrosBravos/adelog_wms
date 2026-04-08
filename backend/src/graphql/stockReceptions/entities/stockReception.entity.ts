import { ObjectType } from '@nestjs/graphql';
import { StockReception } from 'src/database/stockReception/stockReception.model';
import {
  SingleQueryResponse,
  PaginatedQueryResponse,
} from 'src/graphql/generics/response.generic';

@ObjectType({ description: 'Stock Reception Response paginated' })
export class StockReceptionsResponse extends PaginatedQueryResponse(
  StockReception,
) {}

@ObjectType({ description: 'Stock Reception Response Single Response' })
export class StockReceptionResponse extends SingleQueryResponse(
  StockReception,
) {}
