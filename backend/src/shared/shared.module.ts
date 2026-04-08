import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  BsaleConfig,
  BsaleConfigSchema,
} from 'src/database/bsale-config/bsale-config.model';
import { Role, RoleSchema } from 'src/database/role/role.model';
import { User, UserSchema } from 'src/database/user/user.model';
import { Variant, VariantSchema } from 'src/database/variant/variant.model';
import {
  Warehouse,
  WarehouseSchema,
} from 'src/database/warehouse/warehouse.model';
import { Stock, StockSchema } from 'src/database/stock/stock.model';
import {
  StockHistory,
  StockHistorySchema,
} from 'src/database/stockHistory/stock-history.model';
import {
  OutInvoice,
  OutInvoiceSchema,
} from 'src/database/outInvoice/outInvoice.model';
import { Invoice, InvoiceSchema } from 'src/database/invoice/invoice.model';
import {
  InInvoice,
  InInvoiceSchema,
} from 'src/database/inInvoice/inInvoice.model';
import {
  StockReception,
  StockReceptionSchema,
} from 'src/database/stockReception/stockReception.model';
import {
  StockMovement,
  StockMovementSchema,
} from 'src/database/stockMovement/stockMovement.model';
import {
  ErpOutOrder,
  ErpOutOrderSchema,
} from 'src/database/erpOutOrder/erpOutOrder.model';
import { ErpInPurchase, ErpInPurchaseSchema } from 'src/database/erpInPurchase/erpInPurchase.model';
@Global()
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Role.name, schema: RoleSchema },
      { name: BsaleConfig.name, schema: BsaleConfigSchema },
      { name: Variant.name, schema: VariantSchema },
      { name: Warehouse.name, schema: WarehouseSchema },
      { name: Stock.name, schema: StockSchema },
      { name: StockHistory.name, schema: StockHistorySchema },
      { name: OutInvoice.name, schema: OutInvoiceSchema },
      { name: Invoice.name, schema: InvoiceSchema },
      { name: InInvoice.name, schema: InInvoiceSchema },
      { name: StockReception.name, schema: StockReceptionSchema },
      { name: StockMovement.name, schema: StockMovementSchema },
      { name: ErpOutOrder.name, schema: ErpOutOrderSchema },
      { name: ErpInPurchase.name, schema: ErpInPurchaseSchema },
    ]),
  ],
  exports: [MongooseModule],
})
export class SharedModule {}
