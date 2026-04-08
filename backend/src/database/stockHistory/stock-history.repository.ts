import { ClientSession, Model, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { StockHistory, StockHistoryDocument } from './stock-history.model';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';
import { CreateStockHistoryInput } from './dtos/create-stock-history.dto';
@Injectable()
export class StockHistoryRepository extends EntityRepository<StockHistoryDocument> {
  constructor(
    @InjectModel(StockHistory.name)
    private stockHistoryModel: Model<StockHistoryDocument>,
  ) {
    super(stockHistoryModel);
  }

  async getStockHistories(inputPagination: PaginationInterface) {
    const stocks = await this.getAllPaginated(inputPagination);
    return stocks;
  }

  async getStockHistoryByArgs(args: object) {
    const stock = await this.findOne({
      ...args,
      deleted: false,
    });
    return stock || null;
  }
  async createStockHistory(
    stockHistoryInput: CreateStockHistoryInput,
    session?: ClientSession,
  ) {
    const stockHistory = new this.stockHistoryModel({
      ...stockHistoryInput,
      stockId: new Types.ObjectId(stockHistoryInput.stockId),
    });
    const newStockHistory = await stockHistory.save(session ? { session } : {});
    return newStockHistory;
  }
}
