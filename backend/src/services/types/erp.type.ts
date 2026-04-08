export class ErpSale {
  idSale: number;
  documentType: string;
  rut: string;
  idFolio: number;
  socialReason: string;
  date: string;
  warehouse?: string;
  items: ErpSaleDetail[];
  rawData: string;
  constructor(
    idSale: number,
    documentType: string,
    rut: string,
    idFolio: number,
    socialReason: string,
    date: string,
    items: ErpSaleDetail[],
    rawData: string,
    warehouse?: string,
  ) {
    this.idSale = idSale;
    this.documentType = documentType;
    this.rut = rut;
    this.idFolio = idFolio;
    this.socialReason = socialReason;
    this.date = date;
    this.warehouse = warehouse;
    this.items = items
      .filter((item) => item.sku)
      .map(
        (item) =>
          new ErpSaleDetail(
            item.sku,
            item.description,
            item.qty,
            item.priceUnit,
            item.discount,
            item.total,
          ),
      );
    this.rawData = rawData;
  }
}

export class ErpSaleDetail {
  sku: string;
  description: string;
  qty: number;
  priceUnit: number;
  discount: number;
  total: number;
  unitMeasure?: string;
  unitBusiness?: string;
  discountPercentage?: number;

  constructor(
    sku: string,
    description: string,
    qty: number,
    priceUnit: number,
    discount: number,
    total: number,
  ) {
    this.sku = sku;
    this.description = description;
    this.qty = qty;
    this.priceUnit = priceUnit;
    this.discount = discount;
    this.total = total;
  }
}

export class ErpPurchaseDetail {
  sku: string;
  description: string;
  qty: number;
  priceUnit: number;
  discount: number;
  total: number;
  constructor(
    sku: string,
    description: string,
    qty: number,
    priceUnit: number,
    discount: number,
    total: number,
  ) {
    this.sku = sku;
    this.description = description;
    this.qty = qty;
    this.priceUnit = priceUnit;
    this.discount = discount;
    this.total = total;
  }
}
export class ErpPurchase {
  idSale: number;
  documentType: string;
  rut: string;
  idFolio: number;
  socialReason: string;
  date: string;
  warehouse?: string;
  items: ErpPurchaseDetail[];
  rawData: string;
  constructor(
    idSale: number,
    documentType: string,
    rut: string,
    idFolio: number,
    socialReason: string,
    date: string,
    items: ErpPurchaseDetail[],
    rawData: string,
  ) {
    this.idSale = idSale;
    this.documentType = documentType;
    this.rut = rut;
    this.idFolio = idFolio;
    this.socialReason = socialReason;
    this.date = date;
    this.items = items
      .filter((item) => item.sku)
      .map(
        (item) =>
          new ErpPurchaseDetail(
            item.sku,
            item.description,
            item.qty,
            item.priceUnit,
            item.discount,
            item.total
          ),
      );
    this.rawData = rawData;
  }
}