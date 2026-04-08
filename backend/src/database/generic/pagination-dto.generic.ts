import { SortOrderEnum } from 'src/common/enums';

export class PaginationInterface {
  page: number;
  rows: number;
  filter?: object;
  sortBy?: string | null;
  sortOrder?: SortOrderEnum | null;
}
