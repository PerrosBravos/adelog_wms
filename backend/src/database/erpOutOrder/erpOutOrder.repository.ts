import { Model, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ErpOutOrder, ErpOutOrderDocument } from './erpOutOrder.model';
import { CreateErpOutOrderDto } from './dtos/create-erpOutOrder.dto';
import { UpdateErpOutOrderDto } from './dtos/update-erpOutOrder.dto';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';

@Injectable()
export class ErpOutOrderRepository extends EntityRepository<ErpOutOrderDocument> {
  constructor(
    @InjectModel(ErpOutOrder.name)
    private erpOutOrderModel: Model<ErpOutOrderDocument>,
  ) {
    super(erpOutOrderModel);
  }

  async getErpOutOrderByArgs(args: object = {}): Promise<ErpOutOrder | null> {
    const erpOutOrder = await this.erpOutOrderModel.findOne({
      ...args,
      deleted: false,
    });
    return erpOutOrder || null;
  }

  async getErpOutOrderById(id: Types.ObjectId): Promise<ErpOutOrder | null> {
    return await this.getErpOutOrderByArgs({ _id: id });
  }

  async getErpOutOrderByExternalId(
    externalId: string,
  ): Promise<ErpOutOrder | null> {
    return await this.getErpOutOrderByArgs({ externalId, deleted: false });
  }

  async createErpOutOrder(args: CreateErpOutOrderDto): Promise<ErpOutOrder> {
    // Check if ERP Out Order with same externalId already exists
    const erpOutOrderExists = await this.getErpOutOrderByArgs({
      externalId: args.externalId,
      documentType: args.documentType,
      deleted: false,
    });
    if (erpOutOrderExists)
      throw new Error('ERP Out Order con este ID externo ya existe');

    const erpOutOrder = new this.erpOutOrderModel(args);
    return await erpOutOrder.save();
  }

  async updateErpOutOrder(
    args: UpdateErpOutOrderDto,
  ): Promise<ErpOutOrder | null> {
    const {
      externalId,
      documentType,
      rut,
      idFolio,
      socialReason,
      date,
      items,
      externalWarehouse,
      outInvoiceId,
      assignedAt,
    } = args;

    // Find ERP Out Order
    const erpOutOrder = await this.getErpOutOrderByArgs({
      _id: args.id,
      deleted: false,
    });
    if (!erpOutOrder) throw new Error('ERP Out Order no existe');

    // Check if updating externalId and if it conflicts with another ERP Out Order
    if (externalId && externalId !== erpOutOrder.externalId) {
      const externalIdExists = await this.getErpOutOrderByArgs({
        externalId,
        deleted: false,
        _id: { $ne: args.id },
      });
      if (externalIdExists)
        throw new Error('ERP Out Order con este ID externo ya existe');
    }

    // Update fields
    if (externalId) erpOutOrder.externalId = externalId;
    if (documentType) erpOutOrder.documentType = documentType;
    if (rut !== undefined) erpOutOrder.rut = rut;
    if (idFolio) erpOutOrder.idFolio = idFolio;
    if (socialReason) erpOutOrder.socialReason = socialReason;
    if (date) erpOutOrder.date = date;
    if (items) {
      // Map DTOs to ErpOutOrderItem models
      erpOutOrder.items = items.map((item, index) => ({
        sku: item.sku || erpOutOrder.items?.[index]?.sku || '',
        description:
          item.description || erpOutOrder.items?.[index]?.description || '',
        qty: item.qty || erpOutOrder.items?.[index]?.qty || 0,
        priceUnit: item.priceUnit || erpOutOrder.items?.[index]?.priceUnit || 0,
        discount: item.discount || erpOutOrder.items?.[index]?.discount || 0,
        total: item.total || erpOutOrder.items?.[index]?.total || 0,
        unitMeasure:
          item.unitMeasure || erpOutOrder.items?.[index]?.unitMeasure || '',
        unitBusiness:
          item.unitBusiness || erpOutOrder.items?.[index]?.unitBusiness || '',
        discountPercentage:
          item.discountPercentage ||
          erpOutOrder.items?.[index]?.discountPercentage ||
          0,
      }));
    }
    if (externalWarehouse !== undefined) {
      erpOutOrder.externalWarehouse = externalWarehouse;
    }
    if (outInvoiceId !== undefined) erpOutOrder.outInvoiceId = outInvoiceId;
    if (assignedAt !== undefined) erpOutOrder.assignedAt = assignedAt;

    return await this.erpOutOrderModel.findOneAndUpdate(
      { _id: args.id, deleted: false },
      erpOutOrder,
      {
        new: true,
      },
    );
  }

  async updateStatus(
    id: Types.ObjectId,
    status: boolean,
  ): Promise<ErpOutOrder | null> {
    return await this.erpOutOrderModel.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );
  }

  async getActiveErpOutOrders(): Promise<ErpOutOrder[]> {
    return await this.erpOutOrderModel.find({
      status: true,
      deleted: false,
    });
  }

  async getErpOutOrders(inputPagination: PaginationInterface) {
    const erpOutOrders = await this.getAllPaginated(inputPagination);
    return erpOutOrders;
  }

  async deleteErpOutOrder(id: Types.ObjectId): Promise<boolean> {
    const result = await this.erpOutOrderModel.findOneAndUpdate(
      { _id: id, deleted: false },
      {
        deleted: true,
        deletedAt: new Date(),
        status: false,
      },
      { new: true },
    );
    return !!result;
  }
}
