export interface KameSalesReportItem {
  // Campos obligatorios
  Rut: string;
  RznSocial: string;
  Fecha: string;
  NombreDocumento: string;
  Folio: number;
  Total: number;

  // Campos opcionales
  NombreSucursal?: string;
  MultiDirNombre?: string;
  MultiDirDireccion?: string;
  MultiDirCiudad?: string;
  MultiDirComuna?: string;
  MultiDirContacto?: string;
  Direccion?: string;
  Comuna?: string;
  Ciudad?: string;
  NombreVendedor?: string;
  EsInventariable?: 'S' | 'N' | '';
  Descripcion?: string;
  DescripcionDetallada?: string;
  NombreUNegocio?: string;
  FamiliaNombre?: string;
  SKU?: string;
  UnidadMedida?: string;
  UnidadEquivalente?: string;
  FactorUnidadEquivalente?: number;
  Cantidad?: number;
  Lote?: string;
  FechaVencimientoLote?: string | null;
  Comentario?: string;
  PrecioUnitario?: number;
  Descuento?: number;
  PorcDescuento?: number;
  CostoVentaUnitario?: number;
  CostoVentaTotal?: number;
  MargenContrib?: number;
  PorcMargenContrib?: number;
  MargenVentasSobreCosto?: number;
  NombreRef1?: string;
  FechaRef1?: string | null;
  FolioRef1?: string;
  RazonRef1?: string;
  NombreRef2?: string;
  FechaRef2?: string | null;
  FolioRef2?: string;
  RazonRef2?: string;
  NombreRef3?: string;
  FechaRef3?: string | null;
  FolioRef3?: string;
  RazonRef3?: string;
}

export interface KameSale {
  IdVenta: number;
  Usuario: string;
  Documento: string;
  Rut: string;
  Sucursal?: string | null;
  TipoDocumento: string;
  Folio: number;
  RznSocial: string;
  Giro?: string;
  Direccion?: string;
  Ciudad?: string;
  Comuna?: string;
  Telefono?: string;
  Email?: string;
  Fecha: string;
  Comentario?: string;
  FormaPago?: string;
  Afecto: number;
  Exento: number;
  Descuento: number;
  TipoImpto1?: string;
  ValorImpto1: number;
  Total: number;
  IvanoRecuperable?: string;
  Bodega?: string;
  EsInventariable: 'S' | 'N';
  Vendedor?: string;
  CuentaEmpresaCliente?: string | null;
  Recargo: number;
  PorcDescuento: number;
  PorcRecargo: number;
  Contacto?: string;
  ListaPrecio?: string;
  FormaCredito?: string;
  FichaDireccion?: string;
  UsaFormatoAgenteAduana?: boolean | null;
  OtraMoneda?: string;
  Detalle: KameSaleDetail[];
  Cuotas: any[];
  Referencias: ReferenciaVenta[];
  Seguimiento: any[];
}

interface KameSaleDetail {
  IdVentaDet: number;
  Descripcion: string;
  Cantidad: number;
  PrecioUnitario: number;
  Descuento: number;
  Total: number;
  UnidadMedida: string;
  UnidadNegocio: string;
  ConceptoCompra?: string;
  Articulo?: string;
  PorcDescuento: number;
  CantidadRecEnt?: number | null;
  CantidadFacturada?: number | null;
}

interface ReferenciaVenta {
  TpoDocRef: string;
  FolioRef: string;
  FechaRef: string;
  CodRef?: string | null;
  RazonRef?: string | null;
}

export interface KamePurchase {
  IdOrdenCompra: number;
  Usuario: string;
  Documento: string;
  Rut: string;
  Sucursal?: string | null;
  TipoDocumento: string;
  Folio: number;
  RznSocial: string;
  Giro?: string;
  Direccion?: string | null;
  Ciudad?: string | null;
  Comuna?: string | null;
  Telefono?: string;
  Email?: string;
  Fecha: string;
  Comentario?: string;
  FormaPago?: string;
  Afecto: number;
  Exento: number;
  Descuento: number;
  TipoImpto1?: string;
  ValorImpto1: number;
  Total: number;
  IvanoRecuperable?: string;
  Bodega?: string;
  EsInventariable: 'S' | 'N';
  Vendedor?: string;
  CuentaEmpresaCliente?: string | null;
  Recargo: number;
  DocumentoTipoCompra?: string;
  PorcDescuento: number;
  PorcRecargo: number;
  Contacto?: string | null;
  ListaPrecio?: string;
  FechaRecepcion?: string;
  FormaCredito?: string;
  FichaDireccion?: string;
  UsaFormatoAgenteAduana?: boolean | null;
  OtraMoneda?: string;
  Detalle: KamePurchaseDetail[];
  Cuotas: KamePurchaseCuota[];
  Referencias: any[];
  Seguimiento: KamePurchaseSeguimiento[];
}

interface KamePurchaseDetail {
  IdOrdenCompraDet: number;
  Descripcion: string;
  Cantidad: number;
  PrecioUnitario: number;
  Descuento: number;
  Total: number;
  UnidadMedida: string;
  UnidadNegocio: string;
  ConceptoCompra?: string;
  Articulo?: string;
  PorcDescuento: number;
  DescripcionDetallada?: string;
  Exento?: string;
  CantidadRecEnt: number;
  CantidadFacturada?: number | null;
}

interface KamePurchaseCuota {
  FechaPago: string;
  MontoPago: number;
}

interface KamePurchaseSeguimiento {
  Estado: string;
  Rechazo: string;
  Usuario: string;
  Observacion: string;
  TimeStamp: string;
}

