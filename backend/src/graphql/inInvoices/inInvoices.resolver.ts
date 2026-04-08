import { Resolver, Query, Args, ID } from '@nestjs/graphql';
import { InInvoicesService } from './inInvoices.service';
import {
  InInvoicesResponse,
  InInvoiceResponse,
} from './entities/inInvoice.entity';
import { GetInInvoicesInput } from './dto/get-in-invoices.input';
import { UseGuards } from '@nestjs/common';
import {
  GuardPermissionRequested,
  RequireAuthGuard,
} from 'src/auth/auth-guard';
import {
  PermissionEnum,
  ModuleEnum,
  InInvoiceStatusEnum,
} from 'src/common/enums';
import { Types } from 'mongoose';
@Resolver()
export class InInvoicesResolver {
  constructor(private readonly inInvoicesService: InInvoicesService) {}

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.INVOICE)
  @UseGuards(RequireAuthGuard)
  @Query(() => InInvoicesResponse, {
    name: 'getInInvoicess',
    description: 'Get In invoices',
  })
  getInInvoices(
    @Args('getOutInvoicesInput') getInInvoicesInput: GetInInvoicesInput,
  ) {
    const filter = {};
    if (getInInvoicesInput.statusInvoices.length > 0) {
      const removeDuplicates = getInInvoicesInput.statusInvoices.filter(
        (item, index) =>
          getInInvoicesInput.statusInvoices.indexOf(item) === index,
      );
      // add $or to filter
      filter['$or'] = [];
      if (
        removeDuplicates.includes(InInvoiceStatusEnum.STOCK_ADDED) &&
        !removeDuplicates.includes(InInvoiceStatusEnum.STOCK_NOT_ADDED)
      ) {
        filter['$or'].push({ isStockAdded: true });
      } else if (
        !removeDuplicates.includes(InInvoiceStatusEnum.STOCK_ADDED) &&
        removeDuplicates.includes(InInvoiceStatusEnum.STOCK_NOT_ADDED)
      ) {
        filter['$or'].push({ isStockAdded: false });
      }

      if (
        removeDuplicates.includes(InInvoiceStatusEnum.READY_TO_ADD) &&
        !removeDuplicates.includes(InInvoiceStatusEnum.NOT_READY_TO_ADD)
      ) {
        filter['$or'].push({ isReadyToAddToStockProcess: true });
      } else if (
        !removeDuplicates.includes(InInvoiceStatusEnum.READY_TO_ADD) &&
        removeDuplicates.includes(InInvoiceStatusEnum.NOT_READY_TO_ADD)
      ) {
        filter['$or'].push({ isReadyToAddToStockProcess: false });
      }

      if (
        removeDuplicates.includes(InInvoiceStatusEnum.PROCESS_STARTED) &&
        !removeDuplicates.includes(InInvoiceStatusEnum.PROCESS_NOT_STARTED)
      ) {
        filter['$or'].push({ isProcessStarted: true });
      } else if (
        !removeDuplicates.includes(InInvoiceStatusEnum.PROCESS_STARTED) &&
        removeDuplicates.includes(InInvoiceStatusEnum.PROCESS_NOT_STARTED)
      ) {
        filter['$or'].push({ isProcessStarted: false });
      }
    }
    return this.inInvoicesService.getInInvoices({
      ...getInInvoicesInput,
      filter,
    });
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.INVOICE)
  @UseGuards(RequireAuthGuard)
  @Query(() => InInvoiceResponse, {
    name: 'getInInvoiceById',
    description: 'Get In Invoice by id',
  })
  getInInvoiceById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.inInvoicesService.getInInvoiceById(id);
  }
  //@GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.INVOICE)
  //@UseGuards(RequireAuthGuard)
  //@Mutation(() => InInvoiceResponse, { name: 'addItemsBarcodeOfInInvoice' })
  //addItemsBarcodeOfInInvoice(
  //  @Args('outInvoiceInput') inInvoiceInput: AddBarcodesDto,
  //) {
  //  return this.inInvoicesService.addCodeBarToInInvoice(inInvoiceInput);
  //}
  //@GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.INVOICE)
  //@UseGuards(RequireAuthGuard)
  //@Mutation(() => InInvoiceResponse, {
  //  name: 'removeItemBarcodesOfInInvoice',
  //})
  //removeItemBarcodesOfInInvoice(
  //  @Args('inInvoiceInput') inInvoiceInput: RemoveBarcodesDto,
  //) {
  //  return this.inInvoicesService.removeCodeBarToInInvoice(inInvoiceInput);
  //}
  // @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.INVOICE)
  // @UseGuards(RequireAuthGuard)
  // @Mutation(() => InInvoiceResponse, {
  //   name: 'createInInvoice',
  // })
  // createInInvoice(
  //   @Args('createInInvoiceInput') createInInvoiceInput: CreateInInvoiceInput,
  // ) {
  //   return this.inInvoicesService.createInInvoice(createInInvoiceInput);
  // }
}
