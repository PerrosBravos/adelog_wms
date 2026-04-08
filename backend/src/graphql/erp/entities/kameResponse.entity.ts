import { Field, ObjectType, Int, Float } from '@nestjs/graphql';
import { StatusEnum } from 'src/common/enums';

@ObjectType({ description: 'Kame Sale' })
export class KameSaleEntity {
  @Field(() => Int, { nullable: true })
  IdVenta?: number;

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
  FormaPago?: string;

  @Field(() => Float, { nullable: true })
  Descuento?: number;

  @Field(() => Float, { nullable: true })
  Total?: number;

  @Field(() => String, { nullable: true })
  Bodega?: string;

  @Field(() => String, { nullable: true })
  Vendedor?: string;

  @Field(() => String, { nullable: true })
  Contacto?: string;

  @Field(() => String, { nullable: true })
  ListaPrecio?: string;
}

@ObjectType({ description: 'Kame Response' })
export class GetKameSaleResponse {
  @Field(() => StatusEnum, { nullable: false })
  status: StatusEnum;
  @Field(() => String)
  message: string;
  @Field(() => KameSaleEntity, { nullable: true })
  data: KameSaleEntity;
}
