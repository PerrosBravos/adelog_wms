import { Model, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ErpInPurchase, ErpInPurchaseDocument } from './erpInPurchase.model';
import { CreateErpInPurchaseDto } from './dtos/create-erpInPurchase.dto';
import { UpdateErpInPurchaseDto } from './dtos/update-erpInPurchase.dto';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';

@Injectable()
export class ErpInPurchaseRepository extends EntityRepository<ErpInPurchaseDocument> {
  constructor(
    @InjectModel(ErpInPurchase.name)
    private erpInPurchaseModel: Model<ErpInPurchaseDocument>,
  ) {
    super(erpInPurchaseModel);
  }

  async getErpInPurchaseByArgs(args: object = {}): Promise<ErpInPurchase | null> {
    const erpInPurchase = await this.erpInPurchaseModel.findOne({
      ...args,
      deleted: false,
    });
    return erpInPurchase || null;
  }

  async getErpInPurchaseById(id: Types.ObjectId): Promise<ErpInPurchase | null> {
    return await this.getErpInPurchaseByArgs({ _id: id });
  }

  async getErpInPurchaseByExternalId(
    externalId: string,
  ): Promise<ErpInPurchase | null> {
    return await this.getErpInPurchaseByArgs({ externalId, deleted: false });
  }

  async createErpInPurchase(args: CreateErpInPurchaseDto): Promise<ErpInPurchase> {
    // Check if ERP In Purchase with same externalId already exists
    const erpInPurchaseExists = await this.getErpInPurchaseByArgs({
      externalId: args.externalId,
      documentType: args.documentType,
      deleted: false,
    });
    if (erpInPurchaseExists)
      throw new Error('ERP In Purchase con este ID externo ya existe');

    const erpInPurchase = new this.erpInPurchaseModel(args);
    return await erpInPurchase.save();
  }

  async updateErpInPurchase(
    args: UpdateErpInPurchaseDto,
  ): Promise<ErpInPurchase | null> {
    const {
      externalId,
      documentType,
      rut,
      idFolio,
      socialReason,
      date,
      items,
      stockReceptionId,
      assignedAt,
    } = args;

    // Find ERP In Purchase
    const erpInPurchase = await this.getErpInPurchaseByArgs({
      _id: args.id,
      deleted: false,
    });
    if (!erpInPurchase) throw new Error('ERP In Purchase no existe');

    // Check if updating externalId and if it conflicts with another ERP In Purchase
    if (externalId && externalId !== erpInPurchase.externalId) {
      const externalIdExists = await this.getErpInPurchaseByArgs({
        externalId,
        deleted: false,
        _id: { $ne: args.id },
      });
      if (externalIdExists)
        throw new Error('ERP In Purchase con este ID externo ya existe');
    }

    // Update fields
    if (externalId) erpInPurchase.externalId = externalId;
    if (documentType) erpInPurchase.documentType = documentType;
    if (rut !== undefined) erpInPurchase.rut = rut;
    if (idFolio) erpInPurchase.idFolio = idFolio;
    if (socialReason) erpInPurchase.socialReason = socialReason;
    if (date) erpInPurchase.date = date;
    if (items) {
      // Map DTOs to ErpInPurchaseItem models
      erpInPurchase.items = items.map((item, index) => ({
        sku: item.sku || erpInPurchase.items?.[index]?.sku || '',
        description:
          item.description || erpInPurchase.items?.[index]?.description || '',
        qty: item.qty || erpInPurchase.items?.[index]?.qty || 0,
        priceUnit: item.priceUnit || erpInPurchase.items?.[index]?.priceUnit || 0,
        discount: item.discount || erpInPurchase.items?.[index]?.discount || 0,
        total: item.total || erpInPurchase.items?.[index]?.total || 0,
        unitMeasure:
          item.unitMeasure || erpInPurchase.items?.[index]?.unitMeasure || '',
        unitBusiness:
          item.unitBusiness || erpInPurchase.items?.[index]?.unitBusiness || '',
        discountPercentage:
          item.discountPercentage ||
          erpInPurchase.items?.[index]?.discountPercentage ||
          0,
      }));
    }
    if (stockReceptionId !== undefined) erpInPurchase.stockReceptionId = stockReceptionId;
    if (assignedAt !== undefined) erpInPurchase.assignedAt = assignedAt;

    return await this.erpInPurchaseModel.findOneAndUpdate(
      { _id: args.id, deleted: false },
      { $set: erpInPurchase },
      {
        new: true,
      },
    );
  }

  async updateStatus(
    id: Types.ObjectId,
    status: boolean,
  ): Promise<ErpInPurchase | null> {
    return await this.erpInPurchaseModel.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true },
    );
  }

  async getActiveErpInPurchases(): Promise<ErpInPurchase[]> {
    return await this.erpInPurchaseModel.find({
      status: true,
      deleted: false,
    });
  }

  async getErpInPurchases(inputPagination: PaginationInterface) {
    const erpInPurchases = await this.getAllPaginated(inputPagination);
    return erpInPurchases;
  }

  async deleteErpInPurchase(id: Types.ObjectId): Promise<boolean> {
    const result = await this.erpInPurchaseModel.findOneAndUpdate(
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
