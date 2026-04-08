import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { StockMovement } from 'src/database/stockMovement/stockMovement.model';
import {
  SingleQueryResponse,
  PaginatedQueryResponse,
} from 'src/graphql/generics/response.generic';

@ObjectType({ description: 'Stock Movement Response paginated' })
export class StockMovementsResponse extends PaginatedQueryResponse(
  StockMovement,
) {}

@ObjectType({ description: 'Stock Movement Response Single Response' })
export class StockMovementResponse extends SingleQueryResponse(StockMovement) {}

@ObjectType({ description: 'Stock Movement Statistics' })
export class StockMovementStatistics {
  @Field(() => Int)
  totalMovements: number;

  @Field(() => Int)
  completedMovements: number;

  @Field(() => Int)
  pendingMovements: number;

  @Field(() => Int)
  inProgressMovements: number;

  @Field(() => [WarehouseMovementStats])
  movementsByWarehouse: WarehouseMovementStats[];

  @Field(() => [MonthlyMovementStats])
  movementsByMonth: MonthlyMovementStats[];

  @Field(() => Int)
  totalItemsMoved: number;

  @Field(() => Float)
  averageItemsPerMovement: number;
}

@ObjectType({ description: 'Warehouse Movement Statistics' })
export class WarehouseMovementStats {
  @Field(() => String)
  warehouseName: string;

  @Field(() => Int)
  count: number;

  @Field(() => Int)
  completed: number;

  @Field(() => Int)
  pending: number;
}

@ObjectType({ description: 'Monthly Movement Statistics' })
export class MonthlyMovementStats {
  @Field(() => String)
  month: string;

  @Field(() => Int)
  count: number;

  @Field(() => Int)
  completed: number;
}

@ObjectType({ description: 'Stock Movement Statistics Response' })
export class StockMovementStatisticsResponse extends SingleQueryResponse(
  StockMovementStatistics,
) {}
