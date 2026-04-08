import { registerEnumType } from '@nestjs/graphql';

export enum StatusEnum {
  OK = 'OK',
  ERROR = 'ERROR',
}
registerEnumType(StatusEnum, {
  name: 'StatusEnum',
  description: 'StatusEnum enum type',
});
export enum PermissionEnum {
  R = 'R',
  RW = 'RW',
}
registerEnumType(PermissionEnum, {
  name: 'PermissionEnum',
  description: 'PermissionEnum enum type',
});
export enum PagesEnum {
  USER = 'USER',
  PRODUCT = 'PRODUCT',
  CONFIGURATION = 'CONFIGURATION',
  GENERAL = 'GENERAL',
  STOCK = 'STOCK',
}
registerEnumType(PagesEnum, {
  name: 'PagesEnum',
  description: 'PagesEnum enum type',
});
export enum ModuleEnum {
  USER = 'USER',
  PRODUCT = 'PRODUCT',
  CONFIGURATION = 'CONFIGURATION',
  STOCK = 'STOCK',
  INVOICE = 'INVOICE',
}
registerEnumType(ModuleEnum, {
  name: 'ModuleEnum',
  description: 'ModuleEnum enum type',
});

export enum SortOrderEnum {
  ASC = 1,
  DESC = -1,
}
registerEnumType(SortOrderEnum, {
  name: 'SortOrderEnum',
  description: 'SortOrderEnum enum type',
});

export enum StockActionEnum {
  IN = 'IN',
  OUT = 'OUT',
}
registerEnumType(StockActionEnum, {
  name: 'StockActionEnum',
  description: 'StockActionEnum enum type',
});
export enum OutInvoiceStatusEnum {
  STOCK_DISCOUNTED = 'STOCK_DISCOUNTED',
  PROCESS_STARTED = 'PROCESS_STARTED',
  READY_TO_DISCOUNT = 'READY_TO_DISCOUNT',
}
registerEnumType(OutInvoiceStatusEnum, {
  name: 'OutInvoiceStatusEnum',
  description: 'OutInvoiceStatusEnum enum type',
});

export enum InInvoiceStatusEnum {
  STOCK_ADDED = 'STOCK_ADDED',
  STOCK_NOT_ADDED = 'STOCK_NOT_ADDED',
  PROCESS_STARTED = 'PROCESS_STARTED',
  PROCESS_NOT_STARTED = 'PROCESS_NOT_STARTED',
  READY_TO_ADD = 'READY_TO_ADD',
  NOT_READY_TO_ADD = 'NOT_READY_TO_ADD',
}
registerEnumType(InInvoiceStatusEnum, {
  name: 'InInvoiceStatusEnum',
  description: 'InInvoiceStatusEnum enum type',
});

export enum ProductTypeEnum {
  UNIT = 'UNIT',
  BATCH = 'BATCH',
}
registerEnumType(ProductTypeEnum, {
  name: 'ProductTypeEnum',
  description: 'ProductTypeEnum enum type',
});

export enum WarehouseTypeEnum {
  SALES = 'SALES',
  RENT = 'RENT',
  MAINTENANCE = 'MAINTENANCE',
}
registerEnumType(WarehouseTypeEnum, {
  name: 'WarehouseTypeEnum',
  description: 'WarehouseTypeEnum enum type',
});

export enum MovementOperationEnum {
  MOVE_BATCH = 'MOVE_BATCH',
  MOVE_STOCKS = 'MOVE_STOCKS',
  MOVE_STOCKS_BATCH = 'MOVE_STOCKS_BATCH',
}
registerEnumType(MovementOperationEnum, {
  name: 'MovementOperationEnum',
  description: 'MovementOperationEnum enum type',
});

export enum OutInvoiceMovementTypeEnum {
  OUT_STOCK = 'OUT_STOCK',
  OUT_STOCK_BATCH = 'OUT_STOCK_BATCH',
  OUT_BATCH = 'OUT_BATCH',
}
registerEnumType(OutInvoiceMovementTypeEnum, {
  name: 'OutInvoiceMovementTypeEnum',
  description: 'OutInvoiceMovementTypeEnum enum type',
});

export enum KameSaleTypeEnum {
  BOLETA_ELECTRONICA = 'Boleta Electrónica',
  FACTURA_ELECTRONICA = 'Factura Electrónica',
  NOTA_DE_CREDITO_ELECTRONICA = 'Nota de Crédito Electrónica',
  FACTURA = 'Factura',
}
