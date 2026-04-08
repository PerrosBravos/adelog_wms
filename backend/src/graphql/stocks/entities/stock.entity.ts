import { ObjectType } from '@nestjs/graphql';
import { Stock } from 'src/database/stock/stock.model';
import {
  PaginatedQueryResponse,
  SingleQueryResponse,
  MultipleQueryResponse,
} from 'src/graphql/generics/response.generic';

@ObjectType({ description: 'Stocks Response paginated' })
export class StocksResponse extends PaginatedQueryResponse(Stock) {}

@ObjectType({ description: 'Stock Response' })
export class StockResponse extends SingleQueryResponse(Stock) {}

@ObjectType({ description: 'Stocks Response no pagianted' })
export class StocksMultipleResponse extends MultipleQueryResponse(Stock) {}
