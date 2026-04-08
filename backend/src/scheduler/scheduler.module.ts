import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { SchedulerService } from './scheduler.service';
import { ServicesModule } from '../services/services.module';
import { ErpOutOrderModule } from '../database/erpOutOrder/erpOutOrder.module';

@Module({
  imports: [ScheduleModule.forRoot(), ServicesModule, ErpOutOrderModule],
  providers: [SchedulerService],
})
export class SchedulerModule {}
