import { Module } from '@nestjs/common';
import { BsaleController } from './bsale.controller';
import { HttpModule } from '@nestjs/axios';
import { BsaleService } from './bsale.service';
import { BsaleConfigModule } from 'src/database/bsale-config/bsale-config.module';
import { VariantModule } from 'src/database/variant/variant.module';
import { WarehouseModule } from 'src/database/warehouse/warehouse.module';
import { StockModule } from 'src/database/stock/stock.module';
import { OutInvoiceModule } from 'src/database/outInvoice/outInvoice.module';
import { InvoiceModule } from 'src/database/invoice/invoice.module';
import { InInvoiceModule } from 'src/database/inInvoice/inInvoice.module';
import { StockReceptionModule } from 'src/database/stockReception/stockReception.module';
import { StockHistoryModule } from 'src/database/stockHistory/stock.module';
@Module({
  imports: [
    BsaleConfigModule,
    HttpModule,
    VariantModule,
    WarehouseModule,
    StockModule,
    OutInvoiceModule,
    InvoiceModule,
    InInvoiceModule,
    StockReceptionModule,
    StockHistoryModule,
  ],
  controllers: [BsaleController],
  providers: [BsaleService],
  exports: [BsaleService],
})
export class BsaleModule {}
