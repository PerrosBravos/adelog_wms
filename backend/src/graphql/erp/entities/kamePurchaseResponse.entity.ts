import { Field, ObjectType, Int, Float } from '@nestjs/graphql';
import { StatusEnum } from 'src/common/enums';

@ObjectType({ description: 'Kame Purchase' })
export class KamePurchaseEntity {
  @Field(() => Int, { nullable: true })
  IdOrdenCompra?: number;

  @Field(() => String, { nullable: true })
  Usuario?: string;

  @Field(() => String, { nullable: true })
  Documento?: string;

  @Field(() => String, { nullable: true })
  Rut?: string;

  @Field(() => String, { nullable: true })
  Sucursal?: string;

  @Field(() => String, { nullable: true })
  TipoDocumento?: string;

  @Field(() => Int, { nullable: true })
  Folio?: number;

  @Field(() => String, { nullable: true })
  RznSocial?: string;

  @Field(() => String, { nullable: true })
  Giro?: string;

  @Field(() => String, { nullable: true })
  Direccion?: string;

  @Field(() => String, { nullable: true })
  Ciudad?: string;

  @Field(() => String, { nullable: true })
  Comuna?: string;

  @Field(() => String, { nullable: true })
  Telefono?: string;

  @Field(() => String, { nullable: true })
  Email?: string;

  @Field(() => String, { nullable: true })
  Fecha?: string;

  @Field(() => String, { nullable: true })
  Comentario?: string;

  @Field(() => String, { nullable: true })
  FormaPago?: string;

  @Field(() => Float, { nullable: true })
  Afecto?: number;

  @Field(() => Float, { nullable: true })
  Exento?: number;

  @Field(() => Float, { nullable: true })
  Descuento?: number;

  @Field(() => String, { nullable: true })
  TipoImpto1?: string;

  @Field(() => Float, { nullable: true })
  ValorImpto1?: number;

  @Field(() => Float, { nullable: true })
  Total?: number;

  @Field(() => String, { nullable: true })
  IvanoRecuperable?: string;

  @Field(() => String, { nullable: true })
  Bodega?: string;

  @Field(() => String, { nullable: true })
  EsInventariable?: string;

  @Field(() => String, { nullable: true })
  Vendedor?: string;

  @Field(() => String, { nullable: true })
  CuentaEmpresaCliente?: string;

  @Field(() => Float, { nullable: true })
  Recargo?: number;

  @Field(() => String, { nullable: true })
  DocumentoTipoCompra?: string;

  @Field(() => Float, { nullable: true })
  PorcDescuento?: number;

  @Field(() => Float, { nullable: true })
  PorcRecargo?: number;

  @Field(() => String, { nullable: true })
  Contacto?: string;

  @Field(() => String, { nullable: true })
  ListaPrecio?: string;

  @Field(() => String, { nullable: true })
  FechaRecepcion?: string;

  @Field(() => String, { nullable: true })
  FormaCredito?: string;

  @Field(() => String, { nullable: true })
  FichaDireccion?: string;

  @Field(() => String, { nullable: true })
  UsaFormatoAgenteAduana?: string;

  @Field(() => String, { nullable: true })
  OtraMoneda?: string;
}

@ObjectType({ description: 'Kame Purchase Response' })
export class GetKamePurchaseResponse {
  @Field(() => StatusEnum, { nullable: false })
  status: StatusEnum;
  @Field(() => String)
  message: string;
  @Field(() => KamePurchaseEntity, { nullable: true })
  data: KamePurchaseEntity;
}
