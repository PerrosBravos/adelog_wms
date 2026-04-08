import { ObjectType } from '@nestjs/graphql';
import { StockHistory } from 'src/database/stockHistory/stock-history.model';
import {
  PaginatedQueryResponse,
  SingleQueryResponse,
  MultipleQueryResponse,
} from 'src/graphql/generics/response.generic';

@ObjectType({ description: 'Stocks history Response paginated' })
export class StocksHistoryResponse extends PaginatedQueryResponse(
  StockHistory,
) {}

@ObjectType({ description: 'Stock history Response' })
export class StockHistoryResponse extends SingleQueryResponse(StockHistory) {}

@ObjectType({ description: 'Stocks history Response no pagianted' })
export class StocksHistoryMultipleResponse extends MultipleQueryResponse(
  StockHistory,
) {}
