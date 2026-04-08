export interface PaginationInterfaceProps {
  itemsPerPage?: number
  currentPage?: number
  totalPages?: number
  onChangeRow?: (row: number) => void
  onChangePage?: (page: number) => void
}
