import { ObjectType } from '@nestjs/graphql';
import { InInvoice } from 'src/database/inInvoice/inInvoice.model';
import {
  SingleQueryResponse,
  PaginatedQueryResponse,
} from 'src/graphql/generics/response.generic';

@ObjectType({ description: 'OutInvoice Response paginated' })
export class InInvoicesResponse extends PaginatedQueryResponse(InInvoice) {}

@ObjectType({ description: 'OutInvoice Response' })
export class InInvoiceResponse extends SingleQueryResponse(InInvoice) {}
