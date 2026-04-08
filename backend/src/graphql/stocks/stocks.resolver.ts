import {
  Resolver,
  Query,
  Args,
  ID,
  Mutation,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { StocksService } from './stocks.service';
import {
  StockResponse,
  StocksMultipleResponse,
  StocksResponse,
} from './entities/stock.entity';
import {
  StockHistoryResponse,
  StocksHistoryResponse,
} from './entities/stock-history.entity';
import { PaginationInput } from '../inputs/pagination.input';
import { GetStocksInput } from './dto/get-stocks.input';
import { GetStocksHistoryInput } from './dto/get-stocks-history.input';
import {
  CreateWarehouseInput,
  UpdateWarehouseInput,
} from './dto/create-warehouse.input';

import { UseGuards } from '@nestjs/common';
import {
  GuardPermissionRequested,
  RequireAuthGuard,
} from 'src/auth/auth-guard';
import { PermissionEnum, ModuleEnum, SortOrderEnum } from 'src/common/enums';
import {
  WarehouseResponse,
  WarehouseSingleResponse,
} from './entities/warehouse.entity';
import { Types } from 'mongoose';
import { Stock } from 'src/database/stock/stock.model';
import { Warehouse } from 'src/database/warehouse/warehouse.model';
import { Int } from '@nestjs/graphql';
@Resolver(() => Stock)
export class StocksResolver {
  constructor(private readonly stocksService: StocksService) { }

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => StocksResponse, {
    name: 'getStocks',
    description: 'Get Stocks from a warehouse',
  })
  getStocks(@Args('getStockInput') getStockInput: GetStocksInput) {
    console.log(
      '🚀 ~ stocks.resolver.ts:35 ~ StocksResolver ~ getStocks ~ getStockInput:',
      getStockInput,
    );
    const filter: any = {};
    if (getStockInput.warehouseId) {
      filter.warehouseId = new Types.ObjectId(getStockInput.warehouseId);
    }
    if (getStockInput.filter) {
      filter.$or = [
        { sku: { $regex: getStockInput.filter, $options: 'i' } },
        { code: { $regex: getStockInput.filter, $options: 'i' } },
      ];
    }
    return this.stocksService.getStocks({
      ...getStockInput,
      filter,
    });
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => StocksHistoryResponse, {
    name: 'getStocksHistory',
    description: 'Get Stocks History paginated',
  })
  getStocksHistory(
    @Args('getStocksHistoryInput') getStocksHistoryInput: GetStocksHistoryInput,
  ) {
    return this.stocksService.getStocksHistory({
      ...getStocksHistoryInput,
      filter: getStocksHistoryInput.stockId
        ? {
          stockId: new Types.ObjectId(getStocksHistoryInput.stockId),
        }
        : {},
      sortBy: 'createdAt',
      sortOrder: SortOrderEnum.DESC,
    });
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => WarehouseResponse, {
    name: 'getWarehouses',
    description: 'Get warehouses',
  })
  getWarehouses(@Args('paginationInput') paginationInput: PaginationInput) {
    return this.stocksService.getWarehouses({
      ...paginationInput,
      filter: paginationInput.filter
        ? {
          code: { $regex: paginationInput.filter, $options: 'i' },
          name: { $regex: paginationInput.filter, $options: 'i' },
        }
        : {},
    });
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => WarehouseSingleResponse, {
    name: 'getWarehouseById',
    description: 'Get warehouse by id',
  })
  getWarehouseById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.stocksService.getWarehouseById(id);
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => StockResponse, {
    name: 'getStockById',
    description: 'Get Stock by id',
  })
  getStockById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.stocksService.getStockById(id);
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => StockHistoryResponse, {
    name: 'getStockHistoryById',
    description: 'Get Stocks history by id',
  })
  getStockHistoryById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.stocksService.getStockHistoryById(id);
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => StocksMultipleResponse, {
    name: 'getStocksByBarcode',
    description: 'Get Stocks by barcode',
  })
  getStocksByBarcode(
    @Args('barcode', { type: () => String! }) barcode: string,
    @Args('warehouseId', { type: () => ID, nullable: true })
    warehouseId?: Types.ObjectId,
  ) {
    return this.stocksService.getStockByBarcode(barcode, warehouseId);
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockResponse, {
    name: 'discountStockFromOutInvoice',
    description: 'Discount stock from out invoice',
  })
  discountStockFromOutInvoice(
    @Args('outInvoiceId', { type: () => ID! }) outInvoiceId: Types.ObjectId,
  ) {
    return this.stocksService.discountStockFromOutInvoice(outInvoiceId);
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockResponse, {
    name: 'syncStockBsale',
    description: 'sync stock from out invoice',
  })
  syncStockBsale(
    @Args('stockId', { type: () => ID! }) stockId: Types.ObjectId,
  ) {
    return this.stocksService.syncExternalStock(stockId);
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockResponse, {
    name: 'addStockFromStockReception',
    description: 'add stock from stock reception',
  })
  addStockFromStockReception(
    @Args('stockReceptionId', { type: () => ID! })
    stockReceptionId: Types.ObjectId,
  ) {
    return this.stocksService.addStockFromStockReception(stockReceptionId);
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockResponse, {
    name: 'addStockFromStockMovement',
    description: 'add stock from stock movement',
  })
  addStockFromStockMovement(
    @Args('stockMovementId', { type: () => ID! })
    stockMovementId: Types.ObjectId,
  ) {
    return this.stocksService.addStockFromStockMovement(stockMovementId);
  }
  @ResolveField()
  async productInfo(@Parent() stock: Stock) {
    const { variantId } = stock;
    const product = await this.stocksService.getProductById(variantId);
    return product.data || null;
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => WarehouseSingleResponse, {
    name: 'createWarehouse',
    description:
      'Create a new warehouse and initialize stocks for all existing products',
  })
  createWarehouse(
    @Args('createWarehouseInput') createWarehouseInput: CreateWarehouseInput,
  ) {
    return this.stocksService.createWarehouse(createWarehouseInput);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => WarehouseSingleResponse, {
    name: 'updateWarehouse',
    description: 'Update an existing warehouse',
  })
  updateWarehouse(
    @Args('id', { type: () => ID! }) id: Types.ObjectId,
    @Args('updateWarehouseInput') updateWarehouseInput: UpdateWarehouseInput,
  ) {
    return this.stocksService.updateWarehouse(id, updateWarehouseInput);
  }
}

@Resolver(() => Warehouse)
export class WarehouseResolver {
  constructor(private readonly stocksService: StocksService) { }

  @ResolveField(() => Int)
  async productCount(@Parent() warehouse: Warehouse) {
    return this.stocksService.countStocksInWarehouse(warehouse.id); // Use warehouse.id which is ObjectId
  }
}
