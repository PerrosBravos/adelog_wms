import React, { ReactNode, useState } from 'react'
import { PaginationInterfaceProps } from '@/interfaces/pagination.interface'
import TableNameHeaders from '@/components/molecules/TableNameHeaders'
import TableLoader from '@/components/molecules/loaders/TableLoader'
import { TableToolbar, TableFooter } from '@/components/molecules/Table'

interface TableProps extends PaginationInterfaceProps {
  tableName?: string;
  titles: {
    name: string;
    onUpClick?: () => void;
    onDownClick?: () => void;
    width?: string;
    align?: 'left' | 'center' | 'right';
  }[];
  items: {
    content: ReactNode[];
  }[];
  isLoading?: boolean;
  loadingLoadingColumns?: number;
  enablePagination?: boolean;
  onSearch?: (value: string) => void
  fixedHeight?: boolean;
  totalItems?: number;
}

const Table = ({
  tableName,
  titles,
  items,
  isLoading = false,
  loadingLoadingColumns = 5,
  itemsPerPage = 30,
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  onChangeRow = () => { },
  onChangePage = () => { },
  enablePagination = true,
  onSearch,
  fixedHeight = false
}: TableProps) => {
  const color = 'light'

  // Local state for the controlled input of TableToolbar
  const [searchValue, setSearchValue] = useState('')

  const handleSearchChange = (value: string) => {
    setSearchValue(value)
    if (onSearch) {
      onSearch(value)
    }
  }

  return (
    <>
      <div className="table">
        {tableName && (
          <TableToolbar
            title={tableName}
            searchValue={searchValue}
            onSearchChange={handleSearchChange}
            searchPlaceholder="Buscar..."
          />
        )}
        <div className={`table__wrapper ${fixedHeight ? 'max-h-[32rem] overflow-y-auto' : ''}`}>
          <table>
            <thead className={fixedHeight ? 'sticky top-0 z-50 bg-white' : ''}>
              <tr>
                {titles.map((title, index) => (
                  <TableNameHeaders
                    key={index}
                    title={title.name}
                    onUpClick={title.onUpClick}
                    onDownClick={title.onDownClick}
                    width={title.width}
                    align={title.align}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {
                isLoading
                  ? <TableLoader columns={titles.length} />
                  : (items.map((item, index) => (
                    <tr key={index}>
                      {
                        item.content.map((content, i) => (
                          <td key={i} className="text-center align-middle">
                            {content}
                          </td>
                        ))
                      }
                    </tr>
                  )))
              }
            </tbody>
          </table>
        </div>
        {enablePagination && (
          <TableFooter
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems || 0}
            itemsPerPage={itemsPerPage || 10}
            onPageChange={onChangePage}
            onChangeRow={onChangeRow}
          />
        )}
      </div>
    </>
  )
}

export default Table
