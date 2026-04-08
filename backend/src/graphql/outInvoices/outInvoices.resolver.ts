import {
  Resolver,
  Query,
  Args,
  ID,
  Mutation,
  Parent,
  ResolveField,
} from '@nestjs/graphql';
import { OutInvoicesService } from './outInvoices.service';
import {
  OutInvoicesResponse,
  OutInvoiceResponse,
} from './entities/outInvoice.entity';
import { UseGuards } from '@nestjs/common';
import {
  GuardPermissionRequested,
  RequireAuthGuard,
} from 'src/auth/auth-guard';
import { PermissionEnum, ModuleEnum } from 'src/common/enums';
import { Types } from 'mongoose';
import { RemoveBarcodesOutInvoiceDto } from 'src/database/outInvoice/dtos/remove-bar-codes.dto';
import { CreateOutInvoiceInput } from './dto/create-out-invoice.input';
import { AddBatchOriginToOutInvoiceInput } from './dto/add-batch-origin.input';
import { RemoveBatchOriginFromOutInvoiceInput } from './dto/remove-batch-origin.input';
import { OutInvoice } from 'src/database/outInvoice/outInvoice.model';
import { AddBarcodesOutInvoiceDto } from 'src/database/outInvoice/dtos/add-bar-codes.dto';
import { PaginationInput } from '../inputs/pagination.input';

@Resolver(() => OutInvoice)
export class OutInvoicesResolver {
  constructor(private readonly outInvoicesService: OutInvoicesService) {}

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => OutInvoicesResponse, {
    name: 'getOutInvoices',
    description: 'Get Out invoices',
  })
  getOutInvoices(
    @Args('getOutInvoicesInput') getOutInvoicesInput: PaginationInput,
  ) {
    return this.outInvoicesService.getOutInvoices({
      ...getOutInvoicesInput,
      filter: getOutInvoicesInput.filter
        ? {
            $or: [
              {
                note: { $regex: getOutInvoicesInput.filter, $options: 'i' },
              },
              {
                items: {
                  $elemMatch: {
                    sku: {
                      $regex: getOutInvoicesInput.filter,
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
  @Query(() => OutInvoiceResponse, {
    name: 'getOutInvoiceById',
    description: 'Get Product by id',
  })
  getOutInvoiceById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.outInvoicesService.getOutInvoiceById(id);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => OutInvoiceResponse, { name: 'addItemsBarcodeOfOutInvoice' })
  addItemsBarcodeOfOutInvoice(
    @Args('outInvoiceInput') outInvoiceInput: AddBarcodesOutInvoiceDto,
  ) {
    return this.outInvoicesService.addCodeBarToOutInvoice(outInvoiceInput);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => OutInvoiceResponse, {
    name: 'removeItemBarcodesOfOutInvoice',
  })
  removeItemBarcodesOfOutInvoice(
    @Args('outInvoiceInput') outInvoiceInput: RemoveBarcodesOutInvoiceDto,
  ) {
    return this.outInvoicesService.removeCodeBarToOutInvoice(outInvoiceInput);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => OutInvoiceResponse, {
    name: 'addBatchOriginToOutInvoice',
    description: 'Add batch origin to out invoice',
  })
  addBatchOriginToOutInvoice(
    @Args('addBatchOriginInput')
    addBatchOriginInput: AddBatchOriginToOutInvoiceInput,
  ) {
    return this.outInvoicesService.addBatchOriginToOutInvoice(
      addBatchOriginInput,
    );
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => OutInvoiceResponse, {
    name: 'removeBatchOriginFromOutInvoice',
    description: 'Remove batch origin from out invoice',
  })
  removeBatchOriginFromOutInvoice(
    @Args('removeBatchOriginInput')
    removeBatchOriginInput: RemoveBatchOriginFromOutInvoiceInput,
  ) {
    return this.outInvoicesService.removeBatchOriginFromOutInvoice(
      removeBatchOriginInput,
    );
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => OutInvoiceResponse, {
    name: 'createOutInvoice',
  })
  createOutInvoice(
    @Args('createOutInvoiceInput') createOutInvoiceInput: CreateOutInvoiceInput,
  ) {
    return this.outInvoicesService.createOutInvoice(createOutInvoiceInput);
  }

  @ResolveField()
  async warehouse(@Parent() outInvoice: OutInvoice) {
    const { warehouseId } = outInvoice;
    const warehouse =
      await this.outInvoicesService.getWarehouseById(warehouseId);
    return warehouse.data || null;
  }
}
