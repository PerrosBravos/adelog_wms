import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: any;
};

export type AddBarcodeItemStockMovementInput = {
  barCodes: Array<Scalars['String']>;
  id: Scalars['ID'];
  stockId: Scalars['ID'];
};

export type AddBarcodeStockReceptionDto = {
  id: Scalars['ID'];
  items: Array<ItemStockReceptionDto>;
};

export type AddBarcodesOutInvoiceDto = {
  id: Scalars['ID'];
  items: Array<AddBarcodesOutInvoiceItemInput>;
};

export type AddBarcodesOutInvoiceItemInput = {
  barCodes: Array<Scalars['String']>;
  id: Scalars['ID'];
  stockId: Scalars['ID'];
};

export type AddBarcodesStockMovementDto = {
  id: Scalars['ID'];
  items: Array<AddBarcodeItemStockMovementInput>;
};

export type AddBatchBarcodeDto = {
  id: Scalars['ID'];
  items: Array<BatchBarcodeItemDto>;
};

export type AddBatchOriginToOutInvoiceInput = {
  id: Scalars['ID'];
  items: Array<OutInvoiceBatchOriginItemInput>;
};

export type AddBatchOriginToStockMovementDto = {
  id: Scalars['ID'];
  items: Array<BatchOriginItemInput>;
};

export type AssignOutInvoiceInput = {
  /** ID del ErpOutOrder */
  erpOutOrderId: Scalars['ID'];
  /** ID del OutInvoice a asignar */
  outInvoiceId: Scalars['ID'];
};

export type AssignStockReceptionInput = {
  /** ID del ErpInPurchase */
  erpInPurchaseId: Scalars['ID'];
  /** ID del StockReception a asignar */
  stockReceptionId: Scalars['ID'];
};

export type Batch = {
  __typename?: 'Batch';
  batchBarcode: Scalars['String'];
  createdAt?: Maybe<Scalars['DateTime']>;
  height?: Maybe<Scalars['Float']>;
  id: Scalars['ID'];
  length?: Maybe<Scalars['Float']>;
  stockBarCodes: Array<Scalars['String']>;
  stockQty: Scalars['Float'];
  weight?: Maybe<Scalars['Float']>;
  width?: Maybe<Scalars['Float']>;
};

export type BatchBarcodeItemDto = {
  batchBarcode: Scalars['String'];
  id: Scalars['ID'];
  stockId: Scalars['ID'];
};

export type BatchOriginItemInput = {
  batchIdOrigin: Scalars['ID'];
  itemId: Scalars['ID'];
  stockId: Scalars['ID'];
};

export type CategoriesResponse = {
  __typename?: 'CategoriesResponse';
  currentPage: Scalars['Float'];
  data: Array<CategoryEntity>;
  message: Scalars['String'];
  rows: Scalars['Float'];
  success: Scalars['Boolean'];
  total: Scalars['Float'];
  totalPages: Scalars['Float'];
};

export type CategoryEntity = {
  __typename?: 'CategoryEntity';
  createdAt?: Maybe<Scalars['String']>;
  id: Scalars['String'];
  name: Scalars['String'];
  status: Scalars['Boolean'];
  updatedAt?: Maybe<Scalars['String']>;
};

export type CategoryResponse = {
  __typename?: 'CategoryResponse';
  data?: Maybe<CategoryEntity>;
  message: Scalars['String'];
  success: Scalars['Boolean'];
};

export type CreateCategoryInput = {
  name: Scalars['String'];
};

export type CreateOutInvoiceInput = {
  externalId?: InputMaybe<Scalars['String']>;
  items: Array<ItemOutInvoiceInput>;
  warehouseId: Scalars['ID'];
};

export type CreateProductInput = {
  barcode?: InputMaybe<Scalars['String']>;
  barcodeMandatory: Scalars['Boolean'];
  category?: InputMaybe<Scalars['String']>;
  code: Scalars['String'];
  defaultBatchHeight?: InputMaybe<Scalars['Float']>;
  defaultBatchLength?: InputMaybe<Scalars['Float']>;
  defaultBatchWeight?: InputMaybe<Scalars['Float']>;
  defaultBatchWidth?: InputMaybe<Scalars['Float']>;
  description?: InputMaybe<Scalars['String']>;
  externalVariantId?: InputMaybe<Scalars['String']>;
  height?: InputMaybe<Scalars['Float']>;
  length?: InputMaybe<Scalars['Float']>;
  productTitle?: InputMaybe<Scalars['String']>;
  productType: ProductTypeEnum;
  weight?: InputMaybe<Scalars['Float']>;
  width?: InputMaybe<Scalars['Float']>;
};

export type CreateProductsBatchInput = {
  products: Array<CreateProductInput>;
};

export type CreateRoleInput = {
  code: Scalars['String'];
  description?: InputMaybe<Scalars['String']>;
  modules: Array<ModulesInput>;
  name: Scalars['String'];
  pages: Array<PagesInput>;
  status: Scalars['Boolean'];
};

export type CreateStockMovementInput = {
  items: Array<CreateStockMovementItemsInput>;
  warehouseDestinationId: Scalars['ID'];
  warehouseOriginId: Scalars['ID'];
};

export type CreateStockMovementItemsInput = {
  barcodeMandatory: Scalars['Boolean'];
  /** Batch id destination */
  batchIdDestination?: InputMaybe<Scalars['ID']>;
  /** Batch id origin */
  batchIdOrigin?: InputMaybe<Scalars['ID']>;
  length?: InputMaybe<Scalars['Float']>;
  movementOperation: MovementOperationEnum;
  productType: ProductTypeEnum;
  sku: Scalars['String'];
  stockId: Scalars['ID'];
  stockQty: Scalars['Float'];
  weight?: InputMaybe<Scalars['Float']>;
  width?: InputMaybe<Scalars['Float']>;
};

export type CreateStockReceptionInput = {
  externalId?: InputMaybe<Scalars['String']>;
  items: Array<CreateStockReceptionItemsInput>;
  warehouseId: Scalars['ID'];
};

export type CreateStockReceptionItemsInput = {
  batchBarcode?: InputMaybe<Scalars['String']>;
  height?: InputMaybe<Scalars['Float']>;
  isReadyToAddedProcess: Scalars['Boolean'];
  length?: InputMaybe<Scalars['Float']>;
  productType: ProductTypeEnum;
  sku: Scalars['String'];
  stockBarcodes: Array<Scalars['String']>;
  stockId: Scalars['ID'];
  stockQty: Scalars['Float'];
  weight?: InputMaybe<Scalars['Float']>;
  width?: InputMaybe<Scalars['Float']>;
};

export type CreateUserInput = {
  email: Scalars['String'];
  isRoot: Scalars['Boolean'];
  lastName: Scalars['String'];
  name: Scalars['String'];
  password: Scalars['String'];
  phone?: InputMaybe<Scalars['String']>;
  roleId: Scalars['ID'];
  status: Scalars['Boolean'];
};

export type CreateWarehouseInput = {
  code?: InputMaybe<Scalars['String']>;
  name: Scalars['String'];
  officeId?: InputMaybe<Scalars['String']>;
  status?: InputMaybe<Scalars['Boolean']>;
  warehouseType?: InputMaybe<WarehouseTypeEnum>;
};

/** ERP In Purchase system configuration */
export type ErpInPurchase = {
  __typename?: 'ErpInPurchase';
  assignedAt?: Maybe<Scalars['DateTime']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  date: Scalars['DateTime'];
  documentType: Scalars['String'];
  externalId: Scalars['String'];
  id: Scalars['ID'];
  idFolio: Scalars['String'];
  items: Array<ErpInPurchaseItem>;
  rut?: Maybe<Scalars['String']>;
  socialReason: Scalars['String'];
  status: Scalars['Boolean'];
  stockReceptionId?: Maybe<Scalars['ID']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};

export type ErpInPurchaseItem = {
  __typename?: 'ErpInPurchaseItem';
  description: Scalars['String'];
  discount?: Maybe<Scalars['Float']>;
  discountPercentage?: Maybe<Scalars['Float']>;
  priceUnit?: Maybe<Scalars['Float']>;
  qty: Scalars['Float'];
  sku: Scalars['String'];
  total?: Maybe<Scalars['Float']>;
  unitBusiness?: Maybe<Scalars['String']>;
  unitMeasure?: Maybe<Scalars['String']>;
};

