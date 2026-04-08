import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { ErpService } from './erp.service';
import {
  ErpOutOrderResponse,
  ErpOutOrdersResponse,
} from './entities/erpOutOrder.entity';
import {
  ErpInPurchaseResponse,
  ErpInPurchasesResponse,
} from './entities/erpInPurchase.entity';
import { GetErpOutOrdersInput } from './dto/get-erpOutOrders.input';
import { GetErpInPurchaseOrdersInput } from './dto/get-erp-in-purchase-orders.input';
import { AssignOutInvoiceInput } from './dto/assign-out-invoice.input';
import { AssignStockReceptionInput } from './dto/assign-stock-reception.input';
import { UseGuards } from '@nestjs/common';
import {
  GuardPermissionRequested,
  RequireAuthGuard,
} from 'src/auth/auth-guard';
import { PermissionEnum, ModuleEnum } from 'src/common/enums';
import { Types } from 'mongoose';
import { GetKameSaleInput } from './dto/get-kame-sale.input';
import { GetKamePurchaseInput } from './dto/get-kame-purchase.input';
import { GetKameSaleResponse } from './entities/kameResponse.entity';
import { GetKamePurchaseResponse } from './entities/kamePurchaseResponse.entity';

@Resolver()
export class ErpResolver {
  constructor(private readonly erpService: ErpService) {}

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => ErpOutOrderResponse, {
    name: 'getErpOutOrders',
    description: 'Get ERP Out Orders paginated',
  })
  getErpOutOrders(@Args('input') input: GetErpOutOrdersInput) {
    return this.erpService.getErpOutOrders(input);
  }

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => ErpOutOrdersResponse, {
    name: 'getErpOutOrderById',
    description: 'Get ERP Out Order by id',
  })
  getErpOutOrderById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.erpService.getErpOutOrderById(id);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => ErpOutOrdersResponse, {
    name: 'assignOutInvoiceToErpOutOrder',
    description: 'Asignar una factura de salida a un ERP Out Order',
  })
  assignOutInvoiceToErpOutOrder(@Args('input') input: AssignOutInvoiceInput) {
    return this.erpService.assignOutInvoice(input);
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => GetKameSaleResponse, {
    name: 'getKameSale',
    description: 'Get Kame Sale',
  })
  getKameSale(@Args('input') input: GetKameSaleInput) {
    return this.erpService.getKameSale(input);
  }
  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => ErpOutOrdersResponse, {
    name: 'createErpOutOrder',
    description: 'Create ERP Out Order',
  })
  createErpOutOrder(@Args('input') input: GetKameSaleInput) {
    return this.erpService.createErpOutOrder(input);
  }

  // ErpInPurchase resolvers
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => ErpInPurchaseResponse, {
    name: 'getErpInPurchaseOrders',
    description: 'Get ERP In Purchase Orders paginated',
  })
  getErpInPurchaseOrders(@Args('input') input: GetErpInPurchaseOrdersInput) {
    return this.erpService.getErpInPurchaseOrders(input);
  }

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => ErpInPurchasesResponse, {
    name: 'getErpInPurchaseById',
    description: 'Get ERP In Purchase by id',
  })
  getErpInPurchaseById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.erpService.getErpInPurchaseById(id);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => ErpInPurchasesResponse, {
    name: 'assignStockReceptionToErpInPurchase',
    description: 'Asignar una recepción de stock a un ERP In Purchase',
  })
  assignStockReceptionToErpInPurchase(@Args('input') input: AssignStockReceptionInput) {
    return this.erpService.assignStockReception(input);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Query(() => GetKamePurchaseResponse, {
    name: 'getKamePurchase',
    description: 'Get Kame Purchase',
  })
  getKamePurchase(@Args('input') input: GetKamePurchaseInput) {
    return this.erpService.getKamePurchase(input);
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.STOCK)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => ErpInPurchasesResponse, {
    name: 'createErpInPurchase',
    description: 'Create ERP In Purchase',
  })
  createErpInPurchase(@Args('input') input: GetKamePurchaseInput) {
    return this.erpService.createErpInPurchase(input);
  }
}
