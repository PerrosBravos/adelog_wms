import { Inject, Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ERP_SERVICE } from 'src/common/constants';
import { ErpOutOrderRepository } from 'src/database/erpOutOrder/erpOutOrder.repository';
import { ErpService } from 'src/services/erp.service';

@Injectable()
export class SchedulerService {
  constructor(
    @Inject(ERP_SERVICE) private readonly kameService: ErpService,
    private readonly erpOutOrderRepository: ErpOutOrderRepository,
  ) {}

  // run cron every 8 hours
  @Cron(CronExpression.EVERY_2_HOURS)
  async getErpSales() {
    console.log(`${new Date()} CRON: getErpSales running`);
    // first day of the current month
    const dateInit = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      1,
    );
    // last day of the current month
    const dateFin = new Date(
      new Date().getFullYear(),
      new Date().getMonth() + 1,
      0,
    );
    const erpSales = await this.kameService.getSales(dateInit, dateFin);
    // create erp out orders from erp sales if not already created
    for (const erpSale of erpSales) {
      try {
        await this.erpOutOrderRepository.createErpOutOrder({
          externalId: erpSale.idFolio.toString(),
          documentType: erpSale.documentType,
          idFolio: erpSale.idFolio.toString(),
          socialReason: erpSale.socialReason,
          date: new Date(erpSale.date),
          items: erpSale.items,
          externalWarehouse: erpSale.warehouse,
          outInvoiceId: null,
          assignedAt: null,
          createdBy: null,
          originalData: erpSale.rawData as any,
        });
      } catch (error) {
        console.log(
          '🚀 ~ file: scheduler.service.ts:57 ~ SchedulerService ~ getErpSales ~ error:',
          error,
        );
      }
    }
  }
}
