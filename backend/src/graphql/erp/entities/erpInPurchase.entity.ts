import { ObjectType } from '@nestjs/graphql';
import { ErpInPurchase } from 'src/database/erpInPurchase/erpInPurchase.model';
import {
  PaginatedQueryResponse,
  SingleQueryResponse,
} from 'src/graphql/generics/response.generic';

@ObjectType({ description: 'ErpInPurchase Response paginated' })
export class ErpInPurchaseResponse extends PaginatedQueryResponse(ErpInPurchase) {}

@ObjectType({ description: 'ErpInPurchase Response' })
export class ErpInPurchasesResponse extends SingleQueryResponse(ErpInPurchase) {}
