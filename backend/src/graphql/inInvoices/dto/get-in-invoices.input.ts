import { InputType, Field } from '@nestjs/graphql';
import { InInvoiceStatusEnum } from 'src/common/enums';
import { PaginationInput } from 'src/graphql/inputs/pagination.input';

@InputType()
export class GetInInvoicesInput extends PaginationInput {
  @Field(() => [InInvoiceStatusEnum!]!)
  statusInvoices: InInvoiceStatusEnum[];
}
