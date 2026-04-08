import { WarehouseTypeEnum } from 'src/common/enums';

export class UpsertWarehouseInput {
  name: string;
  code: string;
  officeId: string;
  status: boolean;
  updatedAt: Date;
}

export class CreateWarehouseInput {
  name: string;
  code?: string;
  officeId?: string;
  status?: boolean;
  warehouseType?: WarehouseTypeEnum;
}

export class UpdateWarehouseInput {
  name?: string;
  code?: string;
  officeId?: string;
  status?: boolean;
  warehouseType?: WarehouseTypeEnum;
}
