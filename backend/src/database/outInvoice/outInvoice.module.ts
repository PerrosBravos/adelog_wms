import { Module } from '@nestjs/common';
import { OutInvoiceRepository } from './outInvoice.repository';

@Module({
  providers: [OutInvoiceRepository],
  exports: [OutInvoiceRepository],
})
export class OutInvoiceModule {}
