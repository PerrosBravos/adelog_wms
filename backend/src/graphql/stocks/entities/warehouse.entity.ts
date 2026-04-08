import { ObjectType } from '@nestjs/graphql';
import { Warehouse } from 'src/database/warehouse/warehouse.model';
import {
  PaginatedQueryResponse,
  SingleQueryResponse,
} from 'src/graphql/generics/response.generic';

@ObjectType({ description: 'Warehouse Response paginated' })
export class WarehouseResponse extends PaginatedQueryResponse(Warehouse) {}

@ObjectType({ description: 'Warehouse Response' })
export class WarehouseSingleResponse extends SingleQueryResponse(Warehouse) {}