/** ErpInPurchase Response paginated */
export type ErpInPurchaseResponse = {
  __typename?: 'ErpInPurchaseResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<ErpInPurchase>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

/** ErpInPurchase Response */
export type ErpInPurchasesResponse = {
  __typename?: 'ErpInPurchasesResponse';
  data?: Maybe<ErpInPurchase>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** ERP Out Order system configuration */
export type ErpOutOrder = {
  __typename?: 'ErpOutOrder';
  assignedAt?: Maybe<Scalars['DateTime']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  date: Scalars['DateTime'];
  documentType: Scalars['String'];
  externalId: Scalars['String'];
  externalWarehouse: Scalars['String'];
  id: Scalars['ID'];
  idFolio: Scalars['String'];
  items: Array<ErpOutOrderItem>;
  outInvoiceId?: Maybe<Scalars['ID']>;
  rut?: Maybe<Scalars['String']>;
  socialReason: Scalars['String'];
  status: Scalars['Boolean'];
  updatedAt?: Maybe<Scalars['DateTime']>;
};

export type ErpOutOrderItem = {
  __typename?: 'ErpOutOrderItem';
  description: Scalars['String'];
  discount?: Maybe<Scalars['Float']>;
  discountPercentage?: Maybe<Scalars['Float']>;
  priceUnit?: Maybe<Scalars['Float']>;
  qty: Scalars['Float'];
  sku: Scalars['String'];
  total?: Maybe<Scalars['Float']>;
  unitBusiness?: Maybe<Scalars['String']>;
  unitMeasure?: Maybe<Scalars['String']>;
};

/** ErpOutOrder Response paginated */
export type ErpOutOrderResponse = {
  __typename?: 'ErpOutOrderResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<ErpOutOrder>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

/** ErpOutOrder Response */
export type ErpOutOrdersResponse = {
  __typename?: 'ErpOutOrdersResponse';
  data?: Maybe<ErpOutOrder>;
  message: Scalars['String'];
  status: StatusEnum;
};

export type GetErpInPurchaseOrdersInput = {
  filter?: InputMaybe<Scalars['String']>;
  page?: Scalars['Int'];
  rows?: Scalars['Int'];
};

export type GetErpOutOrdersInput = {
  filter?: InputMaybe<Scalars['String']>;
  page?: InputMaybe<Scalars['Float']>;
  rows?: InputMaybe<Scalars['Float']>;
  sortBy?: InputMaybe<Scalars['String']>;
  sortOrder?: InputMaybe<SortOrderEnum>;
};

export type GetInInvoicesInput = {
  filter?: InputMaybe<Scalars['String']>;
  page?: InputMaybe<Scalars['Float']>;
  rows?: InputMaybe<Scalars['Float']>;
  sortBy?: InputMaybe<Scalars['String']>;
  sortOrder?: InputMaybe<SortOrderEnum>;
  statusInvoices: Array<InInvoiceStatusEnum>;
};

export type GetKamePurchaseInput = {
  idPurchase: Scalars['String'];
};

/** Kame Purchase Response */
export type GetKamePurchaseResponse = {
  __typename?: 'GetKamePurchaseResponse';
  data?: Maybe<KamePurchaseEntity>;
  message: Scalars['String'];
  status: StatusEnum;
};

export type GetKameSaleInput = {
  idSale: Scalars['String'];
};

/** Kame Response */
export type GetKameSaleResponse = {
  __typename?: 'GetKameSaleResponse';
  data?: Maybe<KameSaleEntity>;
  message: Scalars['String'];
  status: StatusEnum;
};

export type GetStocksHistoryInput = {
  filter?: InputMaybe<Scalars['String']>;
  page?: InputMaybe<Scalars['Float']>;
  rows?: InputMaybe<Scalars['Float']>;
  sortBy?: InputMaybe<Scalars['String']>;
  sortOrder?: InputMaybe<SortOrderEnum>;
  stockId?: InputMaybe<Scalars['ID']>;
};

export type GetStocksInput = {
  filter?: InputMaybe<Scalars['String']>;
  page?: InputMaybe<Scalars['Float']>;
  rows?: InputMaybe<Scalars['Float']>;
  sortBy?: InputMaybe<Scalars['String']>;
  sortOrder?: InputMaybe<SortOrderEnum>;
  warehouseId: Scalars['ID'];
};

export type InInvoice = {
  __typename?: 'InInvoice';
  createdAt?: Maybe<Scalars['DateTime']>;
  id: Scalars['ID'];
  idBsale: Scalars['String'];
  invoiceDocumentType: Scalars['String'];
  invoiceNumber: Scalars['String'];
  isProcessStarted: Scalars['Boolean'];
  isReadyToAddToStockProcess: Scalars['Boolean'];
  isStockAdded: Scalars['Boolean'];
  items: Array<ItemInInvoice>;
  status: Scalars['Boolean'];
  stockAddedDate?: Maybe<Scalars['DateTime']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
  urlPublicView: Scalars['String'];
};

/** OutInvoice Response */
export type InInvoiceResponse = {
  __typename?: 'InInvoiceResponse';
  data?: Maybe<InInvoice>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** InInvoiceStatusEnum enum type */
export enum InInvoiceStatusEnum {
  NOT_READY_TO_ADD = 'NOT_READY_TO_ADD',
  PROCESS_NOT_STARTED = 'PROCESS_NOT_STARTED',
  PROCESS_STARTED = 'PROCESS_STARTED',
  READY_TO_ADD = 'READY_TO_ADD',
  STOCK_ADDED = 'STOCK_ADDED',
  STOCK_NOT_ADDED = 'STOCK_NOT_ADDED'
}

/** OutInvoice Response paginated */
export type InInvoicesResponse = {
  __typename?: 'InInvoicesResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<InInvoice>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

export type ItemInInvoice = {
  __typename?: 'ItemInInvoice';
  barCodes: Array<Scalars['String']>;
  isReadyToAddedProcess: Scalars['Boolean'];
  qty: Scalars['Float'];
  sku: Scalars['String'];
  stockId: Scalars['ID'];
};

export type ItemOutInvoiceInput = {
  barcodeMandatory: Scalars['Boolean'];
  batchId?: InputMaybe<Scalars['ID']>;
  height?: InputMaybe<Scalars['Float']>;
  length?: InputMaybe<Scalars['Float']>;
  movementType: OutInvoiceMovementTypeEnum;
  productType: ProductTypeEnum;
  sku: Scalars['String'];
  stockBarcodes: Array<Scalars['String']>;
  stockId: Scalars['ID'];
  stockQty: Scalars['Float'];
  weight?: InputMaybe<Scalars['Float']>;
  width?: InputMaybe<Scalars['Float']>;
};

export type ItemRemoveBarcodesDto = {
  barCodes: Array<Scalars['String']>;
  id: Scalars['ID'];
  stockId: Scalars['ID'];
};

export type ItemStockMovement = {
  __typename?: 'ItemStockMovement';
  barcodeMandatory: Scalars['Boolean'];
  batchIdDestination?: Maybe<Scalars['ID']>;
  batchIdOrigin?: Maybe<Scalars['ID']>;
  height?: Maybe<Scalars['Float']>;
  id: Scalars['ID'];
  isReadyToMoveStockProcess: Scalars['Boolean'];
  length?: Maybe<Scalars['Float']>;
  movementOperation: MovementOperationEnum;
  productType: ProductTypeEnum;
  sku: Scalars['String'];
  stockBarcodes: Array<Scalars['String']>;
  stockId: Scalars['ID'];
  stockQty: Scalars['Float'];
  weight?: Maybe<Scalars['Float']>;
  width?: Maybe<Scalars['Float']>;
};

export type ItemStockReception = {
  __typename?: 'ItemStockReception';
  batchBarcode?: Maybe<Scalars['String']>;
  height?: Maybe<Scalars['Float']>;
  id: Scalars['ID'];
  isReadyToAddedProcess: Scalars['Boolean'];
  length?: Maybe<Scalars['Float']>;
  productType: ProductTypeEnum;
  sku: Scalars['String'];
  stockBarcodes: Array<Scalars['String']>;
  stockId: Scalars['ID'];
  stockQty: Scalars['Float'];
  weight?: Maybe<Scalars['Float']>;
  width?: Maybe<Scalars['Float']>;
};

export type ItemStockReceptionDto = {
  barCodes: Array<Scalars['String']>;
  id: Scalars['ID'];
  stockId: Scalars['ID'];
};

export type Items = {
  __typename?: 'Items';
  barcodeMandatory: Scalars['Boolean'];
  batchId?: Maybe<Scalars['ID']>;
  height?: Maybe<Scalars['Float']>;
  id: Scalars['ID'];
  isReadyToDiscountProcess: Scalars['Boolean'];
  length?: Maybe<Scalars['Float']>;
  movementType: OutInvoiceMovementTypeEnum;
  productType: ProductTypeEnum;
  sku: Scalars['String'];
  stockBarcodes: Array<Scalars['String']>;
  stockId: Scalars['ID'];
  stockQty: Scalars['Float'];
  weight?: Maybe<Scalars['Float']>;
  width?: Maybe<Scalars['Float']>;
};

/** Kame Purchase */
export type KamePurchaseEntity = {
  __typename?: 'KamePurchaseEntity';
  Afecto?: Maybe<Scalars['Float']>;
  Bodega?: Maybe<Scalars['String']>;
  Ciudad?: Maybe<Scalars['String']>;
  Comentario?: Maybe<Scalars['String']>;
  Comuna?: Maybe<Scalars['String']>;
  Contacto?: Maybe<Scalars['String']>;
  CuentaEmpresaCliente?: Maybe<Scalars['String']>;
  Descuento?: Maybe<Scalars['Float']>;
  Direccion?: Maybe<Scalars['String']>;
  Documento?: Maybe<Scalars['String']>;
  DocumentoTipoCompra?: Maybe<Scalars['String']>;
  Email?: Maybe<Scalars['String']>;
  EsInventariable?: Maybe<Scalars['String']>;
  Exento?: Maybe<Scalars['Float']>;
  Fecha?: Maybe<Scalars['String']>;
  FechaRecepcion?: Maybe<Scalars['String']>;
  FichaDireccion?: Maybe<Scalars['String']>;
  Folio?: Maybe<Scalars['Int']>;
  FormaCredito?: Maybe<Scalars['String']>;
  FormaPago?: Maybe<Scalars['String']>;
  Giro?: Maybe<Scalars['String']>;
  IdOrdenCompra?: Maybe<Scalars['Int']>;
  IvanoRecuperable?: Maybe<Scalars['String']>;
  ListaPrecio?: Maybe<Scalars['String']>;
  OtraMoneda?: Maybe<Scalars['String']>;
  PorcDescuento?: Maybe<Scalars['Float']>;
  PorcRecargo?: Maybe<Scalars['Float']>;
  Recargo?: Maybe<Scalars['Float']>;
  Rut?: Maybe<Scalars['String']>;
  RznSocial?: Maybe<Scalars['String']>;
  Sucursal?: Maybe<Scalars['String']>;
  Telefono?: Maybe<Scalars['String']>;
  TipoDocumento?: Maybe<Scalars['String']>;
  TipoImpto1?: Maybe<Scalars['String']>;
  Total?: Maybe<Scalars['Float']>;
  UsaFormatoAgenteAduana?: Maybe<Scalars['String']>;
  Usuario?: Maybe<Scalars['String']>;
  ValorImpto1?: Maybe<Scalars['Float']>;
  Vendedor?: Maybe<Scalars['String']>;
};

/** Kame Sale */
export type KameSaleEntity = {
  __typename?: 'KameSaleEntity';
  Bodega?: Maybe<Scalars['String']>;
  Ciudad?: Maybe<Scalars['String']>;
  Comuna?: Maybe<Scalars['String']>;
  Contacto?: Maybe<Scalars['String']>;
  Descuento?: Maybe<Scalars['Float']>;
  Direccion?: Maybe<Scalars['String']>;
  Documento?: Maybe<Scalars['String']>;
  Email?: Maybe<Scalars['String']>;
  Fecha?: Maybe<Scalars['String']>;
  Folio?: Maybe<Scalars['Int']>;
  FormaPago?: Maybe<Scalars['String']>;
  Giro?: Maybe<Scalars['String']>;
  IdVenta?: Maybe<Scalars['Int']>;
  ListaPrecio?: Maybe<Scalars['String']>;
  Rut?: Maybe<Scalars['String']>;
  RznSocial?: Maybe<Scalars['String']>;
  Sucursal?: Maybe<Scalars['String']>;
  Telefono?: Maybe<Scalars['String']>;
  TipoDocumento?: Maybe<Scalars['String']>;
  Total?: Maybe<Scalars['Float']>;
  Vendedor?: Maybe<Scalars['String']>;
};

/** Login Response */
export type LoginResponse = {
  __typename?: 'LoginResponse';
  data?: Maybe<Scalars['String']>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** ModuleEnum enum type */
export enum ModuleEnum {
  CONFIGURATION = 'CONFIGURATION',
  INVOICE = 'INVOICE',
  PRODUCT = 'PRODUCT',
  STOCK = 'STOCK',
  USER = 'USER'
}

export type Modules = {
  __typename?: 'Modules';
  module: ModuleEnum;
  permission: PermissionEnum;
};

export type ModulesInput = {
  module: ModuleEnum;
  permission: PermissionEnum;
};

/** Monthly Movement Statistics */
export type MonthlyMovementStats = {
  __typename?: 'MonthlyMovementStats';
  completed: Scalars['Int'];
  count: Scalars['Int'];
  month: Scalars['String'];
};

/** MovementOperationEnum enum type */
export enum MovementOperationEnum {
  MOVE_BATCH = 'MOVE_BATCH',
  MOVE_STOCKS = 'MOVE_STOCKS',
  MOVE_STOCKS_BATCH = 'MOVE_STOCKS_BATCH'
}

export type Mutation = {
  __typename?: 'Mutation';
  addBatchBarcodeOfStockReception: StockReceptionResponse;
  /** Add batch origin to out invoice */
  addBatchOriginToOutInvoice: OutInvoiceResponse;
  /** Add batch origin to stock movement */
  addBatchOriginToStockMovement: StockMovementResponse;
  /** Add barcodes to stock movement */
  addCodebarStockMovement: StockMovementResponse;
  addItemsBarcodeOfOutInvoice: OutInvoiceResponse;
  addItemsBarcodeOfStockReception: StockReceptionResponse;
  /** add stock from stock movement */
  addStockFromStockMovement: StockResponse;
  /** add stock from stock reception */
  addStockFromStockReception: StockResponse;
  /** Asignar una factura de salida a un ERP Out Order */
  assignOutInvoiceToErpOutOrder: ErpOutOrdersResponse;
  /** Asignar una recepción de stock a un ERP In Purchase */
  assignStockReceptionToErpInPurchase: ErpInPurchasesResponse;
  /** Create category */
  createCategory: CategoryResponse;
  /** Create ERP In Purchase */
  createErpInPurchase: ErpInPurchasesResponse;
  /** Create ERP Out Order */
  createErpOutOrder: ErpOutOrdersResponse;
  createOutInvoice: OutInvoiceResponse;
  /** create product */
  createProduct: ProductResponse;
  /** create product batch */
  createProductsBatch: ProductsBatchResponse;
  createRole: RoleResponse;
  createStockMovement: StockMovementResponse;
  createStockReception: StockReceptionResponse;
  createUser: UserResponse;
  /** Create a new warehouse and initialize stocks for all existing products */
  createWarehouse: WarehouseSingleResponse;
  /** Delete category */
  deleteCategory: CategoryResponse;
  /** Soft delete user by setting status to false */
  deleteUser: UserResponse;
  /** Discount stock from out invoice */
  discountStockFromOutInvoice: StockResponse;
  removeBatchBarcodeOfStockReception: StockReceptionResponse;
  /** Remove batch origin from out invoice */
  removeBatchOriginFromOutInvoice: OutInvoiceResponse;
  /** Remove batch origin from stock movement */
  removeBatchOriginFromStockMovement: StockMovementResponse;
  /** Remove barcodes from stock movement */
  removeCodebarFromStockMovement: StockMovementResponse;
  removeItemBarcodesOfOutInvoice: OutInvoiceResponse;
  removeItemBarcodesOfStockReception: StockReceptionResponse;
  /** sync stock from out invoice */
  syncStockBsale: StockResponse;
  /** Update category */
  updateCategory: CategoryResponse;
  /** Update product (only externalVariantId, dimensions, description and title) */
  updateProduct: ProductResponse;
  updateRole: RoleResponse;
  updateUser: UserResponse;
  /** Update an existing warehouse */
  updateWarehouse: WarehouseSingleResponse;
};


export type MutationAddBatchBarcodeOfStockReceptionArgs = {
  stockReceptionInput: AddBatchBarcodeDto;
};


export type MutationAddBatchOriginToOutInvoiceArgs = {
  addBatchOriginInput: AddBatchOriginToOutInvoiceInput;
};


export type MutationAddBatchOriginToStockMovementArgs = {
  addBatchOriginInput: AddBatchOriginToStockMovementDto;
};


export type MutationAddCodebarStockMovementArgs = {
  addBarcodesInput: AddBarcodesStockMovementDto;
};


export type MutationAddItemsBarcodeOfOutInvoiceArgs = {
  outInvoiceInput: AddBarcodesOutInvoiceDto;
};


export type MutationAddItemsBarcodeOfStockReceptionArgs = {
  stockReceptionInput: AddBarcodeStockReceptionDto;
};


export type MutationAddStockFromStockMovementArgs = {
  stockMovementId: Scalars['ID'];
};


export type MutationAddStockFromStockReceptionArgs = {
  stockReceptionId: Scalars['ID'];
};


export type MutationAssignOutInvoiceToErpOutOrderArgs = {
  input: AssignOutInvoiceInput;
};


export type MutationAssignStockReceptionToErpInPurchaseArgs = {
  input: AssignStockReceptionInput;
};


export type MutationCreateCategoryArgs = {
  createCategoryInput: CreateCategoryInput;
};


export type MutationCreateErpInPurchaseArgs = {
  input: GetKamePurchaseInput;
};


export type MutationCreateErpOutOrderArgs = {
  input: GetKameSaleInput;
};


export type MutationCreateOutInvoiceArgs = {
  createOutInvoiceInput: CreateOutInvoiceInput;
};


export type MutationCreateProductArgs = {
  createProductInput: CreateProductInput;
};


export type MutationCreateProductsBatchArgs = {
  createProductsBatchInput: CreateProductsBatchInput;
};


export type MutationCreateRoleArgs = {
  createRoleInput: CreateRoleInput;
};


export type MutationCreateStockMovementArgs = {
  createStockMovementInput: CreateStockMovementInput;
};


export type MutationCreateStockReceptionArgs = {
  createStockReceptionInput: CreateStockReceptionInput;
};


export type MutationCreateUserArgs = {
  createUserInput: CreateUserInput;
};


export type MutationCreateWarehouseArgs = {
  createWarehouseInput: CreateWarehouseInput;
};


export type MutationDeleteCategoryArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteUserArgs = {
  id: Scalars['ID'];
};


export type MutationDiscountStockFromOutInvoiceArgs = {
  outInvoiceId: Scalars['ID'];
};


export type MutationRemoveBatchBarcodeOfStockReceptionArgs = {
  stockReceptionInput: RemoveBatchBarcodeDto;
};


export type MutationRemoveBatchOriginFromOutInvoiceArgs = {
  removeBatchOriginInput: RemoveBatchOriginFromOutInvoiceInput;
};


export type MutationRemoveBatchOriginFromStockMovementArgs = {
  removeBatchOriginInput: RemoveBatchOriginFromStockMovementDto;
};


export type MutationRemoveCodebarFromStockMovementArgs = {
  removeBarcodesInput: RemoveBarcodesStockMovementDto;
};


export type MutationRemoveItemBarcodesOfOutInvoiceArgs = {
  outInvoiceInput: RemoveBarcodesOutInvoiceDto;
};


export type MutationRemoveItemBarcodesOfStockReceptionArgs = {
  stockReceptionInput: RemoveBarcodeStockReceptionDto;
};


export type MutationSyncStockBsaleArgs = {
  stockId: Scalars['ID'];
};


export type MutationUpdateCategoryArgs = {
  id: Scalars['ID'];
  updateCategoryInput: UpdateCategoryInput;
};


export type MutationUpdateProductArgs = {
  id: Scalars['ID'];
  updateProductInput: UpdateProductInput;
};


export type MutationUpdateRoleArgs = {
  updateRoleInput: UpdateRoleInput;
};


export type MutationUpdateUserArgs = {
  updateUserInput: UpdateUserInput;
};


export type MutationUpdateWarehouseArgs = {
  id: Scalars['ID'];
  updateWarehouseInput: UpdateWarehouseInput;
};

export type OutInvoice = {
  __typename?: 'OutInvoice';
  createdAt?: Maybe<Scalars['DateTime']>;
  externalId?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  isProcessStarted: Scalars['Boolean'];
  isReadyToDiscountProcess: Scalars['Boolean'];
  isStockDiscounted: Scalars['Boolean'];
  items: Array<Items>;
  note?: Maybe<Scalars['String']>;
  status: Scalars['Boolean'];
  stockDiscountedDate?: Maybe<Scalars['DateTime']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
  warehouse?: Maybe<Warehouse>;
  warehouseId: Scalars['ID'];
};

export type OutInvoiceBatchOriginItemInput = {
  batchIdOrigin: Scalars['ID'];
  height: Scalars['Float'];
  itemId: Scalars['ID'];
  length: Scalars['Float'];
  stockId: Scalars['ID'];
  stockQty: Scalars['Int'];
  weight: Scalars['Float'];
  width: Scalars['Float'];
};

/** OutInvoiceMovementTypeEnum enum type */
export enum OutInvoiceMovementTypeEnum {
  OUT_BATCH = 'OUT_BATCH',
  OUT_STOCK = 'OUT_STOCK',
  OUT_STOCK_BATCH = 'OUT_STOCK_BATCH'
}

export type OutInvoiceRemoveBatchOriginItemInput = {
  itemId: Scalars['ID'];
  stockId: Scalars['ID'];
};

/** OutInvoice Response */
export type OutInvoiceResponse = {
  __typename?: 'OutInvoiceResponse';
  data?: Maybe<OutInvoice>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** OutInvoice Response paginated */
export type OutInvoicesResponse = {
  __typename?: 'OutInvoicesResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<OutInvoice>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

export type Pages = {
  __typename?: 'Pages';
  page: PagesEnum;
  url: Scalars['String'];
};

/** PagesEnum enum type */
export enum PagesEnum {
  CONFIGURATION = 'CONFIGURATION',
  GENERAL = 'GENERAL',
  PRODUCT = 'PRODUCT',
  STOCK = 'STOCK',
  USER = 'USER'
}

export type PagesInput = {
  page: PagesEnum;
  url: Scalars['String'];
};

/** Get Pages */
export type PagesResponse = {
  __typename?: 'PagesResponse';
  name: Scalars['String'];
  page: PagesEnum;
  url: Scalars['String'];
};

export type PaginationInput = {
  filter?: InputMaybe<Scalars['String']>;
  page?: InputMaybe<Scalars['Float']>;
  rows?: InputMaybe<Scalars['Float']>;
  sortBy?: InputMaybe<Scalars['String']>;
  sortOrder?: InputMaybe<SortOrderEnum>;
};

/** PermissionEnum enum type */
export enum PermissionEnum {
  R = 'R',
  RW = 'RW'
}

/** Product */
export type Product = {
  __typename?: 'Product';
  barcodeMandatory: Scalars['Boolean'];
  category?: Maybe<Scalars['String']>;
  code: Scalars['String'];
  createdAt?: Maybe<Scalars['DateTime']>;
  defaultBatchHeight?: Maybe<Scalars['Float']>;
  defaultBatchLength?: Maybe<Scalars['Float']>;
  defaultBatchWeight?: Maybe<Scalars['Float']>;
  defaultBatchWidth?: Maybe<Scalars['Float']>;
  description?: Maybe<Scalars['String']>;
  externalProductId: Scalars['String'];
  externalVariantId: Scalars['String'];
  height?: Maybe<Scalars['Float']>;
  id: Scalars['ID'];
  length?: Maybe<Scalars['Float']>;
  productTitle?: Maybe<Scalars['String']>;
  productType: ProductTypeEnum;
  status: Scalars['Boolean'];
  updatedAt?: Maybe<Scalars['DateTime']>;
  weight?: Maybe<Scalars['Float']>;
  width?: Maybe<Scalars['Float']>;
};

/** Product Response */
export type ProductResponse = {
  __typename?: 'ProductResponse';
  data?: Maybe<Product>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** ProductTypeEnum enum type */
export enum ProductTypeEnum {
  BATCH = 'BATCH',
  UNIT = 'UNIT'
}

/** Product Response batch */
export type ProductsBatchResponse = {
  __typename?: 'ProductsBatchResponse';
  data?: Maybe<Array<Scalars['String']>>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** Products Response paginated */
export type ProductsResponse = {
  __typename?: 'ProductsResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<Product>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

export type Query = {
  __typename?: 'Query';
  currentUser: UserResponse;
  /** Get all categories */
  getAllCategories: CategoriesResponse;
  /** Get categories paginated */
  getCategories: CategoriesResponse;
  /** Get category by id */
  getCategoryById: CategoryResponse;
  /** Get ERP In Purchase by id */
  getErpInPurchaseById: ErpInPurchasesResponse;
  /** Get ERP In Purchase Orders paginated */
  getErpInPurchaseOrders: ErpInPurchaseResponse;
  /** Get ERP Out Order by id */
  getErpOutOrderById: ErpOutOrdersResponse;
  /** Get ERP Out Orders paginated */
  getErpOutOrders: ErpOutOrderResponse;
  /** Get In Invoice by id */
  getInInvoiceById: InInvoiceResponse;
  /** Get In invoices */
  getInInvoicess: InInvoicesResponse;
  /** Get Kame Purchase */
  getKamePurchase: GetKamePurchaseResponse;
  /** Get Kame Sale */
  getKameSale: GetKameSaleResponse;
  /** Get Product by id */
  getOutInvoiceById: OutInvoiceResponse;
  /** Get Out invoices */
  getOutInvoices: OutInvoicesResponse;
  /** Get pages */
  getPages: Array<PagesResponse>;
  /** Get Product by id */
  getProductById: ProductResponse;
  /** Get Products */
  getProducts: ProductsResponse;
  /** Get role by id endpoint */
  getRoleById: RoleResponse;
  /** Get roles paginated */
  getRoles: RolesResponse;
  /** Get Stock by id */
  getStockById: StockResponse;
  /** Get Stocks history by id */
  getStockHistoryById: StockHistoryResponse;
  /** Get Stock Movement by id */
  getStockMovementById: StockMovementResponse;
  /** Get Stock Movement statistics for dashboard */
  getStockMovementStatistics: StockMovementStatisticsResponse;
  /** Get In stock movements */
  getStockMovements: StockMovementsResponse;
  /** Get Stock Reception by id */
  getStockReceptionById: StockReceptionResponse;
  /** Get In stock receptions */
  getStockReceptions: StockReceptionsResponse;
  /** Get Stocks from a warehouse */
  getStocks: StocksResponse;
  /** Get Stocks by barcode */
  getStocksByBarcode: StocksMultipleResponse;
  /** Get Stocks History paginated */
  getStocksHistory: StocksHistoryResponse;
  /** Get user by id */
  getUserById: UserResponse;
  /** Get users paginated */
  getUsers: UsersResponse;
  /** Get warehouse by id */
  getWarehouseById: WarehouseSingleResponse;
  /** Get warehouses */
  getWarehouses: WarehouseResponse;
  login: LoginResponse;
};


export type QueryGetCategoriesArgs = {
  paginationInput: PaginationInput;
};


export type QueryGetCategoryByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetErpInPurchaseByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetErpInPurchaseOrdersArgs = {
  input: GetErpInPurchaseOrdersInput;
};


export type QueryGetErpOutOrderByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetErpOutOrdersArgs = {
  input: GetErpOutOrdersInput;
};


export type QueryGetInInvoiceByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetInInvoicessArgs = {
  getOutInvoicesInput: GetInInvoicesInput;
};


export type QueryGetKamePurchaseArgs = {
  input: GetKamePurchaseInput;
};


export type QueryGetKameSaleArgs = {
  input: GetKameSaleInput;
};


export type QueryGetOutInvoiceByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetOutInvoicesArgs = {
  getOutInvoicesInput: PaginationInput;
};


export type QueryGetProductByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetProductsArgs = {
  paginationInput: PaginationInput;
};


export type QueryGetRoleByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetRolesArgs = {
  paginationInput: PaginationInput;
};


export type QueryGetStockByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetStockHistoryByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetStockMovementByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetStockMovementsArgs = {
  getStockMovementsInput: PaginationInput;
};


export type QueryGetStockReceptionByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetStockReceptionsArgs = {
  getStockReceptionsInput: PaginationInput;
};


export type QueryGetStocksArgs = {
  getStockInput: GetStocksInput;
};


export type QueryGetStocksByBarcodeArgs = {
  barcode: Scalars['String'];
  warehouseId?: InputMaybe<Scalars['ID']>;
};


export type QueryGetStocksHistoryArgs = {
  getStocksHistoryInput: GetStocksHistoryInput;
};


export type QueryGetUserByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetUsersArgs = {
  paginationInput: PaginationInput;
};


export type QueryGetWarehouseByIdArgs = {
  id: Scalars['ID'];
};


export type QueryGetWarehousesArgs = {
  paginationInput: PaginationInput;
};


export type QueryLoginArgs = {
  email: Scalars['String'];
  password: Scalars['String'];
};

export type RemoveBarcodeItemStockMovementInput = {
  barCodes: Array<Scalars['String']>;
  id: Scalars['ID'];
  stockId: Scalars['ID'];
};

export type RemoveBarcodeStockReceptionDto = {
  id: Scalars['ID'];
  items: Array<ItemRemoveBarcodesDto>;
};

export type RemoveBarcodesOutInvoiceDto = {
  id: Scalars['ID'];
  items: Array<RemoveBarcodesOutInvoiceItemInput>;
};

export type RemoveBarcodesOutInvoiceItemInput = {
  barCodes: Array<Scalars['String']>;
  id: Scalars['ID'];
  stockId: Scalars['ID'];
};

export type RemoveBarcodesStockMovementDto = {
  id: Scalars['ID'];
  items: Array<RemoveBarcodeItemStockMovementInput>;
};

export type RemoveBatchBarcodeDto = {
  barcodes: Array<Scalars['String']>;
  id: Scalars['ID'];
};

export type RemoveBatchOriginFromOutInvoiceInput = {
  id: Scalars['ID'];
  items: Array<OutInvoiceRemoveBatchOriginItemInput>;
};

export type RemoveBatchOriginFromStockMovementDto = {
  id: Scalars['ID'];
  items: Array<RemoveBatchOriginItemInput>;
};

export type RemoveBatchOriginItemInput = {
  itemId: Scalars['ID'];
};

export type Role = {
  __typename?: 'Role';
  code: Scalars['String'];
  createdAt?: Maybe<Scalars['DateTime']>;
  description?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  modules: Array<Modules>;
  name: Scalars['String'];
  pages: Array<Pages>;
  status: Scalars['Boolean'];
  updatedAt?: Maybe<Scalars['DateTime']>;
  usersCount?: Maybe<Scalars['Float']>;
};

/** Role Response */
export type RoleResponse = {
  __typename?: 'RoleResponse';
  data?: Maybe<Role>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** Roles Response paginated */
export type RolesResponse = {
  __typename?: 'RolesResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<Role>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

/** SortOrderEnum enum type */
export enum SortOrderEnum {
  ASC = 'ASC',
  DESC = 'DESC'
}

/** StatusEnum enum type */
export enum StatusEnum {
  ERROR = 'ERROR',
  OK = 'OK'
}

/** Stock from a warehouse */
export type Stock = {
  __typename?: 'Stock';
  alertStock: Scalars['Float'];
  barcodeMandatory: Scalars['Boolean'];
  batches: Array<Batch>;
  code: Scalars['String'];
  createdAt?: Maybe<Scalars['DateTime']>;
  externalQuantityAvailable: Scalars['Float'];
  externalQuantityLastUpdated: Scalars['Float'];
  externalQuantityReserved: Scalars['Float'];
  id: Scalars['ID'];
  productInfo?: Maybe<Product>;
  productType: ProductTypeEnum;
  qty: Scalars['Float'];
  sku: Scalars['String'];
  status: Scalars['Boolean'];
  stockBarCodes: Array<Scalars['String']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
  variantId: Scalars['ID'];
  warehouseId: Scalars['ID'];
};

/** StockActionEnum enum type */
export enum StockActionEnum {
  IN = 'IN',
  OUT = 'OUT'
}

export type StockHistory = {
  __typename?: 'StockHistory';
  action: StockActionEnum;
  barCodes: Array<Scalars['String']>;
  barCodesAfter: Array<Scalars['String']>;
  barCodesBefore: Array<Scalars['String']>;
  batchsAfter: Array<Scalars['String']>;
  batchsBefore: Array<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  id: Scalars['ID'];
  invoiceId?: Maybe<Scalars['ID']>;
  productType: ProductTypeEnum;
  qtyAfter: Scalars['Float'];
  qtyBefore: Scalars['Float'];
  qtyMovment: Scalars['Float'];
  status: Scalars['Boolean'];
  updatedAt?: Maybe<Scalars['DateTime']>;
  warehouseDestinationId?: Maybe<Scalars['ID']>;
  warehouseOriginId?: Maybe<Scalars['ID']>;
};

/** Stock history Response */
export type StockHistoryResponse = {
  __typename?: 'StockHistoryResponse';
  data?: Maybe<StockHistory>;
  message: Scalars['String'];
  status: StatusEnum;
};

export type StockMovement = {
  __typename?: 'StockMovement';
  createdAt?: Maybe<Scalars['DateTime']>;
  id: Scalars['ID'];
  invoiceNumber?: Maybe<Scalars['String']>;
  isProcessStarted: Scalars['Boolean'];
  isReadyToMoveStockProcess: Scalars['Boolean'];
  isStockMoved: Scalars['Boolean'];
  items: Array<ItemStockMovement>;
  note?: Maybe<Scalars['String']>;
  status: Scalars['Boolean'];
  stockMovementDate?: Maybe<Scalars['DateTime']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
  warehouseDestination?: Maybe<Warehouse>;
  warehouseDestinationId: Scalars['ID'];
  warehouseOrigin?: Maybe<Warehouse>;
  warehouseOriginId: Scalars['ID'];
};

/** Stock Movement Response Single Response */
export type StockMovementResponse = {
  __typename?: 'StockMovementResponse';
  data?: Maybe<StockMovement>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** Stock Movement Statistics */
export type StockMovementStatistics = {
  __typename?: 'StockMovementStatistics';
  averageItemsPerMovement: Scalars['Float'];
  completedMovements: Scalars['Int'];
  inProgressMovements: Scalars['Int'];
  movementsByMonth: Array<MonthlyMovementStats>;
  movementsByWarehouse: Array<WarehouseMovementStats>;
  pendingMovements: Scalars['Int'];
  totalItemsMoved: Scalars['Int'];
  totalMovements: Scalars['Int'];
};

/** Stock Movement Statistics Response */
export type StockMovementStatisticsResponse = {
  __typename?: 'StockMovementStatisticsResponse';
  data?: Maybe<StockMovementStatistics>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** Stock Movement Response paginated */
export type StockMovementsResponse = {
  __typename?: 'StockMovementsResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<StockMovement>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

export type StockReception = {
  __typename?: 'StockReception';
  createdAt?: Maybe<Scalars['DateTime']>;
  externalId?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  invoiceNumber?: Maybe<Scalars['String']>;
  isProcessStarted: Scalars['Boolean'];
  isReadyToAddToStockProcess: Scalars['Boolean'];
  isStockAdded: Scalars['Boolean'];
  items: Array<ItemStockReception>;
  note?: Maybe<Scalars['String']>;
  status: Scalars['Boolean'];
  stockAddedDate?: Maybe<Scalars['DateTime']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
  warehouse?: Maybe<Warehouse>;
  warehouseId: Scalars['ID'];
};

/** Stock Reception Response Single Response */
export type StockReceptionResponse = {
  __typename?: 'StockReceptionResponse';
  data?: Maybe<StockReception>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** Stock Reception Response paginated */
export type StockReceptionsResponse = {
  __typename?: 'StockReceptionsResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<StockReception>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

/** Stock Response */
export type StockResponse = {
  __typename?: 'StockResponse';
  data?: Maybe<Stock>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** Stocks history Response paginated */
export type StocksHistoryResponse = {
  __typename?: 'StocksHistoryResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<StockHistory>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

/** Stocks Response no pagianted */
export type StocksMultipleResponse = {
  __typename?: 'StocksMultipleResponse';
  data?: Maybe<Array<Stock>>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** Stocks Response paginated */
export type StocksResponse = {
  __typename?: 'StocksResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<Stock>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

export type UpdateCategoryInput = {
  name: Scalars['String'];
};

export type UpdateProductInput = {
  category?: InputMaybe<Scalars['String']>;
  defaultBatchHeight?: InputMaybe<Scalars['Float']>;
  defaultBatchLength?: InputMaybe<Scalars['Float']>;
  defaultBatchWeight?: InputMaybe<Scalars['Float']>;
  defaultBatchWidth?: InputMaybe<Scalars['Float']>;
  description?: InputMaybe<Scalars['String']>;
  externalVariantId?: InputMaybe<Scalars['String']>;
  height?: InputMaybe<Scalars['Float']>;
  length?: InputMaybe<Scalars['Float']>;
  productTitle?: InputMaybe<Scalars['String']>;
  status?: InputMaybe<Scalars['Boolean']>;
  weight?: InputMaybe<Scalars['Float']>;
  width?: InputMaybe<Scalars['Float']>;
};

export type UpdateRoleInput = {
  code?: InputMaybe<Scalars['String']>;
  description?: InputMaybe<Scalars['String']>;
  id: Scalars['ID'];
  modules?: InputMaybe<Array<ModulesInput>>;
  name?: InputMaybe<Scalars['String']>;
  pages?: InputMaybe<Array<PagesInput>>;
  status?: InputMaybe<Scalars['Boolean']>;
};

export type UpdateUserInput = {
  id: Scalars['ID'];
  isRoot?: InputMaybe<Scalars['Boolean']>;
  lastName?: InputMaybe<Scalars['String']>;
  name?: InputMaybe<Scalars['String']>;
  password?: InputMaybe<Scalars['String']>;
  phone?: InputMaybe<Scalars['String']>;
  roleId?: InputMaybe<Scalars['ID']>;
  status?: InputMaybe<Scalars['Boolean']>;
};

export type UpdateWarehouseInput = {
  code?: InputMaybe<Scalars['String']>;
  name?: InputMaybe<Scalars['String']>;
  officeId?: InputMaybe<Scalars['String']>;
  status?: InputMaybe<Scalars['Boolean']>;
  warehouseType?: InputMaybe<WarehouseTypeEnum>;
};

/** User Entity */
export type User = {
  __typename?: 'User';
  createdAt?: Maybe<Scalars['DateTime']>;
  email: Scalars['String'];
  id: Scalars['ID'];
  isRoot: Scalars['Boolean'];
  lastLogin?: Maybe<Scalars['DateTime']>;
  lastName: Scalars['String'];
  name: Scalars['String'];
  phone?: Maybe<Scalars['String']>;
  roleId: Scalars['ID'];
  roleInfo?: Maybe<Role>;
  status: Scalars['Boolean'];
  updatedAt?: Maybe<Scalars['DateTime']>;
};

/** User Response */
export type UserResponse = {
  __typename?: 'UserResponse';
  data?: Maybe<User>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** Users Response paginated */
export type UsersResponse = {
  __typename?: 'UsersResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<User>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

/** Warehouse */
export type Warehouse = {
  __typename?: 'Warehouse';
  code: Scalars['String'];
  createdAt?: Maybe<Scalars['DateTime']>;
  id: Scalars['ID'];
  name: Scalars['String'];
  officeId: Scalars['String'];
  productCount?: Maybe<Scalars['Int']>;
  status: Scalars['Boolean'];
  updatedAt?: Maybe<Scalars['DateTime']>;
  warehouseType?: Maybe<WarehouseTypeEnum>;
};

/** Warehouse Movement Statistics */
export type WarehouseMovementStats = {
  __typename?: 'WarehouseMovementStats';
  completed: Scalars['Int'];
  count: Scalars['Int'];
  pending: Scalars['Int'];
  warehouseName: Scalars['String'];
};

/** Warehouse Response paginated */
export type WarehouseResponse = {
  __typename?: 'WarehouseResponse';
  currentPage: Scalars['Int'];
  data?: Maybe<Array<Warehouse>>;
  message: Scalars['String'];
  rows: Scalars['Int'];
  status: StatusEnum;
  totalPages: Scalars['Int'];
  totalRecords: Scalars['Int'];
};

/** Warehouse Response */
export type WarehouseSingleResponse = {
  __typename?: 'WarehouseSingleResponse';
  data?: Maybe<Warehouse>;
  message: Scalars['String'];
  status: StatusEnum;
};

/** WarehouseTypeEnum enum type */
export enum WarehouseTypeEnum {
  MAINTENANCE = 'MAINTENANCE',
  RENT = 'RENT',
  SALES = 'SALES'
}

export type CreateUserMutationVariables = Exact<{
  createUserInput: CreateUserInput;
}>;


export type CreateUserMutation = { __typename?: 'Mutation', createUser: { __typename?: 'UserResponse', status: StatusEnum, message: string } };

export type UpdateUserMutationVariables = Exact<{
  updateUserInput: UpdateUserInput;
}>;


export type UpdateUserMutation = { __typename?: 'Mutation', updateUser: { __typename?: 'UserResponse', status: StatusEnum, message: string } };

export type DeleteUserMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type DeleteUserMutation = { __typename?: 'Mutation', deleteUser: { __typename?: 'UserResponse', status: StatusEnum, message: string, data?: { __typename?: 'User', id: string, name: string, lastName: string, email: string, status: boolean } | null } };

export type CreateRoleMutationVariables = Exact<{
  createRoleInput: CreateRoleInput;
}>;


export type CreateRoleMutation = { __typename?: 'Mutation', createRole: { __typename?: 'RoleResponse', status: StatusEnum, message: string } };

export type UpdateRoleMutationVariables = Exact<{
  updateRoleInput: UpdateRoleInput;
}>;


export type UpdateRoleMutation = { __typename?: 'Mutation', updateRole: { __typename?: 'RoleResponse', status: StatusEnum, message: string } };

export type AddItemsBarcodeOfOutInvoiceMutationVariables = Exact<{
  outInvoiceInput: AddBarcodesOutInvoiceDto;
}>;


export type AddItemsBarcodeOfOutInvoiceMutation = { __typename?: 'Mutation', addItemsBarcodeOfOutInvoice: { __typename?: 'OutInvoiceResponse', status: StatusEnum, message: string } };

export type RemoveItemBarcodesOfOutInvoiceMutationVariables = Exact<{
  outInvoiceInput: RemoveBarcodesOutInvoiceDto;
}>;


export type RemoveItemBarcodesOfOutInvoiceMutation = { __typename?: 'Mutation', removeItemBarcodesOfOutInvoice: { __typename?: 'OutInvoiceResponse', message: string, status: StatusEnum } };

export type AddBatchOriginToOutInvoiceMutationVariables = Exact<{
  addBatchOriginInput: AddBatchOriginToOutInvoiceInput;
}>;


export type AddBatchOriginToOutInvoiceMutation = { __typename?: 'Mutation', addBatchOriginToOutInvoice: { __typename?: 'OutInvoiceResponse', status: StatusEnum, message: string } };

export type RemoveBatchOriginFromOutInvoiceMutationVariables = Exact<{
  removeBatchOriginInput: RemoveBatchOriginFromOutInvoiceInput;
}>;


export type RemoveBatchOriginFromOutInvoiceMutation = { __typename?: 'Mutation', removeBatchOriginFromOutInvoice: { __typename?: 'OutInvoiceResponse', status: StatusEnum, message: string } };

export type DiscountStockFromOutInvoiceMutationVariables = Exact<{
  outInvoiceId: Scalars['ID'];
}>;


export type DiscountStockFromOutInvoiceMutation = { __typename?: 'Mutation', discountStockFromOutInvoice: { __typename?: 'StockResponse', status: StatusEnum, message: string } };

export type AddItemsBarcodeOfStockReceptionMutationVariables = Exact<{
  stockReceptionInput: AddBarcodeStockReceptionDto;
}>;


export type AddItemsBarcodeOfStockReceptionMutation = { __typename?: 'Mutation', addItemsBarcodeOfStockReception: { __typename?: 'StockReceptionResponse', message: string, status: StatusEnum } };

export type RemoveItemBarcodesOfStockReceptionMutationVariables = Exact<{
  stockReceptionInput: RemoveBarcodeStockReceptionDto;
}>;


export type RemoveItemBarcodesOfStockReceptionMutation = { __typename?: 'Mutation', removeItemBarcodesOfStockReception: { __typename?: 'StockReceptionResponse', message: string, status: StatusEnum } };

export type AddStockFromStockReceptionMutationVariables = Exact<{
  stockReceptionId: Scalars['ID'];
}>;


export type AddStockFromStockReceptionMutation = { __typename?: 'Mutation', addStockFromStockReception: { __typename?: 'StockResponse', message: string, status: StatusEnum } };

export type SyncStockBsaleMutationVariables = Exact<{
  stockId: Scalars['ID'];
}>;


export type SyncStockBsaleMutation = { __typename?: 'Mutation', syncStockBsale: { __typename?: 'StockResponse', status: StatusEnum, message: string, data?: { __typename?: 'Stock', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, alertStock: number, code: string, qty: number, warehouseId: string, variantId: string, sku: string, externalQuantityReserved: number, externalQuantityAvailable: number, externalQuantityLastUpdated: number, stockBarCodes: Array<string> } | null } };

export type CreateOutInvoiceMutationVariables = Exact<{
  createOutInvoiceInput: CreateOutInvoiceInput;
}>;


export type CreateOutInvoiceMutation = { __typename?: 'Mutation', createOutInvoice: { __typename?: 'OutInvoiceResponse', status: StatusEnum, message: string, data?: { __typename?: 'OutInvoice', id: string } | null } };

export type CreateStockReceptionMutationVariables = Exact<{
  createStockReceptionInput: CreateStockReceptionInput;
}>;


export type CreateStockReceptionMutation = { __typename?: 'Mutation', createStockReception: { __typename?: 'StockReceptionResponse', status: StatusEnum, message: string, data?: { __typename?: 'StockReception', id: string } | null } };

export type CreateProductMutationVariables = Exact<{
  createProductInput: CreateProductInput;
}>;


export type CreateProductMutation = { __typename?: 'Mutation', createProduct: { __typename?: 'ProductResponse', status: StatusEnum, message: string, data?: { __typename?: 'Product', id: string, code: string, description?: string | null, status: boolean, createdAt?: any | null, updatedAt?: any | null } | null } };

export type CreateProductsBatchMutationVariables = Exact<{
  createProductsBatchInput: CreateProductsBatchInput;
}>;


export type CreateProductsBatchMutation = { __typename?: 'Mutation', createProductsBatch: { __typename?: 'ProductsBatchResponse', status: StatusEnum, message: string, data?: Array<string> | null } };

export type UpdateProductMutationVariables = Exact<{
  id: Scalars['ID'];
  updateProductInput: UpdateProductInput;
}>;


export type UpdateProductMutation = { __typename?: 'Mutation', updateProduct: { __typename?: 'ProductResponse', status: StatusEnum, message: string, data?: { __typename?: 'Product', id: string, externalVariantId: string, productTitle?: string | null, description?: string | null, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, defaultBatchHeight?: number | null, defaultBatchLength?: number | null, defaultBatchWidth?: number | null, defaultBatchWeight?: number | null, code: string, status: boolean, createdAt?: any | null, updatedAt?: any | null } | null } };

export type AddBatchBarcodeOfStockReceptionMutationVariables = Exact<{
  stockReceptionInput: AddBatchBarcodeDto;
}>;


export type AddBatchBarcodeOfStockReceptionMutation = { __typename?: 'Mutation', addBatchBarcodeOfStockReception: { __typename?: 'StockReceptionResponse', message: string, status: StatusEnum } };

export type RemoveBatchBarcodeOfStockReceptionMutationVariables = Exact<{
  stockReceptionInput: RemoveBatchBarcodeDto;
}>;


export type RemoveBatchBarcodeOfStockReceptionMutation = { __typename?: 'Mutation', removeBatchBarcodeOfStockReception: { __typename?: 'StockReceptionResponse', message: string, status: StatusEnum } };

export type CreateStockMovementMutationVariables = Exact<{
  createStockMovementInput: CreateStockMovementInput;
}>;


export type CreateStockMovementMutation = { __typename?: 'Mutation', createStockMovement: { __typename?: 'StockMovementResponse', status: StatusEnum, message: string, data?: { __typename?: 'StockMovement', id: string } | null } };

export type AddCodebarStockMovementMutationVariables = Exact<{
  addBarcodesInput: AddBarcodesStockMovementDto;
}>;


export type AddCodebarStockMovementMutation = { __typename?: 'Mutation', addCodebarStockMovement: { __typename?: 'StockMovementResponse', status: StatusEnum, message: string, data?: { __typename?: 'StockMovement', id: string, isReadyToMoveStockProcess: boolean, isProcessStarted: boolean, isStockMoved: boolean, stockMovementDate?: any | null, note?: string | null, warehouseOriginId: string, warehouseDestinationId: string, items: Array<{ __typename?: 'ItemStockMovement', id: string, stockId: string, sku: string, stockQty: number, isReadyToMoveStockProcess: boolean, stockBarcodes: Array<string>, batchIdOrigin?: string | null, batchIdDestination?: string | null, movementOperation: MovementOperationEnum, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, productType: ProductTypeEnum, barcodeMandatory: boolean }>, warehouseOrigin?: { __typename?: 'Warehouse', name: string } | null, warehouseDestination?: { __typename?: 'Warehouse', name: string } | null } | null } };

export type RemoveCodebarFromStockMovementMutationVariables = Exact<{
  removeBarcodesInput: RemoveBarcodesStockMovementDto;
}>;


export type RemoveCodebarFromStockMovementMutation = { __typename?: 'Mutation', removeCodebarFromStockMovement: { __typename?: 'StockMovementResponse', status: StatusEnum, message: string, data?: { __typename?: 'StockMovement', id: string, isReadyToMoveStockProcess: boolean, isProcessStarted: boolean, isStockMoved: boolean, stockMovementDate?: any | null, note?: string | null, warehouseOriginId: string, warehouseDestinationId: string, items: Array<{ __typename?: 'ItemStockMovement', id: string, stockId: string, sku: string, stockQty: number, isReadyToMoveStockProcess: boolean, stockBarcodes: Array<string>, batchIdOrigin?: string | null, batchIdDestination?: string | null, movementOperation: MovementOperationEnum, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, productType: ProductTypeEnum, barcodeMandatory: boolean }>, warehouseOrigin?: { __typename?: 'Warehouse', name: string } | null, warehouseDestination?: { __typename?: 'Warehouse', name: string } | null } | null } };

export type AddBatchOriginToStockMovementMutationVariables = Exact<{
  addBatchOriginInput: AddBatchOriginToStockMovementDto;
}>;


export type AddBatchOriginToStockMovementMutation = { __typename?: 'Mutation', addBatchOriginToStockMovement: { __typename?: 'StockMovementResponse', status: StatusEnum, message: string, data?: { __typename?: 'StockMovement', id: string, isReadyToMoveStockProcess: boolean, isProcessStarted: boolean, isStockMoved: boolean, stockMovementDate?: any | null, note?: string | null, warehouseOriginId: string, warehouseDestinationId: string, items: Array<{ __typename?: 'ItemStockMovement', id: string, stockId: string, sku: string, stockQty: number, isReadyToMoveStockProcess: boolean, stockBarcodes: Array<string>, batchIdOrigin?: string | null, batchIdDestination?: string | null, movementOperation: MovementOperationEnum, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, productType: ProductTypeEnum, barcodeMandatory: boolean }>, warehouseOrigin?: { __typename?: 'Warehouse', name: string } | null, warehouseDestination?: { __typename?: 'Warehouse', name: string } | null } | null } };

export type RemoveBatchOriginFromStockMovementMutationVariables = Exact<{
  removeBatchOriginInput: RemoveBatchOriginFromStockMovementDto;
}>;


export type RemoveBatchOriginFromStockMovementMutation = { __typename?: 'Mutation', removeBatchOriginFromStockMovement: { __typename?: 'StockMovementResponse', status: StatusEnum, message: string, data?: { __typename?: 'StockMovement', id: string, isReadyToMoveStockProcess: boolean, isProcessStarted: boolean, isStockMoved: boolean, stockMovementDate?: any | null, note?: string | null, warehouseOriginId: string, warehouseDestinationId: string, items: Array<{ __typename?: 'ItemStockMovement', id: string, stockId: string, sku: string, stockQty: number, isReadyToMoveStockProcess: boolean, stockBarcodes: Array<string>, batchIdOrigin?: string | null, batchIdDestination?: string | null, movementOperation: MovementOperationEnum, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, productType: ProductTypeEnum, barcodeMandatory: boolean }>, warehouseOrigin?: { __typename?: 'Warehouse', name: string } | null, warehouseDestination?: { __typename?: 'Warehouse', name: string } | null } | null } };

export type AddStockFromStockMovementMutationVariables = Exact<{
  stockMovementId: Scalars['ID'];
}>;


export type AddStockFromStockMovementMutation = { __typename?: 'Mutation', addStockFromStockMovement: { __typename?: 'StockResponse', message: string, status: StatusEnum, data?: { __typename?: 'Stock', id: string } | null } };

export type CreateWarehouseMutationVariables = Exact<{
  createWarehouseInput: CreateWarehouseInput;
}>;


export type CreateWarehouseMutation = { __typename?: 'Mutation', createWarehouse: { __typename?: 'WarehouseSingleResponse', status: StatusEnum, message: string, data?: { __typename?: 'Warehouse', id: string, name: string, code: string, officeId: string, warehouseType?: WarehouseTypeEnum | null, status: boolean, createdAt?: any | null, updatedAt?: any | null } | null } };

export type UpdateWarehouseMutationVariables = Exact<{
  id: Scalars['ID'];
  updateWarehouseInput: UpdateWarehouseInput;
}>;


export type UpdateWarehouseMutation = { __typename?: 'Mutation', updateWarehouse: { __typename?: 'WarehouseSingleResponse', status: StatusEnum, message: string, data?: { __typename?: 'Warehouse', id: string, name: string, code: string, officeId: string, warehouseType?: WarehouseTypeEnum | null, status: boolean, createdAt?: any | null, updatedAt?: any | null } | null } };

export type AssignOutInvoiceToErpOutOrderMutationVariables = Exact<{
  input: AssignOutInvoiceInput;
}>;


export type AssignOutInvoiceToErpOutOrderMutation = { __typename?: 'Mutation', assignOutInvoiceToErpOutOrder: { __typename?: 'ErpOutOrdersResponse', status: StatusEnum, message: string } };

export type CreateCategoryMutationVariables = Exact<{
  createCategoryInput: CreateCategoryInput;
}>;


export type CreateCategoryMutation = { __typename?: 'Mutation', createCategory: { __typename?: 'CategoryResponse', success: boolean, message: string, data?: { __typename?: 'CategoryEntity', id: string, name: string, status: boolean } | null } };

export type UpdateCategoryMutationVariables = Exact<{
  id: Scalars['ID'];
  updateCategoryInput: UpdateCategoryInput;
}>;


export type UpdateCategoryMutation = { __typename?: 'Mutation', updateCategory: { __typename?: 'CategoryResponse', success: boolean, message: string, data?: { __typename?: 'CategoryEntity', id: string, name: string, status: boolean } | null } };

export type DeleteCategoryMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type DeleteCategoryMutation = { __typename?: 'Mutation', deleteCategory: { __typename?: 'CategoryResponse', success: boolean, message: string } };

export type AssignStockReceptionToErpInPurchaseMutationVariables = Exact<{
  input: AssignStockReceptionInput;
}>;


export type AssignStockReceptionToErpInPurchaseMutation = { __typename?: 'Mutation', assignStockReceptionToErpInPurchase: { __typename?: 'ErpInPurchasesResponse', status: StatusEnum, message: string, data?: { __typename?: 'ErpInPurchase', id: string, externalId: string, documentType: string, rut?: string | null, idFolio: string, socialReason: string, date: any, stockReceptionId?: string | null, assignedAt?: any | null, createdAt?: any | null, updatedAt?: any | null } | null } };

export type CreateErpInPurchaseMutationVariables = Exact<{
  input: GetKamePurchaseInput;
}>;


export type CreateErpInPurchaseMutation = { __typename?: 'Mutation', createErpInPurchase: { __typename?: 'ErpInPurchasesResponse', status: StatusEnum, message: string, data?: { __typename?: 'ErpInPurchase', id: string, externalId: string, documentType: string, rut?: string | null, idFolio: string, socialReason: string, date: any, stockReceptionId?: string | null, assignedAt?: any | null, createdAt?: any | null, updatedAt?: any | null, items: Array<{ __typename?: 'ErpInPurchaseItem', sku: string, description: string, qty: number, priceUnit?: number | null, discount?: number | null, total?: number | null, unitMeasure?: string | null, unitBusiness?: string | null, discountPercentage?: number | null }> } | null } };

export type LoginQueryVariables = Exact<{
  email: Scalars['String'];
  password: Scalars['String'];
}>;


export type LoginQuery = { __typename?: 'Query', login: { __typename?: 'LoginResponse', status: StatusEnum, message: string, data?: string | null } };

export type GetCurrentUserQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCurrentUserQuery = { __typename?: 'Query', currentUser: { __typename?: 'UserResponse', status: StatusEnum, message: string, data?: { __typename?: 'User', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, name: string, lastName: string, email: string, phone?: string | null, lastLogin?: any | null, isRoot: boolean, roleId: string, roleInfo?: { __typename?: 'Role', name: string, code: string, description?: string | null, pages: Array<{ __typename?: 'Pages', url: string, page: PagesEnum }>, modules: Array<{ __typename?: 'Modules', module: ModuleEnum, permission: PermissionEnum }> } | null } | null } };

export type GetUsersQueryVariables = Exact<{
  paginationInput: PaginationInput;
}>;


export type GetUsersQuery = { __typename?: 'Query', getUsers: { __typename?: 'UsersResponse', totalPages: number, totalRecords: number, currentPage: number, rows: number, status: StatusEnum, message: string, data?: Array<{ __typename?: 'User', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, name: string, lastName: string, email: string, phone?: string | null, lastLogin?: any | null, isRoot: boolean, roleId: string, roleInfo?: { __typename?: 'Role', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, name: string, code: string, description?: string | null, pages: Array<{ __typename?: 'Pages', url: string, page: PagesEnum }>, modules: Array<{ __typename?: 'Modules', module: ModuleEnum, permission: PermissionEnum }> } | null }> | null } };

export type GetRolesQueryVariables = Exact<{
  paginationInput: PaginationInput;
}>;


export type GetRolesQuery = { __typename?: 'Query', getRoles: { __typename?: 'RolesResponse', status: StatusEnum, message: string, totalPages: number, totalRecords: number, currentPage: number, rows: number, data?: Array<{ __typename?: 'Role', status: boolean, createdAt?: any | null, updatedAt?: any | null, name: string, id: string, code: string, usersCount?: number | null, description?: string | null, pages: Array<{ __typename?: 'Pages', url: string, page: PagesEnum }>, modules: Array<{ __typename?: 'Modules', module: ModuleEnum, permission: PermissionEnum }> }> | null } };

export type GetRoleByIdQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type GetRoleByIdQuery = { __typename?: 'Query', getRoleById: { __typename?: 'RoleResponse', status: StatusEnum, message: string, data?: { __typename?: 'Role', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, name: string, code: string, usersCount?: number | null, description?: string | null, pages: Array<{ __typename?: 'Pages', url: string, page: PagesEnum }>, modules: Array<{ __typename?: 'Modules', module: ModuleEnum, permission: PermissionEnum }> } | null } };

export type GetPagesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetPagesQuery = { __typename?: 'Query', getPages: Array<{ __typename?: 'PagesResponse', page: PagesEnum, url: string, name: string }> };

export type GetUserByIdQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type GetUserByIdQuery = { __typename?: 'Query', getUserById: { __typename?: 'UserResponse', status: StatusEnum, message: string, data?: { __typename?: 'User', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, name: string, lastName: string, email: string, phone?: string | null, lastLogin?: any | null, isRoot: boolean, roleId: string, roleInfo?: { __typename?: 'Role', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, name: string, code: string, description?: string | null, pages: Array<{ __typename?: 'Pages', url: string, page: PagesEnum }>, modules: Array<{ __typename?: 'Modules', module: ModuleEnum, permission: PermissionEnum }> } | null } | null } };

export type GetProductsQueryVariables = Exact<{
  paginationInput: PaginationInput;
}>;


export type GetProductsQuery = { __typename?: 'Query', getProducts: { __typename?: 'ProductsResponse', totalPages: number, totalRecords: number, currentPage: number, rows: number, status: StatusEnum, message: string, data?: Array<{ __typename?: 'Product', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, category?: string | null, externalVariantId: string, externalProductId: string, productTitle?: string | null, description?: string | null, code: string, productType: ProductTypeEnum, barcodeMandatory: boolean, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, defaultBatchHeight?: number | null, defaultBatchLength?: number | null, defaultBatchWidth?: number | null, defaultBatchWeight?: number | null }> | null } };

export type GetWarehousesQueryVariables = Exact<{
  paginationInput: PaginationInput;
}>;


export type GetWarehousesQuery = { __typename?: 'Query', getWarehouses: { __typename?: 'WarehouseResponse', totalPages: number, totalRecords: number, currentPage: number, rows: number, status: StatusEnum, message: string, data?: Array<{ __typename?: 'Warehouse', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, name: string, code: string, officeId: string, warehouseType?: WarehouseTypeEnum | null, productCount?: number | null }> | null } };

export type GetWarehouseByIdQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type GetWarehouseByIdQuery = { __typename?: 'Query', getWarehouseById: { __typename?: 'WarehouseSingleResponse', status: StatusEnum, message: string, data?: { __typename?: 'Warehouse', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, name: string, code: string, officeId: string, warehouseType?: WarehouseTypeEnum | null, productCount?: number | null } | null } };

export type GetStocksQueryVariables = Exact<{
  getStockInput: GetStocksInput;
}>;


export type GetStocksQuery = { __typename?: 'Query', getStocks: { __typename?: 'StocksResponse', totalPages: number, totalRecords: number, currentPage: number, rows: number, status: StatusEnum, message: string, data?: Array<{ __typename?: 'Stock', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, code: string, alertStock: number, qty: number, warehouseId: string, variantId: string, externalQuantityReserved: number, externalQuantityAvailable: number, externalQuantityLastUpdated: number, sku: string, stockBarCodes: Array<string>, productType: ProductTypeEnum, barcodeMandatory: boolean, batches: Array<{ __typename?: 'Batch', id: string, batchBarcode: string, stockQty: number, stockBarCodes: Array<string>, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, createdAt?: any | null }>, productInfo?: { __typename?: 'Product', productTitle?: string | null, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, defaultBatchHeight?: number | null, defaultBatchLength?: number | null, defaultBatchWidth?: number | null, defaultBatchWeight?: number | null } | null }> | null } };

export type GetOutInvoicesQueryVariables = Exact<{
  getOutInvoicesInput: PaginationInput;
}>;


export type GetOutInvoicesQuery = { __typename?: 'Query', getOutInvoices: { __typename?: 'OutInvoicesResponse', totalPages: number, totalRecords: number, currentPage: number, rows: number, status: StatusEnum, message: string, data?: Array<{ __typename?: 'OutInvoice', externalId?: string | null, status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, note?: string | null, isReadyToDiscountProcess: boolean, isProcessStarted: boolean, isStockDiscounted: boolean, stockDiscountedDate?: any | null, warehouseId: string, items: Array<{ __typename?: 'Items', stockId: string, sku: string, stockQty: number, isReadyToDiscountProcess: boolean, stockBarcodes: Array<string>, batchId?: string | null, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, productType: ProductTypeEnum, barcodeMandatory: boolean, movementType: OutInvoiceMovementTypeEnum }>, warehouse?: { __typename?: 'Warehouse', name: string } | null }> | null } };

export type GetOutInvoiceByIdQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type GetOutInvoiceByIdQuery = { __typename?: 'Query', getOutInvoiceById: { __typename?: 'OutInvoiceResponse', status: StatusEnum, message: string, data?: { __typename?: 'OutInvoice', status: boolean, externalId?: string | null, createdAt?: any | null, updatedAt?: any | null, id: string, isReadyToDiscountProcess: boolean, isProcessStarted: boolean, isStockDiscounted: boolean, stockDiscountedDate?: any | null, note?: string | null, warehouseId: string, items: Array<{ __typename?: 'Items', id: string, stockId: string, sku: string, stockQty: number, isReadyToDiscountProcess: boolean, stockBarcodes: Array<string>, batchId?: string | null, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, productType: ProductTypeEnum, movementType: OutInvoiceMovementTypeEnum, barcodeMandatory: boolean }>, warehouse?: { __typename?: 'Warehouse', name: string } | null } | null } };

export type GetStockByIdQueryVariables = Exact<{
  getStockByIdId: Scalars['ID'];
}>;


export type GetStockByIdQuery = { __typename?: 'Query', getStockById: { __typename?: 'StockResponse', status: StatusEnum, message: string, data?: { __typename?: 'Stock', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, alertStock: number, code: string, qty: number, warehouseId: string, variantId: string, externalQuantityReserved: number, externalQuantityAvailable: number, externalQuantityLastUpdated: number, stockBarCodes: Array<string>, sku: string, productType: ProductTypeEnum, barcodeMandatory: boolean, batches: Array<{ __typename?: 'Batch', id: string, batchBarcode: string, stockQty: number, stockBarCodes: Array<string>, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, createdAt?: any | null }>, productInfo?: { __typename?: 'Product', productTitle?: string | null } | null } | null } };

export type GetStocksByBarcodeQueryVariables = Exact<{
  barcode: Scalars['String'];
  warehouseId?: InputMaybe<Scalars['ID']>;
}>;


export type GetStocksByBarcodeQuery = { __typename?: 'Query', getStocksByBarcode: { __typename?: 'StocksMultipleResponse', status: StatusEnum, message: string, data?: Array<{ __typename?: 'Stock', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, alertStock: number, code: string, qty: number, warehouseId: string, variantId: string, externalQuantityReserved: number, externalQuantityAvailable: number, externalQuantityLastUpdated: number, stockBarCodes: Array<string>, sku: string, productType: ProductTypeEnum, barcodeMandatory: boolean, batches: Array<{ __typename?: 'Batch', id: string, batchBarcode: string, stockQty: number, stockBarCodes: Array<string>, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, createdAt?: any | null }> }> | null } };

export type GetStocksHistoryQueryVariables = Exact<{
  getStocksHistoryInput: GetStocksHistoryInput;
}>;


export type GetStocksHistoryQuery = { __typename?: 'Query', getStocksHistory: { __typename?: 'StocksHistoryResponse', totalPages: number, totalRecords: number, currentPage: number, rows: number, status: StatusEnum, message: string, data?: Array<{ __typename?: 'StockHistory', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, qtyMovment: number, action: StockActionEnum, qtyBefore: number, qtyAfter: number, barCodes: Array<string>, barCodesBefore: Array<string>, barCodesAfter: Array<string>, invoiceId?: string | null, productType: ProductTypeEnum, warehouseOriginId?: string | null, batchsBefore: Array<string>, batchsAfter: Array<string> }> | null } };

export type GetStockHistoryByIdQueryVariables = Exact<{
  stockId: Scalars['ID'];
}>;


export type GetStockHistoryByIdQuery = { __typename?: 'Query', getStockHistoryById: { __typename?: 'StockHistoryResponse', status: StatusEnum, message: string, data?: { __typename?: 'StockHistory', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, qtyMovment: number, action: StockActionEnum, qtyBefore: number, qtyAfter: number, barCodes: Array<string>, barCodesBefore: Array<string>, barCodesAfter: Array<string>, invoiceId?: string | null, productType: ProductTypeEnum, warehouseOriginId?: string | null, batchsBefore: Array<string>, batchsAfter: Array<string> } | null } };

export type GetStockMovementsQueryVariables = Exact<{
  getStockMovementsInput: PaginationInput;
}>;


export type GetStockMovementsQuery = { __typename?: 'Query', getStockMovements: { __typename?: 'StockMovementsResponse', totalPages: number, totalRecords: number, currentPage: number, rows: number, status: StatusEnum, message: string, data?: Array<{ __typename?: 'StockMovement', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, isReadyToMoveStockProcess: boolean, isProcessStarted: boolean, isStockMoved: boolean, stockMovementDate?: any | null, note?: string | null, warehouseOriginId: string, warehouseDestinationId: string, items: Array<{ __typename?: 'ItemStockMovement', stockId: string, sku: string, stockQty: number, isReadyToMoveStockProcess: boolean, stockBarcodes: Array<string>, batchIdOrigin?: string | null, batchIdDestination?: string | null, movementOperation: MovementOperationEnum }>, warehouseOrigin?: { __typename?: 'Warehouse', name: string } | null, warehouseDestination?: { __typename?: 'Warehouse', name: string } | null }> | null } };

export type GetStockReceptionsQueryVariables = Exact<{
  getStockReceptionsInput: PaginationInput;
}>;


export type GetStockReceptionsQuery = { __typename?: 'Query', getStockReceptions: { __typename?: 'StockReceptionsResponse', totalPages: number, totalRecords: number, currentPage: number, rows: number, status: StatusEnum, message: string, data?: Array<{ __typename?: 'StockReception', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, isReadyToAddToStockProcess: boolean, externalId?: string | null, isProcessStarted: boolean, isStockAdded: boolean, stockAddedDate?: any | null, invoiceNumber?: string | null, note?: string | null, warehouseId: string, items: Array<{ __typename?: 'ItemStockReception', stockId: string, sku: string, stockQty: number, isReadyToAddedProcess: boolean, stockBarcodes: Array<string>, batchBarcode?: string | null, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, productType: ProductTypeEnum }>, warehouse?: { __typename?: 'Warehouse', name: string } | null }> | null } };

export type GetStockReceptionByIdQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type GetStockReceptionByIdQuery = { __typename?: 'Query', getStockReceptionById: { __typename?: 'StockReceptionResponse', status: StatusEnum, message: string, data?: { __typename?: 'StockReception', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, isReadyToAddToStockProcess: boolean, isProcessStarted: boolean, isStockAdded: boolean, stockAddedDate?: any | null, invoiceNumber?: string | null, note?: string | null, warehouseId: string, items: Array<{ __typename?: 'ItemStockReception', id: string, stockId: string, sku: string, stockQty: number, isReadyToAddedProcess: boolean, stockBarcodes: Array<string>, batchBarcode?: string | null, productType: ProductTypeEnum, weight?: number | null, height?: number | null, length?: number | null, width?: number | null }>, warehouse?: { __typename?: 'Warehouse', name: string } | null } | null } };

export type GetStockMovementByIdQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type GetStockMovementByIdQuery = { __typename?: 'Query', getStockMovementById: { __typename?: 'StockMovementResponse', status: StatusEnum, message: string, data?: { __typename?: 'StockMovement', status: boolean, createdAt?: any | null, updatedAt?: any | null, id: string, isReadyToMoveStockProcess: boolean, isProcessStarted: boolean, isStockMoved: boolean, stockMovementDate?: any | null, note?: string | null, warehouseOriginId: string, warehouseDestinationId: string, items: Array<{ __typename?: 'ItemStockMovement', id: string, stockId: string, sku: string, stockQty: number, isReadyToMoveStockProcess: boolean, stockBarcodes: Array<string>, batchIdOrigin?: string | null, batchIdDestination?: string | null, movementOperation: MovementOperationEnum, height?: number | null, length?: number | null, width?: number | null, weight?: number | null, productType: ProductTypeEnum, barcodeMandatory: boolean }>, warehouseOrigin?: { __typename?: 'Warehouse', name: string } | null, warehouseDestination?: { __typename?: 'Warehouse', name: string } | null } | null } };

export type GetStockMovementStatisticsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetStockMovementStatisticsQuery = { __typename?: 'Query', getStockMovementStatistics: { __typename?: 'StockMovementStatisticsResponse', status: StatusEnum, message: string, data?: { __typename?: 'StockMovementStatistics', totalMovements: number, completedMovements: number, pendingMovements: number, inProgressMovements: number, totalItemsMoved: number, averageItemsPerMovement: number, movementsByWarehouse: Array<{ __typename?: 'WarehouseMovementStats', warehouseName: string, count: number, completed: number, pending: number }>, movementsByMonth: Array<{ __typename?: 'MonthlyMovementStats', month: string, count: number, completed: number }> } | null } };

export type GetErpOutOrdersQueryVariables = Exact<{
  input: GetErpOutOrdersInput;
}>;


export type GetErpOutOrdersQuery = { __typename?: 'Query', getErpOutOrders: { __typename?: 'ErpOutOrderResponse', totalPages: number, totalRecords: number, currentPage: number, rows: number, status: StatusEnum, message: string, data?: Array<{ __typename?: 'ErpOutOrder', id: string, externalId: string, documentType: string, rut?: string | null, idFolio: string, socialReason: string, date: any, externalWarehouse: string, outInvoiceId?: string | null, assignedAt?: any | null, createdAt?: any | null, updatedAt?: any | null, items: Array<{ __typename?: 'ErpOutOrderItem', sku: string, description: string, qty: number, priceUnit?: number | null, discount?: number | null, total?: number | null, unitMeasure?: string | null, unitBusiness?: string | null, discountPercentage?: number | null }> }> | null } };

export type GetErpOutOrderByIdQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type GetErpOutOrderByIdQuery = { __typename?: 'Query', getErpOutOrderById: { __typename?: 'ErpOutOrdersResponse', status: StatusEnum, message: string, data?: { __typename?: 'ErpOutOrder', id: string, externalId: string, documentType: string, rut?: string | null, idFolio: string, socialReason: string, date: any, externalWarehouse: string, outInvoiceId?: string | null, assignedAt?: any | null, createdAt?: any | null, updatedAt?: any | null, items: Array<{ __typename?: 'ErpOutOrderItem', sku: string, description: string, qty: number, priceUnit?: number | null, discount?: number | null, total?: number | null, unitMeasure?: string | null, unitBusiness?: string | null, discountPercentage?: number | null }> } | null } };

export type GetCategoriesQueryVariables = Exact<{
  paginationInput: PaginationInput;
}>;


export type GetCategoriesQuery = { __typename?: 'Query', getCategories: { __typename?: 'CategoriesResponse', success: boolean, message: string, currentPage: number, totalPages: number, rows: number, total: number, data: Array<{ __typename?: 'CategoryEntity', id: string, name: string, status: boolean, createdAt?: string | null, updatedAt?: string | null }> } };

export type GetAllCategoriesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllCategoriesQuery = { __typename?: 'Query', getAllCategories: { __typename?: 'CategoriesResponse', success: boolean, message: string, data: Array<{ __typename?: 'CategoryEntity', id: string, name: string, status: boolean }> } };

export type GetKameSaleQueryVariables = Exact<{
  input: GetKameSaleInput;
}>;


export type GetKameSaleQuery = { __typename?: 'Query', getKameSale: { __typename?: 'GetKameSaleResponse', status: StatusEnum, message: string, data?: { __typename?: 'KameSaleEntity', IdVenta?: number | null, Documento?: string | null, Rut?: string | null, Sucursal?: string | null, TipoDocumento?: string | null, Folio?: number | null, RznSocial?: string | null, Giro?: string | null, Direccion?: string | null, Ciudad?: string | null, Comuna?: string | null, Telefono?: string | null, Email?: string | null, Fecha?: string | null, FormaPago?: string | null, Descuento?: number | null, Total?: number | null, Bodega?: string | null, Vendedor?: string | null, Contacto?: string | null, ListaPrecio?: string | null } | null } };

export type CreateErpOutOrderMutationVariables = Exact<{
  input: GetKameSaleInput;
}>;


export type CreateErpOutOrderMutation = { __typename?: 'Mutation', createErpOutOrder: { __typename?: 'ErpOutOrdersResponse', status: StatusEnum, message: string, data?: { __typename?: 'ErpOutOrder', id: string, externalId: string, documentType: string, rut?: string | null, idFolio: string, socialReason: string, date: any, externalWarehouse: string, outInvoiceId?: string | null, assignedAt?: any | null, createdAt?: any | null, updatedAt?: any | null, items: Array<{ __typename?: 'ErpOutOrderItem', sku: string, description: string, qty: number, priceUnit?: number | null, discount?: number | null, total?: number | null, unitMeasure?: string | null, unitBusiness?: string | null, discountPercentage?: number | null }> } | null } };

export type GetErpInPurchaseOrdersQueryVariables = Exact<{
  input: GetErpInPurchaseOrdersInput;
}>;


export type GetErpInPurchaseOrdersQuery = { __typename?: 'Query', getErpInPurchaseOrders: { __typename?: 'ErpInPurchaseResponse', totalPages: number, totalRecords: number, currentPage: number, rows: number, status: StatusEnum, message: string, data?: Array<{ __typename?: 'ErpInPurchase', id: string, externalId: string, documentType: string, rut?: string | null, idFolio: string, socialReason: string, date: any, stockReceptionId?: string | null, assignedAt?: any | null, createdAt?: any | null, updatedAt?: any | null, items: Array<{ __typename?: 'ErpInPurchaseItem', sku: string, description: string, qty: number, priceUnit?: number | null, discount?: number | null, total?: number | null, unitMeasure?: string | null, unitBusiness?: string | null, discountPercentage?: number | null }> }> | null } };

export type GetErpInPurchaseByIdQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type GetErpInPurchaseByIdQuery = { __typename?: 'Query', getErpInPurchaseById: { __typename?: 'ErpInPurchasesResponse', status: StatusEnum, message: string, data?: { __typename?: 'ErpInPurchase', id: string, externalId: string, documentType: string, rut?: string | null, idFolio: string, socialReason: string, date: any, stockReceptionId?: string | null, assignedAt?: any | null, createdAt?: any | null, updatedAt?: any | null, items: Array<{ __typename?: 'ErpInPurchaseItem', sku: string, description: string, qty: number, priceUnit?: number | null, discount?: number | null, total?: number | null, unitMeasure?: string | null, unitBusiness?: string | null, discountPercentage?: number | null }> } | null } };

export type GetKamePurchaseQueryVariables = Exact<{
  input: GetKamePurchaseInput;
}>;


export type GetKamePurchaseQuery = { __typename?: 'Query', getKamePurchase: { __typename?: 'GetKamePurchaseResponse', status: StatusEnum, message: string, data?: { __typename?: 'KamePurchaseEntity', IdOrdenCompra?: number | null, Usuario?: string | null, Documento?: string | null, Rut?: string | null, Sucursal?: string | null, TipoDocumento?: string | null, Folio?: number | null, RznSocial?: string | null, Giro?: string | null, Direccion?: string | null, Ciudad?: string | null, Comuna?: string | null, Telefono?: string | null, Email?: string | null, Fecha?: string | null, Comentario?: string | null, FormaPago?: string | null, Afecto?: number | null, Exento?: number | null, Descuento?: number | null, TipoImpto1?: string | null, ValorImpto1?: number | null, Total?: number | null, IvanoRecuperable?: string | null, Bodega?: string | null, EsInventariable?: string | null, Vendedor?: string | null, CuentaEmpresaCliente?: string | null, Recargo?: number | null, DocumentoTipoCompra?: string | null, PorcDescuento?: number | null, PorcRecargo?: number | null, Contacto?: string | null, ListaPrecio?: string | null, FechaRecepcion?: string | null, FormaCredito?: string | null, FichaDireccion?: string | null, UsaFormatoAgenteAduana?: string | null, OtraMoneda?: string | null } | null } };


export const CreateUserDocument = gql`
    mutation CreateUser($createUserInput: CreateUserInput!) {
  createUser(createUserInput: $createUserInput) {
    status
    message
  }
}
    `;
export type CreateUserMutationFn = Apollo.MutationFunction<CreateUserMutation, CreateUserMutationVariables>;

/**
 * __useCreateUserMutation__
 *
 * To run a mutation, you first call `useCreateUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createUserMutation, { data, loading, error }] = useCreateUserMutation({
 *   variables: {
 *      createUserInput: // value for 'createUserInput'
 *   },
 * });
 */
export function useCreateUserMutation(baseOptions?: Apollo.MutationHookOptions<CreateUserMutation, CreateUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateUserMutation, CreateUserMutationVariables>(CreateUserDocument, options);
      }
export type CreateUserMutationHookResult = ReturnType<typeof useCreateUserMutation>;
export type CreateUserMutationResult = Apollo.MutationResult<CreateUserMutation>;
export type CreateUserMutationOptions = Apollo.BaseMutationOptions<CreateUserMutation, CreateUserMutationVariables>;
export const UpdateUserDocument = gql`
    mutation UpdateUser($updateUserInput: UpdateUserInput!) {
  updateUser(updateUserInput: $updateUserInput) {
    status
    message
  }
}
    `;
export type UpdateUserMutationFn = Apollo.MutationFunction<UpdateUserMutation, UpdateUserMutationVariables>;

/**
 * __useUpdateUserMutation__
 *
 * To run a mutation, you first call `useUpdateUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateUserMutation, { data, loading, error }] = useUpdateUserMutation({
 *   variables: {
 *      updateUserInput: // value for 'updateUserInput'
 *   },
 * });
 */
export function useUpdateUserMutation(baseOptions?: Apollo.MutationHookOptions<UpdateUserMutation, UpdateUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateUserMutation, UpdateUserMutationVariables>(UpdateUserDocument, options);
      }
export type UpdateUserMutationHookResult = ReturnType<typeof useUpdateUserMutation>;
export type UpdateUserMutationResult = Apollo.MutationResult<UpdateUserMutation>;
export type UpdateUserMutationOptions = Apollo.BaseMutationOptions<UpdateUserMutation, UpdateUserMutationVariables>;
export const DeleteUserDocument = gql`
    mutation DeleteUser($id: ID!) {
  deleteUser(id: $id) {
    status
    message
    data {
      id
      name
      lastName
      email
      status
    }
  }
}
    `;
export type DeleteUserMutationFn = Apollo.MutationFunction<DeleteUserMutation, DeleteUserMutationVariables>;

/**
 * __useDeleteUserMutation__
 *
 * To run a mutation, you first call `useDeleteUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteUserMutation, { data, loading, error }] = useDeleteUserMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteUserMutation(baseOptions?: Apollo.MutationHookOptions<DeleteUserMutation, DeleteUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteUserMutation, DeleteUserMutationVariables>(DeleteUserDocument, options);
      }
export type DeleteUserMutationHookResult = ReturnType<typeof useDeleteUserMutation>;
export type DeleteUserMutationResult = Apollo.MutationResult<DeleteUserMutation>;
export type DeleteUserMutationOptions = Apollo.BaseMutationOptions<DeleteUserMutation, DeleteUserMutationVariables>;
export const CreateRoleDocument = gql`
    mutation CreateRole($createRoleInput: CreateRoleInput!) {
  createRole(createRoleInput: $createRoleInput) {
    status
    message
  }
}
    `;
export type CreateRoleMutationFn = Apollo.MutationFunction<CreateRoleMutation, CreateRoleMutationVariables>;

/**
 * __useCreateRoleMutation__
 *
 * To run a mutation, you first call `useCreateRoleMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateRoleMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createRoleMutation, { data, loading, error }] = useCreateRoleMutation({
 *   variables: {
 *      createRoleInput: // value for 'createRoleInput'
 *   },
 * });
 */
export function useCreateRoleMutation(baseOptions?: Apollo.MutationHookOptions<CreateRoleMutation, CreateRoleMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateRoleMutation, CreateRoleMutationVariables>(CreateRoleDocument, options);
      }
export type CreateRoleMutationHookResult = ReturnType<typeof useCreateRoleMutation>;
export type CreateRoleMutationResult = Apollo.MutationResult<CreateRoleMutation>;
export type CreateRoleMutationOptions = Apollo.BaseMutationOptions<CreateRoleMutation, CreateRoleMutationVariables>;
export const UpdateRoleDocument = gql`
    mutation UpdateRole($updateRoleInput: UpdateRoleInput!) {
  updateRole(updateRoleInput: $updateRoleInput) {
    status
    message
  }
}
    `;
export type UpdateRoleMutationFn = Apollo.MutationFunction<UpdateRoleMutation, UpdateRoleMutationVariables>;

/**
 * __useUpdateRoleMutation__
 *
 * To run a mutation, you first call `useUpdateRoleMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateRoleMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateRoleMutation, { data, loading, error }] = useUpdateRoleMutation({
 *   variables: {
 *      updateRoleInput: // value for 'updateRoleInput'
 *   },
 * });
 */
export function useUpdateRoleMutation(baseOptions?: Apollo.MutationHookOptions<UpdateRoleMutation, UpdateRoleMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateRoleMutation, UpdateRoleMutationVariables>(UpdateRoleDocument, options);
      }
export type UpdateRoleMutationHookResult = ReturnType<typeof useUpdateRoleMutation>;
export type UpdateRoleMutationResult = Apollo.MutationResult<UpdateRoleMutation>;
export type UpdateRoleMutationOptions = Apollo.BaseMutationOptions<UpdateRoleMutation, UpdateRoleMutationVariables>;
export const AddItemsBarcodeOfOutInvoiceDocument = gql`
    mutation AddItemsBarcodeOfOutInvoice($outInvoiceInput: AddBarcodesOutInvoiceDto!) {
  addItemsBarcodeOfOutInvoice(outInvoiceInput: $outInvoiceInput) {
    status
    message
  }
}
    `;
export type AddItemsBarcodeOfOutInvoiceMutationFn = Apollo.MutationFunction<AddItemsBarcodeOfOutInvoiceMutation, AddItemsBarcodeOfOutInvoiceMutationVariables>;

/**
 * __useAddItemsBarcodeOfOutInvoiceMutation__
 *
 * To run a mutation, you first call `useAddItemsBarcodeOfOutInvoiceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddItemsBarcodeOfOutInvoiceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addItemsBarcodeOfOutInvoiceMutation, { data, loading, error }] = useAddItemsBarcodeOfOutInvoiceMutation({
 *   variables: {
 *      outInvoiceInput: // value for 'outInvoiceInput'
 *   },
 * });
 */
export function useAddItemsBarcodeOfOutInvoiceMutation(baseOptions?: Apollo.MutationHookOptions<AddItemsBarcodeOfOutInvoiceMutation, AddItemsBarcodeOfOutInvoiceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddItemsBarcodeOfOutInvoiceMutation, AddItemsBarcodeOfOutInvoiceMutationVariables>(AddItemsBarcodeOfOutInvoiceDocument, options);
      }
export type AddItemsBarcodeOfOutInvoiceMutationHookResult = ReturnType<typeof useAddItemsBarcodeOfOutInvoiceMutation>;
export type AddItemsBarcodeOfOutInvoiceMutationResult = Apollo.MutationResult<AddItemsBarcodeOfOutInvoiceMutation>;
export type AddItemsBarcodeOfOutInvoiceMutationOptions = Apollo.BaseMutationOptions<AddItemsBarcodeOfOutInvoiceMutation, AddItemsBarcodeOfOutInvoiceMutationVariables>;
export const RemoveItemBarcodesOfOutInvoiceDocument = gql`
    mutation RemoveItemBarcodesOfOutInvoice($outInvoiceInput: RemoveBarcodesOutInvoiceDto!) {
  removeItemBarcodesOfOutInvoice(outInvoiceInput: $outInvoiceInput) {
    message
    status
  }
}
    `;
export type RemoveItemBarcodesOfOutInvoiceMutationFn = Apollo.MutationFunction<RemoveItemBarcodesOfOutInvoiceMutation, RemoveItemBarcodesOfOutInvoiceMutationVariables>;

/**
 * __useRemoveItemBarcodesOfOutInvoiceMutation__
 *
 * To run a mutation, you first call `useRemoveItemBarcodesOfOutInvoiceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRemoveItemBarcodesOfOutInvoiceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [removeItemBarcodesOfOutInvoiceMutation, { data, loading, error }] = useRemoveItemBarcodesOfOutInvoiceMutation({
 *   variables: {
 *      outInvoiceInput: // value for 'outInvoiceInput'
 *   },
 * });
 */
export function useRemoveItemBarcodesOfOutInvoiceMutation(baseOptions?: Apollo.MutationHookOptions<RemoveItemBarcodesOfOutInvoiceMutation, RemoveItemBarcodesOfOutInvoiceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RemoveItemBarcodesOfOutInvoiceMutation, RemoveItemBarcodesOfOutInvoiceMutationVariables>(RemoveItemBarcodesOfOutInvoiceDocument, options);
      }
export type RemoveItemBarcodesOfOutInvoiceMutationHookResult = ReturnType<typeof useRemoveItemBarcodesOfOutInvoiceMutation>;
export type RemoveItemBarcodesOfOutInvoiceMutationResult = Apollo.MutationResult<RemoveItemBarcodesOfOutInvoiceMutation>;
export type RemoveItemBarcodesOfOutInvoiceMutationOptions = Apollo.BaseMutationOptions<RemoveItemBarcodesOfOutInvoiceMutation, RemoveItemBarcodesOfOutInvoiceMutationVariables>;
export const AddBatchOriginToOutInvoiceDocument = gql`
    mutation AddBatchOriginToOutInvoice($addBatchOriginInput: AddBatchOriginToOutInvoiceInput!) {
  addBatchOriginToOutInvoice(addBatchOriginInput: $addBatchOriginInput) {
    status
    message
  }
}
    `;
export type AddBatchOriginToOutInvoiceMutationFn = Apollo.MutationFunction<AddBatchOriginToOutInvoiceMutation, AddBatchOriginToOutInvoiceMutationVariables>;

/**
 * __useAddBatchOriginToOutInvoiceMutation__
 *
 * To run a mutation, you first call `useAddBatchOriginToOutInvoiceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddBatchOriginToOutInvoiceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addBatchOriginToOutInvoiceMutation, { data, loading, error }] = useAddBatchOriginToOutInvoiceMutation({
 *   variables: {
 *      addBatchOriginInput: // value for 'addBatchOriginInput'
 *   },
 * });
 */
export function useAddBatchOriginToOutInvoiceMutation(baseOptions?: Apollo.MutationHookOptions<AddBatchOriginToOutInvoiceMutation, AddBatchOriginToOutInvoiceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddBatchOriginToOutInvoiceMutation, AddBatchOriginToOutInvoiceMutationVariables>(AddBatchOriginToOutInvoiceDocument, options);
      }
export type AddBatchOriginToOutInvoiceMutationHookResult = ReturnType<typeof useAddBatchOriginToOutInvoiceMutation>;
export type AddBatchOriginToOutInvoiceMutationResult = Apollo.MutationResult<AddBatchOriginToOutInvoiceMutation>;
export type AddBatchOriginToOutInvoiceMutationOptions = Apollo.BaseMutationOptions<AddBatchOriginToOutInvoiceMutation, AddBatchOriginToOutInvoiceMutationVariables>;
export const RemoveBatchOriginFromOutInvoiceDocument = gql`
    mutation RemoveBatchOriginFromOutInvoice($removeBatchOriginInput: RemoveBatchOriginFromOutInvoiceInput!) {
  removeBatchOriginFromOutInvoice(removeBatchOriginInput: $removeBatchOriginInput) {
    status
    message
  }
}
    `;
export type RemoveBatchOriginFromOutInvoiceMutationFn = Apollo.MutationFunction<RemoveBatchOriginFromOutInvoiceMutation, RemoveBatchOriginFromOutInvoiceMutationVariables>;

/**
 * __useRemoveBatchOriginFromOutInvoiceMutation__
 *
 * To run a mutation, you first call `useRemoveBatchOriginFromOutInvoiceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRemoveBatchOriginFromOutInvoiceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [removeBatchOriginFromOutInvoiceMutation, { data, loading, error }] = useRemoveBatchOriginFromOutInvoiceMutation({
 *   variables: {
 *      removeBatchOriginInput: // value for 'removeBatchOriginInput'
 *   },
 * });
 */
export function useRemoveBatchOriginFromOutInvoiceMutation(baseOptions?: Apollo.MutationHookOptions<RemoveBatchOriginFromOutInvoiceMutation, RemoveBatchOriginFromOutInvoiceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RemoveBatchOriginFromOutInvoiceMutation, RemoveBatchOriginFromOutInvoiceMutationVariables>(RemoveBatchOriginFromOutInvoiceDocument, options);
      }
export type RemoveBatchOriginFromOutInvoiceMutationHookResult = ReturnType<typeof useRemoveBatchOriginFromOutInvoiceMutation>;
export type RemoveBatchOriginFromOutInvoiceMutationResult = Apollo.MutationResult<RemoveBatchOriginFromOutInvoiceMutation>;
export type RemoveBatchOriginFromOutInvoiceMutationOptions = Apollo.BaseMutationOptions<RemoveBatchOriginFromOutInvoiceMutation, RemoveBatchOriginFromOutInvoiceMutationVariables>;
export const DiscountStockFromOutInvoiceDocument = gql`
    mutation DiscountStockFromOutInvoice($outInvoiceId: ID!) {
  discountStockFromOutInvoice(outInvoiceId: $outInvoiceId) {
    status
    message
  }
}
    `;
export type DiscountStockFromOutInvoiceMutationFn = Apollo.MutationFunction<DiscountStockFromOutInvoiceMutation, DiscountStockFromOutInvoiceMutationVariables>;

/**
 * __useDiscountStockFromOutInvoiceMutation__
 *
 * To run a mutation, you first call `useDiscountStockFromOutInvoiceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDiscountStockFromOutInvoiceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [discountStockFromOutInvoiceMutation, { data, loading, error }] = useDiscountStockFromOutInvoiceMutation({
 *   variables: {
 *      outInvoiceId: // value for 'outInvoiceId'
 *   },
 * });
 */
export function useDiscountStockFromOutInvoiceMutation(baseOptions?: Apollo.MutationHookOptions<DiscountStockFromOutInvoiceMutation, DiscountStockFromOutInvoiceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DiscountStockFromOutInvoiceMutation, DiscountStockFromOutInvoiceMutationVariables>(DiscountStockFromOutInvoiceDocument, options);
      }
export type DiscountStockFromOutInvoiceMutationHookResult = ReturnType<typeof useDiscountStockFromOutInvoiceMutation>;
export type DiscountStockFromOutInvoiceMutationResult = Apollo.MutationResult<DiscountStockFromOutInvoiceMutation>;
export type DiscountStockFromOutInvoiceMutationOptions = Apollo.BaseMutationOptions<DiscountStockFromOutInvoiceMutation, DiscountStockFromOutInvoiceMutationVariables>;
export const AddItemsBarcodeOfStockReceptionDocument = gql`
    mutation addItemsBarcodeOfStockReception($stockReceptionInput: AddBarcodeStockReceptionDto!) {
  addItemsBarcodeOfStockReception(stockReceptionInput: $stockReceptionInput) {
    message
    status
  }
}
    `;
export type AddItemsBarcodeOfStockReceptionMutationFn = Apollo.MutationFunction<AddItemsBarcodeOfStockReceptionMutation, AddItemsBarcodeOfStockReceptionMutationVariables>;

/**
 * __useAddItemsBarcodeOfStockReceptionMutation__
 *
 * To run a mutation, you first call `useAddItemsBarcodeOfStockReceptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddItemsBarcodeOfStockReceptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addItemsBarcodeOfStockReceptionMutation, { data, loading, error }] = useAddItemsBarcodeOfStockReceptionMutation({
 *   variables: {
 *      stockReceptionInput: // value for 'stockReceptionInput'
 *   },
 * });
 */
export function useAddItemsBarcodeOfStockReceptionMutation(baseOptions?: Apollo.MutationHookOptions<AddItemsBarcodeOfStockReceptionMutation, AddItemsBarcodeOfStockReceptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddItemsBarcodeOfStockReceptionMutation, AddItemsBarcodeOfStockReceptionMutationVariables>(AddItemsBarcodeOfStockReceptionDocument, options);
      }
export type AddItemsBarcodeOfStockReceptionMutationHookResult = ReturnType<typeof useAddItemsBarcodeOfStockReceptionMutation>;
export type AddItemsBarcodeOfStockReceptionMutationResult = Apollo.MutationResult<AddItemsBarcodeOfStockReceptionMutation>;
export type AddItemsBarcodeOfStockReceptionMutationOptions = Apollo.BaseMutationOptions<AddItemsBarcodeOfStockReceptionMutation, AddItemsBarcodeOfStockReceptionMutationVariables>;
export const RemoveItemBarcodesOfStockReceptionDocument = gql`
    mutation removeItemBarcodesOfStockReception($stockReceptionInput: RemoveBarcodeStockReceptionDto!) {
  removeItemBarcodesOfStockReception(stockReceptionInput: $stockReceptionInput) {
    message
    status
  }
}
    `;
export type RemoveItemBarcodesOfStockReceptionMutationFn = Apollo.MutationFunction<RemoveItemBarcodesOfStockReceptionMutation, RemoveItemBarcodesOfStockReceptionMutationVariables>;

/**
 * __useRemoveItemBarcodesOfStockReceptionMutation__
 *
 * To run a mutation, you first call `useRemoveItemBarcodesOfStockReceptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRemoveItemBarcodesOfStockReceptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [removeItemBarcodesOfStockReceptionMutation, { data, loading, error }] = useRemoveItemBarcodesOfStockReceptionMutation({
 *   variables: {
 *      stockReceptionInput: // value for 'stockReceptionInput'
 *   },
 * });
 */
export function useRemoveItemBarcodesOfStockReceptionMutation(baseOptions?: Apollo.MutationHookOptions<RemoveItemBarcodesOfStockReceptionMutation, RemoveItemBarcodesOfStockReceptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RemoveItemBarcodesOfStockReceptionMutation, RemoveItemBarcodesOfStockReceptionMutationVariables>(RemoveItemBarcodesOfStockReceptionDocument, options);
      }
export type RemoveItemBarcodesOfStockReceptionMutationHookResult = ReturnType<typeof useRemoveItemBarcodesOfStockReceptionMutation>;
export type RemoveItemBarcodesOfStockReceptionMutationResult = Apollo.MutationResult<RemoveItemBarcodesOfStockReceptionMutation>;
export type RemoveItemBarcodesOfStockReceptionMutationOptions = Apollo.BaseMutationOptions<RemoveItemBarcodesOfStockReceptionMutation, RemoveItemBarcodesOfStockReceptionMutationVariables>;
export const AddStockFromStockReceptionDocument = gql`
    mutation addStockFromStockReception($stockReceptionId: ID!) {
  addStockFromStockReception(stockReceptionId: $stockReceptionId) {
    message
    status
  }
}
    `;
export type AddStockFromStockReceptionMutationFn = Apollo.MutationFunction<AddStockFromStockReceptionMutation, AddStockFromStockReceptionMutationVariables>;

/**
 * __useAddStockFromStockReceptionMutation__
 *
 * To run a mutation, you first call `useAddStockFromStockReceptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddStockFromStockReceptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addStockFromStockReceptionMutation, { data, loading, error }] = useAddStockFromStockReceptionMutation({
 *   variables: {
 *      stockReceptionId: // value for 'stockReceptionId'
 *   },
 * });
 */
export function useAddStockFromStockReceptionMutation(baseOptions?: Apollo.MutationHookOptions<AddStockFromStockReceptionMutation, AddStockFromStockReceptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddStockFromStockReceptionMutation, AddStockFromStockReceptionMutationVariables>(AddStockFromStockReceptionDocument, options);
      }
export type AddStockFromStockReceptionMutationHookResult = ReturnType<typeof useAddStockFromStockReceptionMutation>;
export type AddStockFromStockReceptionMutationResult = Apollo.MutationResult<AddStockFromStockReceptionMutation>;
export type AddStockFromStockReceptionMutationOptions = Apollo.BaseMutationOptions<AddStockFromStockReceptionMutation, AddStockFromStockReceptionMutationVariables>;
export const SyncStockBsaleDocument = gql`
    mutation SyncStockBsale($stockId: ID!) {
  syncStockBsale(stockId: $stockId) {
    data {
      status
      createdAt
      updatedAt
      id
      alertStock
      code
      qty
      warehouseId
      variantId
      sku
      externalQuantityReserved
      externalQuantityAvailable
      externalQuantityLastUpdated
      stockBarCodes
    }
    status
    message
  }
}
    `;
export type SyncStockBsaleMutationFn = Apollo.MutationFunction<SyncStockBsaleMutation, SyncStockBsaleMutationVariables>;

/**
 * __useSyncStockBsaleMutation__
 *
 * To run a mutation, you first call `useSyncStockBsaleMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSyncStockBsaleMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [syncStockBsaleMutation, { data, loading, error }] = useSyncStockBsaleMutation({
 *   variables: {
 *      stockId: // value for 'stockId'
 *   },
 * });
 */
export function useSyncStockBsaleMutation(baseOptions?: Apollo.MutationHookOptions<SyncStockBsaleMutation, SyncStockBsaleMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SyncStockBsaleMutation, SyncStockBsaleMutationVariables>(SyncStockBsaleDocument, options);
      }
export type SyncStockBsaleMutationHookResult = ReturnType<typeof useSyncStockBsaleMutation>;
export type SyncStockBsaleMutationResult = Apollo.MutationResult<SyncStockBsaleMutation>;
export type SyncStockBsaleMutationOptions = Apollo.BaseMutationOptions<SyncStockBsaleMutation, SyncStockBsaleMutationVariables>;
export const CreateOutInvoiceDocument = gql`
    mutation createOutInvoice($createOutInvoiceInput: CreateOutInvoiceInput!) {
  createOutInvoice(createOutInvoiceInput: $createOutInvoiceInput) {
    status
    message
    data {
      id
    }
  }
}
    `;
export type CreateOutInvoiceMutationFn = Apollo.MutationFunction<CreateOutInvoiceMutation, CreateOutInvoiceMutationVariables>;

/**
 * __useCreateOutInvoiceMutation__
 *
 * To run a mutation, you first call `useCreateOutInvoiceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateOutInvoiceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createOutInvoiceMutation, { data, loading, error }] = useCreateOutInvoiceMutation({
 *   variables: {
 *      createOutInvoiceInput: // value for 'createOutInvoiceInput'
 *   },
 * });
 */
export function useCreateOutInvoiceMutation(baseOptions?: Apollo.MutationHookOptions<CreateOutInvoiceMutation, CreateOutInvoiceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateOutInvoiceMutation, CreateOutInvoiceMutationVariables>(CreateOutInvoiceDocument, options);
      }
export type CreateOutInvoiceMutationHookResult = ReturnType<typeof useCreateOutInvoiceMutation>;
export type CreateOutInvoiceMutationResult = Apollo.MutationResult<CreateOutInvoiceMutation>;
export type CreateOutInvoiceMutationOptions = Apollo.BaseMutationOptions<CreateOutInvoiceMutation, CreateOutInvoiceMutationVariables>;
export const CreateStockReceptionDocument = gql`
    mutation createStockReception($createStockReceptionInput: CreateStockReceptionInput!) {
  createStockReception(createStockReceptionInput: $createStockReceptionInput) {
    status
    message
    data {
      id
    }
  }
}
    `;
export type CreateStockReceptionMutationFn = Apollo.MutationFunction<CreateStockReceptionMutation, CreateStockReceptionMutationVariables>;

/**
 * __useCreateStockReceptionMutation__
 *
 * To run a mutation, you first call `useCreateStockReceptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStockReceptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStockReceptionMutation, { data, loading, error }] = useCreateStockReceptionMutation({
 *   variables: {
 *      createStockReceptionInput: // value for 'createStockReceptionInput'
 *   },
 * });
 */
export function useCreateStockReceptionMutation(baseOptions?: Apollo.MutationHookOptions<CreateStockReceptionMutation, CreateStockReceptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStockReceptionMutation, CreateStockReceptionMutationVariables>(CreateStockReceptionDocument, options);
      }
export type CreateStockReceptionMutationHookResult = ReturnType<typeof useCreateStockReceptionMutation>;
export type CreateStockReceptionMutationResult = Apollo.MutationResult<CreateStockReceptionMutation>;
export type CreateStockReceptionMutationOptions = Apollo.BaseMutationOptions<CreateStockReceptionMutation, CreateStockReceptionMutationVariables>;
export const CreateProductDocument = gql`
    mutation createProduct($createProductInput: CreateProductInput!) {
  createProduct(createProductInput: $createProductInput) {
    status
    message
    data {
      id
      code
      description
      status
      createdAt
      updatedAt
    }
  }
}
    `;
export type CreateProductMutationFn = Apollo.MutationFunction<CreateProductMutation, CreateProductMutationVariables>;

/**
 * __useCreateProductMutation__
 *
 * To run a mutation, you first call `useCreateProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createProductMutation, { data, loading, error }] = useCreateProductMutation({
 *   variables: {
 *      createProductInput: // value for 'createProductInput'
 *   },
 * });
 */
export function useCreateProductMutation(baseOptions?: Apollo.MutationHookOptions<CreateProductMutation, CreateProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateProductMutation, CreateProductMutationVariables>(CreateProductDocument, options);
      }
export type CreateProductMutationHookResult = ReturnType<typeof useCreateProductMutation>;
export type CreateProductMutationResult = Apollo.MutationResult<CreateProductMutation>;
export type CreateProductMutationOptions = Apollo.BaseMutationOptions<CreateProductMutation, CreateProductMutationVariables>;
export const CreateProductsBatchDocument = gql`
    mutation createProductsBatch($createProductsBatchInput: CreateProductsBatchInput!) {
  createProductsBatch(createProductsBatchInput: $createProductsBatchInput) {
    status
    message
    data
  }
}
    `;
export type CreateProductsBatchMutationFn = Apollo.MutationFunction<CreateProductsBatchMutation, CreateProductsBatchMutationVariables>;

/**
 * __useCreateProductsBatchMutation__
 *
 * To run a mutation, you first call `useCreateProductsBatchMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateProductsBatchMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createProductsBatchMutation, { data, loading, error }] = useCreateProductsBatchMutation({
 *   variables: {
 *      createProductsBatchInput: // value for 'createProductsBatchInput'
 *   },
 * });
 */
export function useCreateProductsBatchMutation(baseOptions?: Apollo.MutationHookOptions<CreateProductsBatchMutation, CreateProductsBatchMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateProductsBatchMutation, CreateProductsBatchMutationVariables>(CreateProductsBatchDocument, options);
      }
export type CreateProductsBatchMutationHookResult = ReturnType<typeof useCreateProductsBatchMutation>;
export type CreateProductsBatchMutationResult = Apollo.MutationResult<CreateProductsBatchMutation>;
export type CreateProductsBatchMutationOptions = Apollo.BaseMutationOptions<CreateProductsBatchMutation, CreateProductsBatchMutationVariables>;
export const UpdateProductDocument = gql`
    mutation updateProduct($id: ID!, $updateProductInput: UpdateProductInput!) {
  updateProduct(id: $id, updateProductInput: $updateProductInput) {
    status
    message
    data {
      id
      externalVariantId
      productTitle
      description
      height
      length
      width
      weight
      defaultBatchHeight
      defaultBatchLength
      defaultBatchWidth
      defaultBatchWeight
      code
      status
      createdAt
      updatedAt
    }
  }
}
    `;
export type UpdateProductMutationFn = Apollo.MutationFunction<UpdateProductMutation, UpdateProductMutationVariables>;

/**
 * __useUpdateProductMutation__
 *
 * To run a mutation, you first call `useUpdateProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateProductMutation, { data, loading, error }] = useUpdateProductMutation({
 *   variables: {
 *      id: // value for 'id'
 *      updateProductInput: // value for 'updateProductInput'
 *   },
 * });
 */
export function useUpdateProductMutation(baseOptions?: Apollo.MutationHookOptions<UpdateProductMutation, UpdateProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateProductMutation, UpdateProductMutationVariables>(UpdateProductDocument, options);
      }
export type UpdateProductMutationHookResult = ReturnType<typeof useUpdateProductMutation>;
export type UpdateProductMutationResult = Apollo.MutationResult<UpdateProductMutation>;
export type UpdateProductMutationOptions = Apollo.BaseMutationOptions<UpdateProductMutation, UpdateProductMutationVariables>;
export const AddBatchBarcodeOfStockReceptionDocument = gql`
    mutation addBatchBarcodeOfStockReception($stockReceptionInput: AddBatchBarcodeDto!) {
  addBatchBarcodeOfStockReception(stockReceptionInput: $stockReceptionInput) {
    message
    status
  }
}
    `;
export type AddBatchBarcodeOfStockReceptionMutationFn = Apollo.MutationFunction<AddBatchBarcodeOfStockReceptionMutation, AddBatchBarcodeOfStockReceptionMutationVariables>;

/**
 * __useAddBatchBarcodeOfStockReceptionMutation__
 *
 * To run a mutation, you first call `useAddBatchBarcodeOfStockReceptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddBatchBarcodeOfStockReceptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addBatchBarcodeOfStockReceptionMutation, { data, loading, error }] = useAddBatchBarcodeOfStockReceptionMutation({
 *   variables: {
 *      stockReceptionInput: // value for 'stockReceptionInput'
 *   },
 * });
 */
export function useAddBatchBarcodeOfStockReceptionMutation(baseOptions?: Apollo.MutationHookOptions<AddBatchBarcodeOfStockReceptionMutation, AddBatchBarcodeOfStockReceptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddBatchBarcodeOfStockReceptionMutation, AddBatchBarcodeOfStockReceptionMutationVariables>(AddBatchBarcodeOfStockReceptionDocument, options);
      }
export type AddBatchBarcodeOfStockReceptionMutationHookResult = ReturnType<typeof useAddBatchBarcodeOfStockReceptionMutation>;
export type AddBatchBarcodeOfStockReceptionMutationResult = Apollo.MutationResult<AddBatchBarcodeOfStockReceptionMutation>;
export type AddBatchBarcodeOfStockReceptionMutationOptions = Apollo.BaseMutationOptions<AddBatchBarcodeOfStockReceptionMutation, AddBatchBarcodeOfStockReceptionMutationVariables>;
export const RemoveBatchBarcodeOfStockReceptionDocument = gql`
    mutation removeBatchBarcodeOfStockReception($stockReceptionInput: RemoveBatchBarcodeDto!) {
  removeBatchBarcodeOfStockReception(stockReceptionInput: $stockReceptionInput) {
    message
    status
  }
}
    `;
export type RemoveBatchBarcodeOfStockReceptionMutationFn = Apollo.MutationFunction<RemoveBatchBarcodeOfStockReceptionMutation, RemoveBatchBarcodeOfStockReceptionMutationVariables>;

/**
 * __useRemoveBatchBarcodeOfStockReceptionMutation__
 *
 * To run a mutation, you first call `useRemoveBatchBarcodeOfStockReceptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRemoveBatchBarcodeOfStockReceptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [removeBatchBarcodeOfStockReceptionMutation, { data, loading, error }] = useRemoveBatchBarcodeOfStockReceptionMutation({
 *   variables: {
 *      stockReceptionInput: // value for 'stockReceptionInput'
 *   },
 * });
 */
export function useRemoveBatchBarcodeOfStockReceptionMutation(baseOptions?: Apollo.MutationHookOptions<RemoveBatchBarcodeOfStockReceptionMutation, RemoveBatchBarcodeOfStockReceptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RemoveBatchBarcodeOfStockReceptionMutation, RemoveBatchBarcodeOfStockReceptionMutationVariables>(RemoveBatchBarcodeOfStockReceptionDocument, options);
      }
export type RemoveBatchBarcodeOfStockReceptionMutationHookResult = ReturnType<typeof useRemoveBatchBarcodeOfStockReceptionMutation>;
export type RemoveBatchBarcodeOfStockReceptionMutationResult = Apollo.MutationResult<RemoveBatchBarcodeOfStockReceptionMutation>;
export type RemoveBatchBarcodeOfStockReceptionMutationOptions = Apollo.BaseMutationOptions<RemoveBatchBarcodeOfStockReceptionMutation, RemoveBatchBarcodeOfStockReceptionMutationVariables>;
export const CreateStockMovementDocument = gql`
    mutation createStockMovement($createStockMovementInput: CreateStockMovementInput!) {
  createStockMovement(createStockMovementInput: $createStockMovementInput) {
    status
    message
    data {
      id
    }
  }
}
    `;
export type CreateStockMovementMutationFn = Apollo.MutationFunction<CreateStockMovementMutation, CreateStockMovementMutationVariables>;

/**
 * __useCreateStockMovementMutation__
 *
 * To run a mutation, you first call `useCreateStockMovementMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStockMovementMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStockMovementMutation, { data, loading, error }] = useCreateStockMovementMutation({
 *   variables: {
 *      createStockMovementInput: // value for 'createStockMovementInput'
 *   },
 * });
 */
export function useCreateStockMovementMutation(baseOptions?: Apollo.MutationHookOptions<CreateStockMovementMutation, CreateStockMovementMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStockMovementMutation, CreateStockMovementMutationVariables>(CreateStockMovementDocument, options);
      }
export type CreateStockMovementMutationHookResult = ReturnType<typeof useCreateStockMovementMutation>;
export type CreateStockMovementMutationResult = Apollo.MutationResult<CreateStockMovementMutation>;
export type CreateStockMovementMutationOptions = Apollo.BaseMutationOptions<CreateStockMovementMutation, CreateStockMovementMutationVariables>;
export const AddCodebarStockMovementDocument = gql`
    mutation addCodebarStockMovement($addBarcodesInput: AddBarcodesStockMovementDto!) {
  addCodebarStockMovement(addBarcodesInput: $addBarcodesInput) {
    status
    message
    data {
      id
      isReadyToMoveStockProcess
      isProcessStarted
      isStockMoved
      stockMovementDate
      items {
        id
        stockId
        sku
        stockQty
        isReadyToMoveStockProcess
        stockBarcodes
        batchIdOrigin
        batchIdDestination
        movementOperation
        height
        length
        width
        weight
        productType
        barcodeMandatory
      }
      note
      warehouseOriginId
      warehouseDestinationId
      warehouseOrigin {
        name
      }
      warehouseDestination {
        name
      }
    }
  }
}
    `;
export type AddCodebarStockMovementMutationFn = Apollo.MutationFunction<AddCodebarStockMovementMutation, AddCodebarStockMovementMutationVariables>;

/**
 * __useAddCodebarStockMovementMutation__
 *
 * To run a mutation, you first call `useAddCodebarStockMovementMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddCodebarStockMovementMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addCodebarStockMovementMutation, { data, loading, error }] = useAddCodebarStockMovementMutation({
 *   variables: {
 *      addBarcodesInput: // value for 'addBarcodesInput'
 *   },
 * });
 */
export function useAddCodebarStockMovementMutation(baseOptions?: Apollo.MutationHookOptions<AddCodebarStockMovementMutation, AddCodebarStockMovementMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddCodebarStockMovementMutation, AddCodebarStockMovementMutationVariables>(AddCodebarStockMovementDocument, options);
      }
export type AddCodebarStockMovementMutationHookResult = ReturnType<typeof useAddCodebarStockMovementMutation>;
export type AddCodebarStockMovementMutationResult = Apollo.MutationResult<AddCodebarStockMovementMutation>;
export type AddCodebarStockMovementMutationOptions = Apollo.BaseMutationOptions<AddCodebarStockMovementMutation, AddCodebarStockMovementMutationVariables>;
export const RemoveCodebarFromStockMovementDocument = gql`
    mutation removeCodebarFromStockMovement($removeBarcodesInput: RemoveBarcodesStockMovementDto!) {
  removeCodebarFromStockMovement(removeBarcodesInput: $removeBarcodesInput) {
    status
    message
    data {
      id
      isReadyToMoveStockProcess
      isProcessStarted
      isStockMoved
      stockMovementDate
      items {
        id
        stockId
        sku
        stockQty
        isReadyToMoveStockProcess
        stockBarcodes
        batchIdOrigin
        batchIdDestination
        movementOperation
        height
        length
        width
        weight
        productType
        barcodeMandatory
      }
      note
      warehouseOriginId
      warehouseDestinationId
      warehouseOrigin {
        name
      }
      warehouseDestination {
        name
      }
    }
  }
}
    `;
export type RemoveCodebarFromStockMovementMutationFn = Apollo.MutationFunction<RemoveCodebarFromStockMovementMutation, RemoveCodebarFromStockMovementMutationVariables>;

/**
 * __useRemoveCodebarFromStockMovementMutation__
 *
 * To run a mutation, you first call `useRemoveCodebarFromStockMovementMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRemoveCodebarFromStockMovementMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [removeCodebarFromStockMovementMutation, { data, loading, error }] = useRemoveCodebarFromStockMovementMutation({
 *   variables: {
 *      removeBarcodesInput: // value for 'removeBarcodesInput'
 *   },
 * });
 */
export function useRemoveCodebarFromStockMovementMutation(baseOptions?: Apollo.MutationHookOptions<RemoveCodebarFromStockMovementMutation, RemoveCodebarFromStockMovementMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RemoveCodebarFromStockMovementMutation, RemoveCodebarFromStockMovementMutationVariables>(RemoveCodebarFromStockMovementDocument, options);
      }
export type RemoveCodebarFromStockMovementMutationHookResult = ReturnType<typeof useRemoveCodebarFromStockMovementMutation>;
export type RemoveCodebarFromStockMovementMutationResult = Apollo.MutationResult<RemoveCodebarFromStockMovementMutation>;
export type RemoveCodebarFromStockMovementMutationOptions = Apollo.BaseMutationOptions<RemoveCodebarFromStockMovementMutation, RemoveCodebarFromStockMovementMutationVariables>;
export const AddBatchOriginToStockMovementDocument = gql`
    mutation addBatchOriginToStockMovement($addBatchOriginInput: AddBatchOriginToStockMovementDto!) {
  addBatchOriginToStockMovement(addBatchOriginInput: $addBatchOriginInput) {
    status
    message
    data {
      id
      isReadyToMoveStockProcess
      isProcessStarted
      isStockMoved
      stockMovementDate
      items {
        id
        stockId
        sku
        stockQty
        isReadyToMoveStockProcess
        stockBarcodes
        batchIdOrigin
        batchIdDestination
        movementOperation
        height
        length
        width
        weight
        productType
        barcodeMandatory
      }
      note
      warehouseOriginId
      warehouseDestinationId
      warehouseOrigin {
        name
      }
      warehouseDestination {
        name
      }
    }
  }
}
    `;
export type AddBatchOriginToStockMovementMutationFn = Apollo.MutationFunction<AddBatchOriginToStockMovementMutation, AddBatchOriginToStockMovementMutationVariables>;

/**
 * __useAddBatchOriginToStockMovementMutation__
 *
 * To run a mutation, you first call `useAddBatchOriginToStockMovementMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddBatchOriginToStockMovementMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addBatchOriginToStockMovementMutation, { data, loading, error }] = useAddBatchOriginToStockMovementMutation({
 *   variables: {
 *      addBatchOriginInput: // value for 'addBatchOriginInput'
 *   },
 * });
 */
export function useAddBatchOriginToStockMovementMutation(baseOptions?: Apollo.MutationHookOptions<AddBatchOriginToStockMovementMutation, AddBatchOriginToStockMovementMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddBatchOriginToStockMovementMutation, AddBatchOriginToStockMovementMutationVariables>(AddBatchOriginToStockMovementDocument, options);
      }
export type AddBatchOriginToStockMovementMutationHookResult = ReturnType<typeof useAddBatchOriginToStockMovementMutation>;
export type AddBatchOriginToStockMovementMutationResult = Apollo.MutationResult<AddBatchOriginToStockMovementMutation>;
export type AddBatchOriginToStockMovementMutationOptions = Apollo.BaseMutationOptions<AddBatchOriginToStockMovementMutation, AddBatchOriginToStockMovementMutationVariables>;
export const RemoveBatchOriginFromStockMovementDocument = gql`
    mutation removeBatchOriginFromStockMovement($removeBatchOriginInput: RemoveBatchOriginFromStockMovementDto!) {
  removeBatchOriginFromStockMovement(
    removeBatchOriginInput: $removeBatchOriginInput
  ) {
    status
    message
    data {
      id
      isReadyToMoveStockProcess
      isProcessStarted
      isStockMoved
      stockMovementDate
      items {
        id
        stockId
        sku
        stockQty
        isReadyToMoveStockProcess
        stockBarcodes
        batchIdOrigin
        batchIdDestination
        movementOperation
        height
        length
        width
        weight
        productType
        barcodeMandatory
      }
      note
      warehouseOriginId
      warehouseDestinationId
      warehouseOrigin {
        name
      }
      warehouseDestination {
        name
      }
    }
  }
}
    `;
export type RemoveBatchOriginFromStockMovementMutationFn = Apollo.MutationFunction<RemoveBatchOriginFromStockMovementMutation, RemoveBatchOriginFromStockMovementMutationVariables>;

/**
 * __useRemoveBatchOriginFromStockMovementMutation__
 *
 * To run a mutation, you first call `useRemoveBatchOriginFromStockMovementMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRemoveBatchOriginFromStockMovementMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [removeBatchOriginFromStockMovementMutation, { data, loading, error }] = useRemoveBatchOriginFromStockMovementMutation({
 *   variables: {
 *      removeBatchOriginInput: // value for 'removeBatchOriginInput'
 *   },
 * });
 */
export function useRemoveBatchOriginFromStockMovementMutation(baseOptions?: Apollo.MutationHookOptions<RemoveBatchOriginFromStockMovementMutation, RemoveBatchOriginFromStockMovementMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RemoveBatchOriginFromStockMovementMutation, RemoveBatchOriginFromStockMovementMutationVariables>(RemoveBatchOriginFromStockMovementDocument, options);
      }
export type RemoveBatchOriginFromStockMovementMutationHookResult = ReturnType<typeof useRemoveBatchOriginFromStockMovementMutation>;
export type RemoveBatchOriginFromStockMovementMutationResult = Apollo.MutationResult<RemoveBatchOriginFromStockMovementMutation>;
export type RemoveBatchOriginFromStockMovementMutationOptions = Apollo.BaseMutationOptions<RemoveBatchOriginFromStockMovementMutation, RemoveBatchOriginFromStockMovementMutationVariables>;
export const AddStockFromStockMovementDocument = gql`
    mutation addStockFromStockMovement($stockMovementId: ID!) {
  addStockFromStockMovement(stockMovementId: $stockMovementId) {
    message
    status
    data {
      id
    }
  }
}
    `;
export type AddStockFromStockMovementMutationFn = Apollo.MutationFunction<AddStockFromStockMovementMutation, AddStockFromStockMovementMutationVariables>;

/**
 * __useAddStockFromStockMovementMutation__
 *
 * To run a mutation, you first call `useAddStockFromStockMovementMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddStockFromStockMovementMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addStockFromStockMovementMutation, { data, loading, error }] = useAddStockFromStockMovementMutation({
 *   variables: {
 *      stockMovementId: // value for 'stockMovementId'
 *   },
 * });
 */
export function useAddStockFromStockMovementMutation(baseOptions?: Apollo.MutationHookOptions<AddStockFromStockMovementMutation, AddStockFromStockMovementMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddStockFromStockMovementMutation, AddStockFromStockMovementMutationVariables>(AddStockFromStockMovementDocument, options);
      }
export type AddStockFromStockMovementMutationHookResult = ReturnType<typeof useAddStockFromStockMovementMutation>;
export type AddStockFromStockMovementMutationResult = Apollo.MutationResult<AddStockFromStockMovementMutation>;
export type AddStockFromStockMovementMutationOptions = Apollo.BaseMutationOptions<AddStockFromStockMovementMutation, AddStockFromStockMovementMutationVariables>;
export const CreateWarehouseDocument = gql`
    mutation createWarehouse($createWarehouseInput: CreateWarehouseInput!) {
  createWarehouse(createWarehouseInput: $createWarehouseInput) {
    status
    message
    data {
      id
      name
      code
      officeId
      warehouseType
      status
      createdAt
      updatedAt
    }
  }
}
    `;
export type CreateWarehouseMutationFn = Apollo.MutationFunction<CreateWarehouseMutation, CreateWarehouseMutationVariables>;

/**
 * __useCreateWarehouseMutation__
 *
 * To run a mutation, you first call `useCreateWarehouseMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateWarehouseMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createWarehouseMutation, { data, loading, error }] = useCreateWarehouseMutation({
 *   variables: {
 *      createWarehouseInput: // value for 'createWarehouseInput'
 *   },
 * });
 */
export function useCreateWarehouseMutation(baseOptions?: Apollo.MutationHookOptions<CreateWarehouseMutation, CreateWarehouseMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateWarehouseMutation, CreateWarehouseMutationVariables>(CreateWarehouseDocument, options);
      }
export type CreateWarehouseMutationHookResult = ReturnType<typeof useCreateWarehouseMutation>;
export type CreateWarehouseMutationResult = Apollo.MutationResult<CreateWarehouseMutation>;
export type CreateWarehouseMutationOptions = Apollo.BaseMutationOptions<CreateWarehouseMutation, CreateWarehouseMutationVariables>;
export const UpdateWarehouseDocument = gql`
    mutation updateWarehouse($id: ID!, $updateWarehouseInput: UpdateWarehouseInput!) {
  updateWarehouse(id: $id, updateWarehouseInput: $updateWarehouseInput) {
    status
    message
    data {
      id
      name
      code
      officeId
      warehouseType
      status
      createdAt
      updatedAt
    }
  }
}
    `;
export type UpdateWarehouseMutationFn = Apollo.MutationFunction<UpdateWarehouseMutation, UpdateWarehouseMutationVariables>;

/**
 * __useUpdateWarehouseMutation__
 *
 * To run a mutation, you first call `useUpdateWarehouseMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateWarehouseMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateWarehouseMutation, { data, loading, error }] = useUpdateWarehouseMutation({
 *   variables: {
 *      id: // value for 'id'
 *      updateWarehouseInput: // value for 'updateWarehouseInput'
 *   },
 * });
 */
export function useUpdateWarehouseMutation(baseOptions?: Apollo.MutationHookOptions<UpdateWarehouseMutation, UpdateWarehouseMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateWarehouseMutation, UpdateWarehouseMutationVariables>(UpdateWarehouseDocument, options);
      }
export type UpdateWarehouseMutationHookResult = ReturnType<typeof useUpdateWarehouseMutation>;
export type UpdateWarehouseMutationResult = Apollo.MutationResult<UpdateWarehouseMutation>;
export type UpdateWarehouseMutationOptions = Apollo.BaseMutationOptions<UpdateWarehouseMutation, UpdateWarehouseMutationVariables>;
export const AssignOutInvoiceToErpOutOrderDocument = gql`
    mutation assignOutInvoiceToErpOutOrder($input: AssignOutInvoiceInput!) {
  assignOutInvoiceToErpOutOrder(input: $input) {
    status
    message
  }
}
    `;
export type AssignOutInvoiceToErpOutOrderMutationFn = Apollo.MutationFunction<AssignOutInvoiceToErpOutOrderMutation, AssignOutInvoiceToErpOutOrderMutationVariables>;

/**
 * __useAssignOutInvoiceToErpOutOrderMutation__
 *
 * To run a mutation, you first call `useAssignOutInvoiceToErpOutOrderMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssignOutInvoiceToErpOutOrderMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assignOutInvoiceToErpOutOrderMutation, { data, loading, error }] = useAssignOutInvoiceToErpOutOrderMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useAssignOutInvoiceToErpOutOrderMutation(baseOptions?: Apollo.MutationHookOptions<AssignOutInvoiceToErpOutOrderMutation, AssignOutInvoiceToErpOutOrderMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AssignOutInvoiceToErpOutOrderMutation, AssignOutInvoiceToErpOutOrderMutationVariables>(AssignOutInvoiceToErpOutOrderDocument, options);
      }
export type AssignOutInvoiceToErpOutOrderMutationHookResult = ReturnType<typeof useAssignOutInvoiceToErpOutOrderMutation>;
export type AssignOutInvoiceToErpOutOrderMutationResult = Apollo.MutationResult<AssignOutInvoiceToErpOutOrderMutation>;
export type AssignOutInvoiceToErpOutOrderMutationOptions = Apollo.BaseMutationOptions<AssignOutInvoiceToErpOutOrderMutation, AssignOutInvoiceToErpOutOrderMutationVariables>;
export const CreateCategoryDocument = gql`
    mutation CreateCategory($createCategoryInput: CreateCategoryInput!) {
  createCategory(createCategoryInput: $createCategoryInput) {
    success
    message
    data {
      id
      name
      status
    }
  }
}
    `;
export type CreateCategoryMutationFn = Apollo.MutationFunction<CreateCategoryMutation, CreateCategoryMutationVariables>;

/**
 * __useCreateCategoryMutation__
 *
 * To run a mutation, you first call `useCreateCategoryMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateCategoryMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createCategoryMutation, { data, loading, error }] = useCreateCategoryMutation({
 *   variables: {
 *      createCategoryInput: // value for 'createCategoryInput'
 *   },
 * });
 */
export function useCreateCategoryMutation(baseOptions?: Apollo.MutationHookOptions<CreateCategoryMutation, CreateCategoryMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateCategoryMutation, CreateCategoryMutationVariables>(CreateCategoryDocument, options);
      }
export type CreateCategoryMutationHookResult = ReturnType<typeof useCreateCategoryMutation>;
export type CreateCategoryMutationResult = Apollo.MutationResult<CreateCategoryMutation>;
export type CreateCategoryMutationOptions = Apollo.BaseMutationOptions<CreateCategoryMutation, CreateCategoryMutationVariables>;
export const UpdateCategoryDocument = gql`
    mutation UpdateCategory($id: ID!, $updateCategoryInput: UpdateCategoryInput!) {
  updateCategory(id: $id, updateCategoryInput: $updateCategoryInput) {
    success
    message
    data {
      id
      name
      status
    }
  }
}
    `;
export type UpdateCategoryMutationFn = Apollo.MutationFunction<UpdateCategoryMutation, UpdateCategoryMutationVariables>;

/**
 * __useUpdateCategoryMutation__
 *
 * To run a mutation, you first call `useUpdateCategoryMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateCategoryMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateCategoryMutation, { data, loading, error }] = useUpdateCategoryMutation({
 *   variables: {
 *      id: // value for 'id'
 *      updateCategoryInput: // value for 'updateCategoryInput'
 *   },
 * });
 */
export function useUpdateCategoryMutation(baseOptions?: Apollo.MutationHookOptions<UpdateCategoryMutation, UpdateCategoryMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateCategoryMutation, UpdateCategoryMutationVariables>(UpdateCategoryDocument, options);
      }
export type UpdateCategoryMutationHookResult = ReturnType<typeof useUpdateCategoryMutation>;
export type UpdateCategoryMutationResult = Apollo.MutationResult<UpdateCategoryMutation>;
export type UpdateCategoryMutationOptions = Apollo.BaseMutationOptions<UpdateCategoryMutation, UpdateCategoryMutationVariables>;
export const DeleteCategoryDocument = gql`
    mutation DeleteCategory($id: ID!) {
  deleteCategory(id: $id) {
    success
    message
  }
}
    `;
export type DeleteCategoryMutationFn = Apollo.MutationFunction<DeleteCategoryMutation, DeleteCategoryMutationVariables>;

/**
 * __useDeleteCategoryMutation__
 *
 * To run a mutation, you first call `useDeleteCategoryMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteCategoryMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteCategoryMutation, { data, loading, error }] = useDeleteCategoryMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteCategoryMutation(baseOptions?: Apollo.MutationHookOptions<DeleteCategoryMutation, DeleteCategoryMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteCategoryMutation, DeleteCategoryMutationVariables>(DeleteCategoryDocument, options);
      }
export type DeleteCategoryMutationHookResult = ReturnType<typeof useDeleteCategoryMutation>;
export type DeleteCategoryMutationResult = Apollo.MutationResult<DeleteCategoryMutation>;
export type DeleteCategoryMutationOptions = Apollo.BaseMutationOptions<DeleteCategoryMutation, DeleteCategoryMutationVariables>;
export const AssignStockReceptionToErpInPurchaseDocument = gql`
    mutation AssignStockReceptionToErpInPurchase($input: AssignStockReceptionInput!) {
  assignStockReceptionToErpInPurchase(input: $input) {
    status
    message
    data {
      id
      externalId
      documentType
      rut
      idFolio
      socialReason
      date
      stockReceptionId
      assignedAt
      createdAt
      updatedAt
    }
  }
}
    `;
export type AssignStockReceptionToErpInPurchaseMutationFn = Apollo.MutationFunction<AssignStockReceptionToErpInPurchaseMutation, AssignStockReceptionToErpInPurchaseMutationVariables>;

/**
 * __useAssignStockReceptionToErpInPurchaseMutation__
 *
 * To run a mutation, you first call `useAssignStockReceptionToErpInPurchaseMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssignStockReceptionToErpInPurchaseMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assignStockReceptionToErpInPurchaseMutation, { data, loading, error }] = useAssignStockReceptionToErpInPurchaseMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useAssignStockReceptionToErpInPurchaseMutation(baseOptions?: Apollo.MutationHookOptions<AssignStockReceptionToErpInPurchaseMutation, AssignStockReceptionToErpInPurchaseMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AssignStockReceptionToErpInPurchaseMutation, AssignStockReceptionToErpInPurchaseMutationVariables>(AssignStockReceptionToErpInPurchaseDocument, options);
      }
export type AssignStockReceptionToErpInPurchaseMutationHookResult = ReturnType<typeof useAssignStockReceptionToErpInPurchaseMutation>;
export type AssignStockReceptionToErpInPurchaseMutationResult = Apollo.MutationResult<AssignStockReceptionToErpInPurchaseMutation>;
export type AssignStockReceptionToErpInPurchaseMutationOptions = Apollo.BaseMutationOptions<AssignStockReceptionToErpInPurchaseMutation, AssignStockReceptionToErpInPurchaseMutationVariables>;
export const CreateErpInPurchaseDocument = gql`
    mutation CreateErpInPurchase($input: GetKamePurchaseInput!) {
  createErpInPurchase(input: $input) {
    status
    message
    data {
      id
      externalId
      documentType
      rut
      idFolio
      socialReason
      date
      items {
        sku
        description
        qty
        priceUnit
        discount
        total
        unitMeasure
        unitBusiness
        discountPercentage
      }
      stockReceptionId
      assignedAt
      createdAt
      updatedAt
    }
  }
}
    `;
export type CreateErpInPurchaseMutationFn = Apollo.MutationFunction<CreateErpInPurchaseMutation, CreateErpInPurchaseMutationVariables>;

/**
 * __useCreateErpInPurchaseMutation__
 *
 * To run a mutation, you first call `useCreateErpInPurchaseMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateErpInPurchaseMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createErpInPurchaseMutation, { data, loading, error }] = useCreateErpInPurchaseMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateErpInPurchaseMutation(baseOptions?: Apollo.MutationHookOptions<CreateErpInPurchaseMutation, CreateErpInPurchaseMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateErpInPurchaseMutation, CreateErpInPurchaseMutationVariables>(CreateErpInPurchaseDocument, options);
      }
export type CreateErpInPurchaseMutationHookResult = ReturnType<typeof useCreateErpInPurchaseMutation>;
export type CreateErpInPurchaseMutationResult = Apollo.MutationResult<CreateErpInPurchaseMutation>;
export type CreateErpInPurchaseMutationOptions = Apollo.BaseMutationOptions<CreateErpInPurchaseMutation, CreateErpInPurchaseMutationVariables>;
export const LoginDocument = gql`
    query Login($email: String!, $password: String!) {
  login(email: $email, password: $password) {
    status
    message
    data
  }
}
    `;

/**
 * __useLoginQuery__
 *
 * To run a query within a React component, call `useLoginQuery` and pass it any options that fit your needs.
 * When your component renders, `useLoginQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLoginQuery({
 *   variables: {
 *      email: // value for 'email'
 *      password: // value for 'password'
 *   },
 * });
 */
export function useLoginQuery(baseOptions: Apollo.QueryHookOptions<LoginQuery, LoginQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<LoginQuery, LoginQueryVariables>(LoginDocument, options);
      }
export function useLoginLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<LoginQuery, LoginQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<LoginQuery, LoginQueryVariables>(LoginDocument, options);
        }
export type LoginQueryHookResult = ReturnType<typeof useLoginQuery>;
export type LoginLazyQueryHookResult = ReturnType<typeof useLoginLazyQuery>;
export type LoginQueryResult = Apollo.QueryResult<LoginQuery, LoginQueryVariables>;
export const GetCurrentUserDocument = gql`
    query GetCurrentUser {
  currentUser {
    status
    message
    data {
      status
      createdAt
      updatedAt
      id
      name
      lastName
      email
      phone
      lastLogin
      isRoot
      roleId
      roleInfo {
        name
        code
        pages {
          url
          page
        }
        modules {
          module
          permission
        }
        description
      }
    }
  }
}
    `;

/**
 * __useGetCurrentUserQuery__
 *
 * To run a query within a React component, call `useGetCurrentUserQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCurrentUserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCurrentUserQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetCurrentUserQuery(baseOptions?: Apollo.QueryHookOptions<GetCurrentUserQuery, GetCurrentUserQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetCurrentUserQuery, GetCurrentUserQueryVariables>(GetCurrentUserDocument, options);
      }
export function useGetCurrentUserLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetCurrentUserQuery, GetCurrentUserQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetCurrentUserQuery, GetCurrentUserQueryVariables>(GetCurrentUserDocument, options);
        }
export type GetCurrentUserQueryHookResult = ReturnType<typeof useGetCurrentUserQuery>;
export type GetCurrentUserLazyQueryHookResult = ReturnType<typeof useGetCurrentUserLazyQuery>;
export type GetCurrentUserQueryResult = Apollo.QueryResult<GetCurrentUserQuery, GetCurrentUserQueryVariables>;
export const GetUsersDocument = gql`
    query GetUsers($paginationInput: PaginationInput!) {
  getUsers(paginationInput: $paginationInput) {
    data {
      status
      createdAt
      updatedAt
      id
      name
      lastName
      email
      phone
      lastLogin
      isRoot
      roleId
      roleInfo {
        status
        createdAt
        updatedAt
        id
        name
        code
        pages {
          url
          page
        }
        modules {
          module
          permission
        }
        description
      }
    }
    totalPages
    totalRecords
    currentPage
    rows
    status
    message
  }
}
    `;

/**
 * __useGetUsersQuery__
 *
 * To run a query within a React component, call `useGetUsersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUsersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUsersQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useGetUsersQuery(baseOptions: Apollo.QueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
      }
export function useGetUsersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
        }
export type GetUsersQueryHookResult = ReturnType<typeof useGetUsersQuery>;
export type GetUsersLazyQueryHookResult = ReturnType<typeof useGetUsersLazyQuery>;
export type GetUsersQueryResult = Apollo.QueryResult<GetUsersQuery, GetUsersQueryVariables>;
export const GetRolesDocument = gql`
    query getRoles($paginationInput: PaginationInput!) {
  getRoles(paginationInput: $paginationInput) {
    status
    message
    data {
      status
      createdAt
      updatedAt
      name
      id
      code
      usersCount
      pages {
        url
        page
      }
      modules {
        module
        permission
      }
      description
    }
    totalPages
    totalRecords
    currentPage
    rows
  }
}
    `;

/**
 * __useGetRolesQuery__
 *
 * To run a query within a React component, call `useGetRolesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetRolesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetRolesQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useGetRolesQuery(baseOptions: Apollo.QueryHookOptions<GetRolesQuery, GetRolesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetRolesQuery, GetRolesQueryVariables>(GetRolesDocument, options);
      }
export function useGetRolesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetRolesQuery, GetRolesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetRolesQuery, GetRolesQueryVariables>(GetRolesDocument, options);
        }
export type GetRolesQueryHookResult = ReturnType<typeof useGetRolesQuery>;
export type GetRolesLazyQueryHookResult = ReturnType<typeof useGetRolesLazyQuery>;
export type GetRolesQueryResult = Apollo.QueryResult<GetRolesQuery, GetRolesQueryVariables>;
export const GetRoleByIdDocument = gql`
    query GetRoleById($id: ID!) {
  getRoleById(id: $id) {
    status
    message
    data {
      status
      createdAt
      updatedAt
      id
      name
      code
      usersCount
      pages {
        url
        page
      }
      modules {
        module
        permission
      }
      description
    }
  }
}
    `;

/**
 * __useGetRoleByIdQuery__
 *
 * To run a query within a React component, call `useGetRoleByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetRoleByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetRoleByIdQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetRoleByIdQuery(baseOptions: Apollo.QueryHookOptions<GetRoleByIdQuery, GetRoleByIdQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetRoleByIdQuery, GetRoleByIdQueryVariables>(GetRoleByIdDocument, options);
      }
export function useGetRoleByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetRoleByIdQuery, GetRoleByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetRoleByIdQuery, GetRoleByIdQueryVariables>(GetRoleByIdDocument, options);
        }
export type GetRoleByIdQueryHookResult = ReturnType<typeof useGetRoleByIdQuery>;
export type GetRoleByIdLazyQueryHookResult = ReturnType<typeof useGetRoleByIdLazyQuery>;
export type GetRoleByIdQueryResult = Apollo.QueryResult<GetRoleByIdQuery, GetRoleByIdQueryVariables>;
export const GetPagesDocument = gql`
    query GetPages {
  getPages {
    page
    url
    name
  }
}
    `;

/**
 * __useGetPagesQuery__
 *
 * To run a query within a React component, call `useGetPagesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPagesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPagesQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetPagesQuery(baseOptions?: Apollo.QueryHookOptions<GetPagesQuery, GetPagesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetPagesQuery, GetPagesQueryVariables>(GetPagesDocument, options);
      }
export function useGetPagesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetPagesQuery, GetPagesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetPagesQuery, GetPagesQueryVariables>(GetPagesDocument, options);
        }
export type GetPagesQueryHookResult = ReturnType<typeof useGetPagesQuery>;
export type GetPagesLazyQueryHookResult = ReturnType<typeof useGetPagesLazyQuery>;
export type GetPagesQueryResult = Apollo.QueryResult<GetPagesQuery, GetPagesQueryVariables>;
export const GetUserByIdDocument = gql`
    query GetUserById($id: ID!) {
  getUserById(id: $id) {
    status
    message
    data {
      status
      createdAt
      updatedAt
      id
      name
      lastName
      email
      phone
      lastLogin
      isRoot
      roleId
      roleInfo {
        status
        createdAt
        updatedAt
        id
        name
        code
        pages {
          url
          page
        }
        modules {
          module
          permission
        }
        description
      }
    }
  }
}
    `;

/**
 * __useGetUserByIdQuery__
 *
 * To run a query within a React component, call `useGetUserByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUserByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUserByIdQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetUserByIdQuery(baseOptions: Apollo.QueryHookOptions<GetUserByIdQuery, GetUserByIdQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetUserByIdQuery, GetUserByIdQueryVariables>(GetUserByIdDocument, options);
      }
export function useGetUserByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetUserByIdQuery, GetUserByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetUserByIdQuery, GetUserByIdQueryVariables>(GetUserByIdDocument, options);
        }
export type GetUserByIdQueryHookResult = ReturnType<typeof useGetUserByIdQuery>;
export type GetUserByIdLazyQueryHookResult = ReturnType<typeof useGetUserByIdLazyQuery>;
export type GetUserByIdQueryResult = Apollo.QueryResult<GetUserByIdQuery, GetUserByIdQueryVariables>;
export const GetProductsDocument = gql`
    query GetProducts($paginationInput: PaginationInput!) {
  getProducts(paginationInput: $paginationInput) {
    data {
      status
      createdAt
      updatedAt
      id
      category
      externalVariantId
      externalProductId
      productTitle
      description
      code
      productType
      barcodeMandatory
      height
      length
      width
      weight
      defaultBatchHeight
      defaultBatchLength
      defaultBatchWidth
      defaultBatchWeight
    }
    totalPages
    totalRecords
    currentPage
    rows
    status
    message
  }
}
    `;

/**
 * __useGetProductsQuery__
 *
 * To run a query within a React component, call `useGetProductsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProductsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProductsQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useGetProductsQuery(baseOptions: Apollo.QueryHookOptions<GetProductsQuery, GetProductsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProductsQuery, GetProductsQueryVariables>(GetProductsDocument, options);
      }
export function useGetProductsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProductsQuery, GetProductsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProductsQuery, GetProductsQueryVariables>(GetProductsDocument, options);
        }
export type GetProductsQueryHookResult = ReturnType<typeof useGetProductsQuery>;
export type GetProductsLazyQueryHookResult = ReturnType<typeof useGetProductsLazyQuery>;
export type GetProductsQueryResult = Apollo.QueryResult<GetProductsQuery, GetProductsQueryVariables>;
export const GetWarehousesDocument = gql`
    query GetWarehouses($paginationInput: PaginationInput!) {
  getWarehouses(paginationInput: $paginationInput) {
    data {
      status
      createdAt
      updatedAt
      id
      name
      code
      officeId
      warehouseType
      productCount
    }
    totalPages
    totalRecords
    currentPage
    rows
    status
    message
  }
}
    `;

/**
 * __useGetWarehousesQuery__
 *
 * To run a query within a React component, call `useGetWarehousesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetWarehousesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetWarehousesQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useGetWarehousesQuery(baseOptions: Apollo.QueryHookOptions<GetWarehousesQuery, GetWarehousesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetWarehousesQuery, GetWarehousesQueryVariables>(GetWarehousesDocument, options);
      }
export function useGetWarehousesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetWarehousesQuery, GetWarehousesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetWarehousesQuery, GetWarehousesQueryVariables>(GetWarehousesDocument, options);
        }
export type GetWarehousesQueryHookResult = ReturnType<typeof useGetWarehousesQuery>;
export type GetWarehousesLazyQueryHookResult = ReturnType<typeof useGetWarehousesLazyQuery>;
export type GetWarehousesQueryResult = Apollo.QueryResult<GetWarehousesQuery, GetWarehousesQueryVariables>;
export const GetWarehouseByIdDocument = gql`
    query GetWarehouseById($id: ID!) {
  getWarehouseById(id: $id) {
    data {
      status
      createdAt
      updatedAt
      id
      name
      code
      officeId
      warehouseType
      productCount
    }
    status
    message
  }
}
    `;

/**
 * __useGetWarehouseByIdQuery__
 *
 * To run a query within a React component, call `useGetWarehouseByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetWarehouseByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetWarehouseByIdQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetWarehouseByIdQuery(baseOptions: Apollo.QueryHookOptions<GetWarehouseByIdQuery, GetWarehouseByIdQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetWarehouseByIdQuery, GetWarehouseByIdQueryVariables>(GetWarehouseByIdDocument, options);
      }
export function useGetWarehouseByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetWarehouseByIdQuery, GetWarehouseByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetWarehouseByIdQuery, GetWarehouseByIdQueryVariables>(GetWarehouseByIdDocument, options);
        }
export type GetWarehouseByIdQueryHookResult = ReturnType<typeof useGetWarehouseByIdQuery>;
export type GetWarehouseByIdLazyQueryHookResult = ReturnType<typeof useGetWarehouseByIdLazyQuery>;
export type GetWarehouseByIdQueryResult = Apollo.QueryResult<GetWarehouseByIdQuery, GetWarehouseByIdQueryVariables>;
export const GetStocksDocument = gql`
    query GetStocks($getStockInput: GetStocksInput!) {
  getStocks(getStockInput: $getStockInput) {
    data {
      status
      createdAt
      updatedAt
      id
      code
      alertStock
      qty
      warehouseId
      variantId
      externalQuantityReserved
      externalQuantityAvailable
      externalQuantityLastUpdated
      sku
      stockBarCodes
      batches {
        id
        batchBarcode
        stockQty
        stockBarCodes
        height
        length
        width
        weight
        createdAt
      }
      productType
      barcodeMandatory
      productInfo {
        productTitle
        height
        length
        width
        weight
        defaultBatchHeight
        defaultBatchLength
        defaultBatchWidth
        defaultBatchWeight
      }
    }
    totalPages
    totalRecords
    currentPage
    rows
    status
    message
  }
}
    `;

/**
 * __useGetStocksQuery__
 *
 * To run a query within a React component, call `useGetStocksQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStocksQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStocksQuery({
 *   variables: {
 *      getStockInput: // value for 'getStockInput'
 *   },
 * });
 */
export function useGetStocksQuery(baseOptions: Apollo.QueryHookOptions<GetStocksQuery, GetStocksQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStocksQuery, GetStocksQueryVariables>(GetStocksDocument, options);
      }
export function useGetStocksLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStocksQuery, GetStocksQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStocksQuery, GetStocksQueryVariables>(GetStocksDocument, options);
        }
export type GetStocksQueryHookResult = ReturnType<typeof useGetStocksQuery>;
export type GetStocksLazyQueryHookResult = ReturnType<typeof useGetStocksLazyQuery>;
export type GetStocksQueryResult = Apollo.QueryResult<GetStocksQuery, GetStocksQueryVariables>;
export const GetOutInvoicesDocument = gql`
    query GetOutInvoices($getOutInvoicesInput: PaginationInput!) {
  getOutInvoices(getOutInvoicesInput: $getOutInvoicesInput) {
    data {
      externalId
      status
      createdAt
      updatedAt
      id
      note
      isReadyToDiscountProcess
      isProcessStarted
      isStockDiscounted
      stockDiscountedDate
      items {
        stockId
        sku
        stockQty
        isReadyToDiscountProcess
        stockBarcodes
        batchId
        height
        length
        width
        weight
        productType
        barcodeMandatory
        movementType
      }
      warehouseId
      warehouse {
        name
      }
    }
    totalPages
    totalRecords
    currentPage
    rows
    status
    message
  }
}
    `;

/**
 * __useGetOutInvoicesQuery__
 *
 * To run a query within a React component, call `useGetOutInvoicesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetOutInvoicesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetOutInvoicesQuery({
 *   variables: {
 *      getOutInvoicesInput: // value for 'getOutInvoicesInput'
 *   },
 * });
 */
export function useGetOutInvoicesQuery(baseOptions: Apollo.QueryHookOptions<GetOutInvoicesQuery, GetOutInvoicesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetOutInvoicesQuery, GetOutInvoicesQueryVariables>(GetOutInvoicesDocument, options);
      }
export function useGetOutInvoicesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetOutInvoicesQuery, GetOutInvoicesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetOutInvoicesQuery, GetOutInvoicesQueryVariables>(GetOutInvoicesDocument, options);
        }
export type GetOutInvoicesQueryHookResult = ReturnType<typeof useGetOutInvoicesQuery>;
export type GetOutInvoicesLazyQueryHookResult = ReturnType<typeof useGetOutInvoicesLazyQuery>;
export type GetOutInvoicesQueryResult = Apollo.QueryResult<GetOutInvoicesQuery, GetOutInvoicesQueryVariables>;
export const GetOutInvoiceByIdDocument = gql`
    query GetOutInvoiceById($id: ID!) {
  getOutInvoiceById(id: $id) {
    data {
      status
      externalId
      createdAt
      updatedAt
      id
      isReadyToDiscountProcess
      isProcessStarted
      isStockDiscounted
      stockDiscountedDate
      items {
        id
        stockId
        sku
        stockQty
        isReadyToDiscountProcess
        stockBarcodes
        batchId
        height
        length
        width
        weight
        productType
        movementType
        barcodeMandatory
      }
      note
      warehouseId
      warehouse {
        name
      }
    }
    status
    message
  }
}
    `;

/**
 * __useGetOutInvoiceByIdQuery__
 *
 * To run a query within a React component, call `useGetOutInvoiceByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetOutInvoiceByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetOutInvoiceByIdQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetOutInvoiceByIdQuery(baseOptions: Apollo.QueryHookOptions<GetOutInvoiceByIdQuery, GetOutInvoiceByIdQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetOutInvoiceByIdQuery, GetOutInvoiceByIdQueryVariables>(GetOutInvoiceByIdDocument, options);
      }
export function useGetOutInvoiceByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetOutInvoiceByIdQuery, GetOutInvoiceByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetOutInvoiceByIdQuery, GetOutInvoiceByIdQueryVariables>(GetOutInvoiceByIdDocument, options);
        }
export type GetOutInvoiceByIdQueryHookResult = ReturnType<typeof useGetOutInvoiceByIdQuery>;
export type GetOutInvoiceByIdLazyQueryHookResult = ReturnType<typeof useGetOutInvoiceByIdLazyQuery>;
export type GetOutInvoiceByIdQueryResult = Apollo.QueryResult<GetOutInvoiceByIdQuery, GetOutInvoiceByIdQueryVariables>;
export const GetStockByIdDocument = gql`
    query GetStockById($getStockByIdId: ID!) {
  getStockById(id: $getStockByIdId) {
    data {
      status
      createdAt
      updatedAt
      id
      alertStock
      code
      qty
      warehouseId
      variantId
      externalQuantityReserved
      externalQuantityAvailable
      externalQuantityLastUpdated
      stockBarCodes
      sku
      batches {
        id
        batchBarcode
        stockQty
        stockBarCodes
        height
        length
        width
        weight
        createdAt
      }
      productType
      barcodeMandatory
      productInfo {
        productTitle
      }
    }
    status
    message
  }
}
    `;

/**
 * __useGetStockByIdQuery__
 *
 * To run a query within a React component, call `useGetStockByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStockByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStockByIdQuery({
 *   variables: {
 *      getStockByIdId: // value for 'getStockByIdId'
 *   },
 * });
 */
export function useGetStockByIdQuery(baseOptions: Apollo.QueryHookOptions<GetStockByIdQuery, GetStockByIdQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStockByIdQuery, GetStockByIdQueryVariables>(GetStockByIdDocument, options);
      }
export function useGetStockByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStockByIdQuery, GetStockByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStockByIdQuery, GetStockByIdQueryVariables>(GetStockByIdDocument, options);
        }
export type GetStockByIdQueryHookResult = ReturnType<typeof useGetStockByIdQuery>;
export type GetStockByIdLazyQueryHookResult = ReturnType<typeof useGetStockByIdLazyQuery>;
export type GetStockByIdQueryResult = Apollo.QueryResult<GetStockByIdQuery, GetStockByIdQueryVariables>;
export const GetStocksByBarcodeDocument = gql`
    query GetStocksByBarcode($barcode: String!, $warehouseId: ID) {
  getStocksByBarcode(barcode: $barcode, warehouseId: $warehouseId) {
    data {
      status
      createdAt
      updatedAt
      id
      alertStock
      code
      qty
      warehouseId
      variantId
      externalQuantityReserved
      externalQuantityAvailable
      externalQuantityLastUpdated
      stockBarCodes
      sku
      batches {
        id
        batchBarcode
        stockQty
        stockBarCodes
        height
        length
        width
        weight
        createdAt
      }
      productType
      barcodeMandatory
    }
    status
    message
  }
}
    `;

/**
 * __useGetStocksByBarcodeQuery__
 *
 * To run a query within a React component, call `useGetStocksByBarcodeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStocksByBarcodeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStocksByBarcodeQuery({
 *   variables: {
 *      barcode: // value for 'barcode'
 *      warehouseId: // value for 'warehouseId'
 *   },
 * });
 */
export function useGetStocksByBarcodeQuery(baseOptions: Apollo.QueryHookOptions<GetStocksByBarcodeQuery, GetStocksByBarcodeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStocksByBarcodeQuery, GetStocksByBarcodeQueryVariables>(GetStocksByBarcodeDocument, options);
      }
export function useGetStocksByBarcodeLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStocksByBarcodeQuery, GetStocksByBarcodeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStocksByBarcodeQuery, GetStocksByBarcodeQueryVariables>(GetStocksByBarcodeDocument, options);
        }
export type GetStocksByBarcodeQueryHookResult = ReturnType<typeof useGetStocksByBarcodeQuery>;
export type GetStocksByBarcodeLazyQueryHookResult = ReturnType<typeof useGetStocksByBarcodeLazyQuery>;
export type GetStocksByBarcodeQueryResult = Apollo.QueryResult<GetStocksByBarcodeQuery, GetStocksByBarcodeQueryVariables>;
export const GetStocksHistoryDocument = gql`
    query GetStocksHistory($getStocksHistoryInput: GetStocksHistoryInput!) {
  getStocksHistory(getStocksHistoryInput: $getStocksHistoryInput) {
    data {
      status
      createdAt
      updatedAt
      id
      qtyMovment
      action
      qtyBefore
      qtyAfter
      barCodes
      barCodesBefore
      barCodesAfter
      invoiceId
      productType
      warehouseOriginId
      batchsBefore
      batchsAfter
    }
    totalPages
    totalRecords
    currentPage
    rows
    status
    message
  }
}
    `;

/**
 * __useGetStocksHistoryQuery__
 *
 * To run a query within a React component, call `useGetStocksHistoryQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStocksHistoryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStocksHistoryQuery({
 *   variables: {
 *      getStocksHistoryInput: // value for 'getStocksHistoryInput'
 *   },
 * });
 */
export function useGetStocksHistoryQuery(baseOptions: Apollo.QueryHookOptions<GetStocksHistoryQuery, GetStocksHistoryQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStocksHistoryQuery, GetStocksHistoryQueryVariables>(GetStocksHistoryDocument, options);
      }
export function useGetStocksHistoryLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStocksHistoryQuery, GetStocksHistoryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStocksHistoryQuery, GetStocksHistoryQueryVariables>(GetStocksHistoryDocument, options);
        }
export type GetStocksHistoryQueryHookResult = ReturnType<typeof useGetStocksHistoryQuery>;
export type GetStocksHistoryLazyQueryHookResult = ReturnType<typeof useGetStocksHistoryLazyQuery>;
export type GetStocksHistoryQueryResult = Apollo.QueryResult<GetStocksHistoryQuery, GetStocksHistoryQueryVariables>;
export const GetStockHistoryByIdDocument = gql`
    query GetStockHistoryById($stockId: ID!) {
  getStockHistoryById(id: $stockId) {
    data {
      status
      createdAt
      updatedAt
      id
      qtyMovment
      action
      qtyBefore
      qtyAfter
      barCodes
      barCodesBefore
      barCodesAfter
      invoiceId
      productType
      warehouseOriginId
      batchsBefore
      batchsAfter
    }
    status
    message
  }
}
    `;

/**
 * __useGetStockHistoryByIdQuery__
 *
 * To run a query within a React component, call `useGetStockHistoryByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStockHistoryByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStockHistoryByIdQuery({
 *   variables: {
 *      stockId: // value for 'stockId'
 *   },
 * });
 */
export function useGetStockHistoryByIdQuery(baseOptions: Apollo.QueryHookOptions<GetStockHistoryByIdQuery, GetStockHistoryByIdQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStockHistoryByIdQuery, GetStockHistoryByIdQueryVariables>(GetStockHistoryByIdDocument, options);
      }
export function useGetStockHistoryByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStockHistoryByIdQuery, GetStockHistoryByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStockHistoryByIdQuery, GetStockHistoryByIdQueryVariables>(GetStockHistoryByIdDocument, options);
        }
export type GetStockHistoryByIdQueryHookResult = ReturnType<typeof useGetStockHistoryByIdQuery>;
export type GetStockHistoryByIdLazyQueryHookResult = ReturnType<typeof useGetStockHistoryByIdLazyQuery>;
export type GetStockHistoryByIdQueryResult = Apollo.QueryResult<GetStockHistoryByIdQuery, GetStockHistoryByIdQueryVariables>;
export const GetStockMovementsDocument = gql`
    query GetStockMovements($getStockMovementsInput: PaginationInput!) {
  getStockMovements(getStockMovementsInput: $getStockMovementsInput) {
    data {
      status
      createdAt
      updatedAt
      id
      isReadyToMoveStockProcess
      isProcessStarted
      isStockMoved
      stockMovementDate
      items {
        stockId
        sku
        stockQty
        isReadyToMoveStockProcess
        stockBarcodes
        batchIdOrigin
        batchIdDestination
        movementOperation
      }
      note
      warehouseOriginId
      warehouseDestinationId
      warehouseOrigin {
        name
      }
      warehouseDestination {
        name
      }
    }
    totalPages
    totalRecords
    currentPage
    rows
    status
    message
  }
}
    `;

/**
 * __useGetStockMovementsQuery__
 *
 * To run a query within a React component, call `useGetStockMovementsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStockMovementsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStockMovementsQuery({
 *   variables: {
 *      getStockMovementsInput: // value for 'getStockMovementsInput'
 *   },
 * });
 */
export function useGetStockMovementsQuery(baseOptions: Apollo.QueryHookOptions<GetStockMovementsQuery, GetStockMovementsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStockMovementsQuery, GetStockMovementsQueryVariables>(GetStockMovementsDocument, options);
      }
export function useGetStockMovementsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStockMovementsQuery, GetStockMovementsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStockMovementsQuery, GetStockMovementsQueryVariables>(GetStockMovementsDocument, options);
        }
export type GetStockMovementsQueryHookResult = ReturnType<typeof useGetStockMovementsQuery>;
export type GetStockMovementsLazyQueryHookResult = ReturnType<typeof useGetStockMovementsLazyQuery>;
export type GetStockMovementsQueryResult = Apollo.QueryResult<GetStockMovementsQuery, GetStockMovementsQueryVariables>;
export const GetStockReceptionsDocument = gql`
    query GetStockReceptions($getStockReceptionsInput: PaginationInput!) {
  getStockReceptions(getStockReceptionsInput: $getStockReceptionsInput) {
    data {
      status
      createdAt
      updatedAt
      id
      isReadyToAddToStockProcess
      externalId
      isProcessStarted
      isStockAdded
      stockAddedDate
      items {
        stockId
        sku
        stockQty
        isReadyToAddedProcess
        stockBarcodes
        batchBarcode
        height
        length
        width
        weight
        productType
      }
      invoiceNumber
      note
      warehouseId
      warehouse {
        name
      }
    }
    totalPages
    totalRecords
    currentPage
    rows
    status
    message
  }
}
    `;

/**
 * __useGetStockReceptionsQuery__
 *
 * To run a query within a React component, call `useGetStockReceptionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStockReceptionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStockReceptionsQuery({
 *   variables: {
 *      getStockReceptionsInput: // value for 'getStockReceptionsInput'
 *   },
 * });
 */
export function useGetStockReceptionsQuery(baseOptions: Apollo.QueryHookOptions<GetStockReceptionsQuery, GetStockReceptionsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStockReceptionsQuery, GetStockReceptionsQueryVariables>(GetStockReceptionsDocument, options);
      }
export function useGetStockReceptionsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStockReceptionsQuery, GetStockReceptionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStockReceptionsQuery, GetStockReceptionsQueryVariables>(GetStockReceptionsDocument, options);
        }
export type GetStockReceptionsQueryHookResult = ReturnType<typeof useGetStockReceptionsQuery>;
export type GetStockReceptionsLazyQueryHookResult = ReturnType<typeof useGetStockReceptionsLazyQuery>;
export type GetStockReceptionsQueryResult = Apollo.QueryResult<GetStockReceptionsQuery, GetStockReceptionsQueryVariables>;
export const GetStockReceptionByIdDocument = gql`
    query GetStockReceptionById($id: ID!) {
  getStockReceptionById(id: $id) {
    data {
      status
      createdAt
      updatedAt
      id
      isReadyToAddToStockProcess
      isProcessStarted
      isStockAdded
      stockAddedDate
      items {
        id
        stockId
        sku
        stockQty
        isReadyToAddedProcess
        stockBarcodes
        batchBarcode
        productType
        weight
        height
        length
        width
      }
      invoiceNumber
      note
      warehouseId
      warehouse {
        name
      }
    }
    status
    message
  }
}
    `;

/**
 * __useGetStockReceptionByIdQuery__
 *
 * To run a query within a React component, call `useGetStockReceptionByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStockReceptionByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStockReceptionByIdQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetStockReceptionByIdQuery(baseOptions: Apollo.QueryHookOptions<GetStockReceptionByIdQuery, GetStockReceptionByIdQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStockReceptionByIdQuery, GetStockReceptionByIdQueryVariables>(GetStockReceptionByIdDocument, options);
      }
export function useGetStockReceptionByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStockReceptionByIdQuery, GetStockReceptionByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStockReceptionByIdQuery, GetStockReceptionByIdQueryVariables>(GetStockReceptionByIdDocument, options);
        }
export type GetStockReceptionByIdQueryHookResult = ReturnType<typeof useGetStockReceptionByIdQuery>;
export type GetStockReceptionByIdLazyQueryHookResult = ReturnType<typeof useGetStockReceptionByIdLazyQuery>;
export type GetStockReceptionByIdQueryResult = Apollo.QueryResult<GetStockReceptionByIdQuery, GetStockReceptionByIdQueryVariables>;
export const GetStockMovementByIdDocument = gql`
    query GetStockMovementById($id: ID!) {
  getStockMovementById(id: $id) {
    data {
      status
      createdAt
      updatedAt
      id
      isReadyToMoveStockProcess
      isProcessStarted
      isStockMoved
      stockMovementDate
      items {
        id
        stockId
        sku
        stockQty
        isReadyToMoveStockProcess
        stockBarcodes
        batchIdOrigin
        batchIdDestination
        movementOperation
        height
        length
        width
        weight
        productType
        barcodeMandatory
      }
      note
      warehouseOriginId
      warehouseDestinationId
      warehouseOrigin {
        name
      }
      warehouseDestination {
        name
      }
    }
    status
    message
  }
}
    `;

/**
 * __useGetStockMovementByIdQuery__
 *
 * To run a query within a React component, call `useGetStockMovementByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStockMovementByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStockMovementByIdQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetStockMovementByIdQuery(baseOptions: Apollo.QueryHookOptions<GetStockMovementByIdQuery, GetStockMovementByIdQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStockMovementByIdQuery, GetStockMovementByIdQueryVariables>(GetStockMovementByIdDocument, options);
      }
export function useGetStockMovementByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStockMovementByIdQuery, GetStockMovementByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStockMovementByIdQuery, GetStockMovementByIdQueryVariables>(GetStockMovementByIdDocument, options);
        }
export type GetStockMovementByIdQueryHookResult = ReturnType<typeof useGetStockMovementByIdQuery>;
export type GetStockMovementByIdLazyQueryHookResult = ReturnType<typeof useGetStockMovementByIdLazyQuery>;
export type GetStockMovementByIdQueryResult = Apollo.QueryResult<GetStockMovementByIdQuery, GetStockMovementByIdQueryVariables>;
export const GetStockMovementStatisticsDocument = gql`
    query GetStockMovementStatistics {
  getStockMovementStatistics {
    data {
      totalMovements
      completedMovements
      pendingMovements
      inProgressMovements
      movementsByWarehouse {
        warehouseName
        count
        completed
        pending
      }
      movementsByMonth {
        month
        count
        completed
      }
      totalItemsMoved
      averageItemsPerMovement
    }
    status
    message
  }
}
    `;

/**
 * __useGetStockMovementStatisticsQuery__
 *
 * To run a query within a React component, call `useGetStockMovementStatisticsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStockMovementStatisticsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStockMovementStatisticsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetStockMovementStatisticsQuery(baseOptions?: Apollo.QueryHookOptions<GetStockMovementStatisticsQuery, GetStockMovementStatisticsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStockMovementStatisticsQuery, GetStockMovementStatisticsQueryVariables>(GetStockMovementStatisticsDocument, options);
      }
export function useGetStockMovementStatisticsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStockMovementStatisticsQuery, GetStockMovementStatisticsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStockMovementStatisticsQuery, GetStockMovementStatisticsQueryVariables>(GetStockMovementStatisticsDocument, options);
        }
export type GetStockMovementStatisticsQueryHookResult = ReturnType<typeof useGetStockMovementStatisticsQuery>;
export type GetStockMovementStatisticsLazyQueryHookResult = ReturnType<typeof useGetStockMovementStatisticsLazyQuery>;
export type GetStockMovementStatisticsQueryResult = Apollo.QueryResult<GetStockMovementStatisticsQuery, GetStockMovementStatisticsQueryVariables>;
export const GetErpOutOrdersDocument = gql`
    query GetErpOutOrders($input: GetErpOutOrdersInput!) {
  getErpOutOrders(input: $input) {
    data {
      id
      externalId
      documentType
      rut
      idFolio
      socialReason
      date
      items {
        sku
        description
        qty
        priceUnit
        discount
        total
        unitMeasure
        unitBusiness
        discountPercentage
      }
      externalWarehouse
      outInvoiceId
      assignedAt
      createdAt
      updatedAt
    }
    totalPages
    totalRecords
    currentPage
    rows
    status
    message
  }
}
    `;

/**
 * __useGetErpOutOrdersQuery__
 *
 * To run a query within a React component, call `useGetErpOutOrdersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetErpOutOrdersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetErpOutOrdersQuery({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useGetErpOutOrdersQuery(baseOptions: Apollo.QueryHookOptions<GetErpOutOrdersQuery, GetErpOutOrdersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetErpOutOrdersQuery, GetErpOutOrdersQueryVariables>(GetErpOutOrdersDocument, options);
      }
export function useGetErpOutOrdersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetErpOutOrdersQuery, GetErpOutOrdersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetErpOutOrdersQuery, GetErpOutOrdersQueryVariables>(GetErpOutOrdersDocument, options);
        }
export type GetErpOutOrdersQueryHookResult = ReturnType<typeof useGetErpOutOrdersQuery>;
export type GetErpOutOrdersLazyQueryHookResult = ReturnType<typeof useGetErpOutOrdersLazyQuery>;
export type GetErpOutOrdersQueryResult = Apollo.QueryResult<GetErpOutOrdersQuery, GetErpOutOrdersQueryVariables>;
export const GetErpOutOrderByIdDocument = gql`
    query getErpOutOrderById($id: ID!) {
  getErpOutOrderById(id: $id) {
    data {
      id
      externalId
      documentType
      rut
      idFolio
      socialReason
      date
      items {
        sku
        description
        qty
        priceUnit
        discount
        total
        unitMeasure
        unitBusiness
        discountPercentage
      }
      externalWarehouse
      outInvoiceId
      assignedAt
      createdAt
      updatedAt
    }
    status
    message
  }
}
    `;

/**
 * __useGetErpOutOrderByIdQuery__
 *
 * To run a query within a React component, call `useGetErpOutOrderByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetErpOutOrderByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetErpOutOrderByIdQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetErpOutOrderByIdQuery(baseOptions: Apollo.QueryHookOptions<GetErpOutOrderByIdQuery, GetErpOutOrderByIdQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetErpOutOrderByIdQuery, GetErpOutOrderByIdQueryVariables>(GetErpOutOrderByIdDocument, options);
      }
export function useGetErpOutOrderByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetErpOutOrderByIdQuery, GetErpOutOrderByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetErpOutOrderByIdQuery, GetErpOutOrderByIdQueryVariables>(GetErpOutOrderByIdDocument, options);
        }
export type GetErpOutOrderByIdQueryHookResult = ReturnType<typeof useGetErpOutOrderByIdQuery>;
export type GetErpOutOrderByIdLazyQueryHookResult = ReturnType<typeof useGetErpOutOrderByIdLazyQuery>;
export type GetErpOutOrderByIdQueryResult = Apollo.QueryResult<GetErpOutOrderByIdQuery, GetErpOutOrderByIdQueryVariables>;
export const GetCategoriesDocument = gql`
    query GetCategories($paginationInput: PaginationInput!) {
  getCategories(paginationInput: $paginationInput) {
    success
    message
    data {
      id
      name
      status
      createdAt
      updatedAt
    }
    currentPage
    totalPages
    rows
    total
  }
}
    `;

/**
 * __useGetCategoriesQuery__
 *
 * To run a query within a React component, call `useGetCategoriesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCategoriesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCategoriesQuery({
 *   variables: {
 *      paginationInput: // value for 'paginationInput'
 *   },
 * });
 */
export function useGetCategoriesQuery(baseOptions: Apollo.QueryHookOptions<GetCategoriesQuery, GetCategoriesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetCategoriesQuery, GetCategoriesQueryVariables>(GetCategoriesDocument, options);
      }
export function useGetCategoriesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetCategoriesQuery, GetCategoriesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetCategoriesQuery, GetCategoriesQueryVariables>(GetCategoriesDocument, options);
        }
export type GetCategoriesQueryHookResult = ReturnType<typeof useGetCategoriesQuery>;
export type GetCategoriesLazyQueryHookResult = ReturnType<typeof useGetCategoriesLazyQuery>;
export type GetCategoriesQueryResult = Apollo.QueryResult<GetCategoriesQuery, GetCategoriesQueryVariables>;
export const GetAllCategoriesDocument = gql`
    query GetAllCategories {
  getAllCategories {
    success
    message
    data {
      id
      name
      status
    }
  }
}
    `;

/**
 * __useGetAllCategoriesQuery__
 *
 * To run a query within a React component, call `useGetAllCategoriesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAllCategoriesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAllCategoriesQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetAllCategoriesQuery(baseOptions?: Apollo.QueryHookOptions<GetAllCategoriesQuery, GetAllCategoriesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetAllCategoriesQuery, GetAllCategoriesQueryVariables>(GetAllCategoriesDocument, options);
      }
export function useGetAllCategoriesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetAllCategoriesQuery, GetAllCategoriesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetAllCategoriesQuery, GetAllCategoriesQueryVariables>(GetAllCategoriesDocument, options);
        }
export type GetAllCategoriesQueryHookResult = ReturnType<typeof useGetAllCategoriesQuery>;
export type GetAllCategoriesLazyQueryHookResult = ReturnType<typeof useGetAllCategoriesLazyQuery>;
export type GetAllCategoriesQueryResult = Apollo.QueryResult<GetAllCategoriesQuery, GetAllCategoriesQueryVariables>;
export const GetKameSaleDocument = gql`
    query GetKameSale($input: GetKameSaleInput!) {
  getKameSale(input: $input) {
    status
    message
    data {
      IdVenta
      Documento
      Rut
      Sucursal
      TipoDocumento
      Folio
      RznSocial
      Giro
      Direccion
      Ciudad
      Comuna
      Telefono
      Email
      Fecha
      FormaPago
      Descuento
      Total
      Bodega
      Vendedor
      Contacto
      ListaPrecio
    }
  }
}
    `;

/**
 * __useGetKameSaleQuery__
 *
 * To run a query within a React component, call `useGetKameSaleQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetKameSaleQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetKameSaleQuery({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useGetKameSaleQuery(baseOptions: Apollo.QueryHookOptions<GetKameSaleQuery, GetKameSaleQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetKameSaleQuery, GetKameSaleQueryVariables>(GetKameSaleDocument, options);
      }
export function useGetKameSaleLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetKameSaleQuery, GetKameSaleQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetKameSaleQuery, GetKameSaleQueryVariables>(GetKameSaleDocument, options);
        }
export type GetKameSaleQueryHookResult = ReturnType<typeof useGetKameSaleQuery>;
export type GetKameSaleLazyQueryHookResult = ReturnType<typeof useGetKameSaleLazyQuery>;
export type GetKameSaleQueryResult = Apollo.QueryResult<GetKameSaleQuery, GetKameSaleQueryVariables>;
export const CreateErpOutOrderDocument = gql`
    mutation CreateErpOutOrder($input: GetKameSaleInput!) {
  createErpOutOrder(input: $input) {
    status
    message
    data {
      id
      externalId
      documentType
      rut
      idFolio
      socialReason
      date
      items {
        sku
        description
        qty
        priceUnit
        discount
        total
        unitMeasure
        unitBusiness
        discountPercentage
      }
      externalWarehouse
      outInvoiceId
      assignedAt
      createdAt
      updatedAt
    }
  }
}
    `;
export type CreateErpOutOrderMutationFn = Apollo.MutationFunction<CreateErpOutOrderMutation, CreateErpOutOrderMutationVariables>;

/**
 * __useCreateErpOutOrderMutation__
 *
 * To run a mutation, you first call `useCreateErpOutOrderMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateErpOutOrderMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createErpOutOrderMutation, { data, loading, error }] = useCreateErpOutOrderMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateErpOutOrderMutation(baseOptions?: Apollo.MutationHookOptions<CreateErpOutOrderMutation, CreateErpOutOrderMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateErpOutOrderMutation, CreateErpOutOrderMutationVariables>(CreateErpOutOrderDocument, options);
      }
export type CreateErpOutOrderMutationHookResult = ReturnType<typeof useCreateErpOutOrderMutation>;
export type CreateErpOutOrderMutationResult = Apollo.MutationResult<CreateErpOutOrderMutation>;
export type CreateErpOutOrderMutationOptions = Apollo.BaseMutationOptions<CreateErpOutOrderMutation, CreateErpOutOrderMutationVariables>;
export const GetErpInPurchaseOrdersDocument = gql`
    query GetErpInPurchaseOrders($input: GetErpInPurchaseOrdersInput!) {
  getErpInPurchaseOrders(input: $input) {
    data {
      id
      externalId
      documentType
      rut
      idFolio
      socialReason
      date
      items {
        sku
        description
        qty
        priceUnit
        discount
        total
        unitMeasure
        unitBusiness
        discountPercentage
      }
      stockReceptionId
      assignedAt
      createdAt
      updatedAt
    }
    totalPages
    totalRecords
    currentPage
    rows
    status
    message
  }
}
    `;

/**
 * __useGetErpInPurchaseOrdersQuery__
 *
 * To run a query within a React component, call `useGetErpInPurchaseOrdersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetErpInPurchaseOrdersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetErpInPurchaseOrdersQuery({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useGetErpInPurchaseOrdersQuery(baseOptions: Apollo.QueryHookOptions<GetErpInPurchaseOrdersQuery, GetErpInPurchaseOrdersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetErpInPurchaseOrdersQuery, GetErpInPurchaseOrdersQueryVariables>(GetErpInPurchaseOrdersDocument, options);
      }
export function useGetErpInPurchaseOrdersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetErpInPurchaseOrdersQuery, GetErpInPurchaseOrdersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetErpInPurchaseOrdersQuery, GetErpInPurchaseOrdersQueryVariables>(GetErpInPurchaseOrdersDocument, options);
        }
export type GetErpInPurchaseOrdersQueryHookResult = ReturnType<typeof useGetErpInPurchaseOrdersQuery>;
export type GetErpInPurchaseOrdersLazyQueryHookResult = ReturnType<typeof useGetErpInPurchaseOrdersLazyQuery>;
export type GetErpInPurchaseOrdersQueryResult = Apollo.QueryResult<GetErpInPurchaseOrdersQuery, GetErpInPurchaseOrdersQueryVariables>;
export const GetErpInPurchaseByIdDocument = gql`
    query GetErpInPurchaseById($id: ID!) {
  getErpInPurchaseById(id: $id) {
    data {
      id
      externalId
      documentType
      rut
      idFolio
      socialReason
      date
      items {
        sku
        description
        qty
        priceUnit
        discount
        total
        unitMeasure
        unitBusiness
        discountPercentage
      }
      stockReceptionId
      assignedAt
      createdAt
      updatedAt
    }
    status
    message
  }
}
    `;

/**
 * __useGetErpInPurchaseByIdQuery__
 *
 * To run a query within a React component, call `useGetErpInPurchaseByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetErpInPurchaseByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetErpInPurchaseByIdQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetErpInPurchaseByIdQuery(baseOptions: Apollo.QueryHookOptions<GetErpInPurchaseByIdQuery, GetErpInPurchaseByIdQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetErpInPurchaseByIdQuery, GetErpInPurchaseByIdQueryVariables>(GetErpInPurchaseByIdDocument, options);
      }
export function useGetErpInPurchaseByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetErpInPurchaseByIdQuery, GetErpInPurchaseByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetErpInPurchaseByIdQuery, GetErpInPurchaseByIdQueryVariables>(GetErpInPurchaseByIdDocument, options);
        }
export type GetErpInPurchaseByIdQueryHookResult = ReturnType<typeof useGetErpInPurchaseByIdQuery>;
export type GetErpInPurchaseByIdLazyQueryHookResult = ReturnType<typeof useGetErpInPurchaseByIdLazyQuery>;
export type GetErpInPurchaseByIdQueryResult = Apollo.QueryResult<GetErpInPurchaseByIdQuery, GetErpInPurchaseByIdQueryVariables>;
export const GetKamePurchaseDocument = gql`
    query GetKamePurchase($input: GetKamePurchaseInput!) {
  getKamePurchase(input: $input) {
    data {
      IdOrdenCompra
      Usuario
      Documento
      Rut
      Sucursal
      TipoDocumento
      Folio
      RznSocial
      Giro
      Direccion
      Ciudad
      Comuna
      Telefono
      Email
      Fecha
      Comentario
      FormaPago
      Afecto
      Exento
      Descuento
      TipoImpto1
      ValorImpto1
      Total
      IvanoRecuperable
      Bodega
      EsInventariable
      Vendedor
      CuentaEmpresaCliente
      Recargo
      DocumentoTipoCompra
      PorcDescuento
      PorcRecargo
      Contacto
      ListaPrecio
      FechaRecepcion
      FormaCredito
      FichaDireccion
      UsaFormatoAgenteAduana
      OtraMoneda
    }
    status
    message
  }
}
    `;

/**
 * __useGetKamePurchaseQuery__
 *
 * To run a query within a React component, call `useGetKamePurchaseQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetKamePurchaseQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetKamePurchaseQuery({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useGetKamePurchaseQuery(baseOptions: Apollo.QueryHookOptions<GetKamePurchaseQuery, GetKamePurchaseQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetKamePurchaseQuery, GetKamePurchaseQueryVariables>(GetKamePurchaseDocument, options);
      }
export function useGetKamePurchaseLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetKamePurchaseQuery, GetKamePurchaseQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetKamePurchaseQuery, GetKamePurchaseQueryVariables>(GetKamePurchaseDocument, options);
        }
export type GetKamePurchaseQueryHookResult = ReturnType<typeof useGetKamePurchaseQuery>;
export type GetKamePurchaseLazyQueryHookResult = ReturnType<typeof useGetKamePurchaseLazyQuery>;
export type GetKamePurchaseQueryResult = Apollo.QueryResult<GetKamePurchaseQuery, GetKamePurchaseQueryVariables>;