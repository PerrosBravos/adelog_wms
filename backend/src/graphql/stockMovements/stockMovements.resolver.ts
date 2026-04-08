import {
  Resolver,
  Query,
  Args,
  ID,
  Mutation,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { StockMovementsService } from './stockMovements.service';
import {
  StockMovementResponse,
  StockMovementsResponse,
  StockMovementStatisticsResponse,
} from './entities/stockMovement.entity';
import { UseGuards } from '@nestjs/common';
import {
  GuardPermissionRequested,
  RequireAuthGuard,
} from 'src/auth/auth-guard';
import { PermissionEnum, ModuleEnum } from 'src/common/enums';
import { PaginationInput } from 'src/graphql/inputs/pagination.input';

import { Types } from 'mongoose';
import { CreateStockMovementInput } from './dto/createStockMovements.dto';
import { AddBarcodesStockMovementDto } from 'src/database/stockMovement/dtos/add-bar-codes.dto';
import { RemoveBarcodesStockMovementDto } from 'src/database/stockMovement/dtos/remove-bar-codes.dto';
import { StockMovement } from 'src/database/stockMovement/stockMovement.model';
import { AddBatchOriginToStockMovementDto } from 'src/database/stockMovement/dtos/add-batch-origin.dto';
import { RemoveBatchOriginFromStockMovementDto } from 'src/database/stockMovement/dtos/remove-batch-origin.dto';

@Resolver(() => StockMovement)
export class StockMovementsResolver {
  constructor(private readonly stockMovementsService: StockMovementsService) {}

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => StockMovementsResponse, {
    name: 'getStockMovements',
    description: 'Get In stock movements',
  })
  getStockMovements(
    @Args('getStockMovementsInput') getStockMovementsInput: PaginationInput,
  ) {
    return this.stockMovementsService.getStockMovements({
      ...getStockMovementsInput,
      filter: getStockMovementsInput.filter
        ? {
            $or: [
              {
                note: { $regex: getStockMovementsInput.filter, $options: 'i' },
              },
              {
                items: {
                  $elemMatch: {
                    sku: {
                      $regex: getStockMovementsInput.filter,
                      $options: 'i',
                    },
                  },
                },
              },
            ],
          }
        : {},
    });
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => StockMovementResponse, {
    name: 'getStockMovementById',
    description: 'Get Stock Movement by id',
  })
  getStockMovementById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.stockMovementsService.getStockMovementById(id);
  }

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => StockMovementStatisticsResponse, {
    name: 'getStockMovementStatistics',
    description: 'Get Stock Movement statistics for dashboard',
  })
  getStockMovementStatistics() {
    return this.stockMovementsService.getStockMovementStatistics();
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockMovementResponse, {
    name: 'createStockMovement',
  })
  createStockMovement(
    @Args('createStockMovementInput')
    createStockMovementInput: CreateStockMovementInput,
  ) {
    console.log('createStockMovementInput', createStockMovementInput);
    return this.stockMovementsService.createStockMovement(
      createStockMovementInput,
    );
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockMovementResponse, {
    name: 'addCodebarStockMovement',
    description: 'Add barcodes to stock movement',
  })
  addCodebarStockMovement(
    @Args('addBarcodesInput') addBarcodesInput: AddBarcodesStockMovementDto,
  ) {
    return this.stockMovementsService.addCodebarStockMovement(addBarcodesInput);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockMovementResponse, {
    name: 'removeCodebarFromStockMovement',
    description: 'Remove barcodes from stock movement',
  })
  removeCodebarFromStockMovement(
    @Args('removeBarcodesInput')
    removeBarcodesInput: RemoveBarcodesStockMovementDto,
  ) {
    return this.stockMovementsService.removeCodebarFromStockMovement(
      removeBarcodesInput,
    );
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockMovementResponse, {
    name: 'addBatchOriginToStockMovement',
    description: 'Add batch origin to stock movement',
  })
  addBatchOriginToStockMovement(
    @Args('addBatchOriginInput')
    addBatchOriginInput: AddBatchOriginToStockMovementDto,
  ) {
    return this.stockMovementsService.addBatchOriginToStockMovement(
      addBatchOriginInput,
    );
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockMovementResponse, {
    name: 'removeBatchOriginFromStockMovement',
    description: 'Remove batch origin from stock movement',
  })
  removeBatchOriginFromStockMovement(
    @Args('removeBatchOriginInput')
    removeBatchOriginInput: RemoveBatchOriginFromStockMovementDto,
  ) {
    return this.stockMovementsService.removeBatchOriginFromStockMovement(
      removeBatchOriginInput,
    );
  }
  @ResolveField()
  async warehouseOrigin(@Parent() stockMovement: StockMovement) {
    const { warehouseOriginId } = stockMovement;
    const warehouse =
      await this.stockMovementsService.getWarehouseById(warehouseOriginId);
    return warehouse.data || null;
  }
  @ResolveField()
  async warehouseDestination(@Parent() stockMovement: StockMovement) {
    const { warehouseDestinationId } = stockMovement;
    const warehouse = await this.stockMovementsService.getWarehouseById(
      warehouseDestinationId,
    );
    return warehouse.data || null;
  }
}
