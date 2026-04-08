import { ObjectType } from '@nestjs/graphql';
import { OutInvoice } from 'src/database/outInvoice/outInvoice.model';
import {
  SingleQueryResponse,
  PaginatedQueryResponse,
} from 'src/graphql/generics/response.generic';

@ObjectType({ description: 'OutInvoice Response paginated' })
export class OutInvoicesResponse extends PaginatedQueryResponse(OutInvoice) {}

@ObjectType({ description: 'OutInvoice Response' })
export class OutInvoiceResponse extends SingleQueryResponse(OutInvoice) {}
