import {
  Resolver,
  Query,
  Args,
  ID,
  Mutation,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { StockReceptionsService } from './stockReceptions.service';
import {
  StockReceptionResponse,
  StockReceptionsResponse,
} from './entities/stockReception.entity';
import { UseGuards } from '@nestjs/common';
import {
  GuardPermissionRequested,
  RequireAuthGuard,
} from 'src/auth/auth-guard';
import { PermissionEnum, ModuleEnum } from 'src/common/enums';
import { PaginationInput } from 'src/graphql/inputs/pagination.input';

import { Types } from 'mongoose';
import { CreateStockReceptionInput } from './dto/createStockReceptions.dto';
import { StockReception } from 'src/database/stockReception/stockReception.model';
import { AddBatchBarcodeDto } from './dto/add-batch-barcode.dto';
import { RemoveBatchBarcodeDto } from './dto/remove-batch-barcode.dto';
import { AddBarcodeStockReceptionDto } from './dto/add-barcodes-stock-reception.dto';
import { RemoveBarcodeStockReceptionDto } from './dto/remove-barcodes-stock-reception.dto';

@Resolver(() => StockReception)
export class StockReceptionsResolver {
  constructor(
    private readonly stockReceptionsService: StockReceptionsService,
  ) {}

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => StockReceptionsResponse, {
    name: 'getStockReceptions',
    description: 'Get In stock receptions',
  })
  getStockReceptions(
    @Args('getStockReceptionsInput') getStockReceptionsInput: PaginationInput,
  ) {
    return this.stockReceptionsService.getStockReceptions({
      ...getStockReceptionsInput,
      filter: getStockReceptionsInput.filter
        ? {
            $or: [
              {
                note: { $regex: getStockReceptionsInput.filter, $options: 'i' },
              },
              {
                invoiceNumber: {
                  $regex: getStockReceptionsInput.filter,
                  $options: 'i',
                },
              },
              {
                items: {
                  $elemMatch: {
                    sku: {
                      $regex: getStockReceptionsInput.filter,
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
  @Query(() => StockReceptionResponse, {
    name: 'getStockReceptionById',
    description: 'Get Stock Reception by id',
  })
  getStockReceptionById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.stockReceptionsService.getStockReceptionById(id);
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockReceptionResponse, {
    name: 'createStockReception',
  })
  createStockReception(
    @Args('createStockReceptionInput')
    createStockReceptionInput: CreateStockReceptionInput,
  ) {
    return this.stockReceptionsService.createStockReception(
      createStockReceptionInput,
    );
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockReceptionResponse, {
    name: 'addItemsBarcodeOfStockReception',
  })
  addItemsBarcodeOfStockReception(
    @Args('stockReceptionInput')
    stockReceptionInput: AddBarcodeStockReceptionDto,
  ) {
    return this.stockReceptionsService.addCodeBarStockReception(
      stockReceptionInput,
    );
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockReceptionResponse, {
    name: 'removeItemBarcodesOfStockReception',
  })
  removeItemBarcodesOfStockReception(
    @Args('stockReceptionInput')
    stockReceptionInput: RemoveBarcodeStockReceptionDto,
  ) {
    return this.stockReceptionsService.removeCodeBarFromStockReception(
      stockReceptionInput,
    );
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockReceptionResponse, {
    name: 'addBatchBarcodeOfStockReception',
  })
  addBatchBarcodeOfStockReception(
    @Args('stockReceptionInput') stockReceptionInput: AddBatchBarcodeDto,
  ) {
    return this.stockReceptionsService.addBatchBarcodeStockReception(
      stockReceptionInput,
    );
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => StockReceptionResponse, {
    name: 'removeBatchBarcodeOfStockReception',
  })
  removeBatchBarcodeOfStockReception(
    @Args('stockReceptionInput') stockReceptionInput: RemoveBatchBarcodeDto,
  ) {
    return this.stockReceptionsService.removeBatchBarcodeFromStockReception(
      stockReceptionInput,
    );
  }
  @ResolveField()
  async warehouse(@Parent() stockReception: StockReception) {
    const { warehouseId } = stockReception;
    const warehouse =
      await this.stockReceptionsService.getWarehouseById(warehouseId);
    return warehouse.data || null;
  }
}
