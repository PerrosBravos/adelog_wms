import { Module } from '@nestjs/common';
import { StocksService } from './stocks.service';
import { StocksResolver, WarehouseResolver } from './stocks.resolver';
import { WarehouseModule } from 'src/database/warehouse/warehouse.module';
import { StockModule } from 'src/database/stock/stock.module';
import { StockHistoryModule } from 'src/database/stockHistory/stock.module';
import { OutInvoiceModule } from 'src/database/outInvoice/outInvoice.module';
import { BsaleModule } from 'src/bsale/bsale.module';
import { InInvoiceModule } from 'src/database/inInvoice/inInvoice.module';
import { StockReceptionModule } from 'src/database/stockReception/stockReception.module';
import { VariantModule } from 'src/database/variant/variant.module';
import { VariantRepository } from 'src/database/variant/variant.repository';
import { StockMovementModule } from 'src/database/stockMovement/stockMovement.module';
@Module({
  imports: [
    StockModule,
    WarehouseModule,
    StockHistoryModule,
    OutInvoiceModule,
    BsaleModule,
    InInvoiceModule,
    StockReceptionModule,
    VariantModule,
    StockMovementModule,
  ],
  providers: [StocksResolver, WarehouseResolver, StocksService, VariantRepository],
})
export class StocksModule { }
