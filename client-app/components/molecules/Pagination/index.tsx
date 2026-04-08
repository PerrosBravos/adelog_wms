import { PaginationInterfaceProps } from '@/interfaces/index'
import IconSelector from '../IconSelector'
import { Pagination as PaginationNextUi } from '@heroui/react'

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onChangePage = () => { }
}: PaginationInterfaceProps) => {
  return (
    <div className='flex flex-wrap items-center justify-center gap-4 w-full py-4'>
      <button
        className='btn btn--outline btn--sm flex items-center gap-2'
        disabled={currentPage === 1}
        onClick={() => onChangePage(currentPage - 1)}
        type="button"
      >
        <IconSelector name='left-arrow' width='w-4' />
        <span>Anterior</span>
      </button>

      <PaginationNextUi
        isCompact
        showControls={false}
        radius='md'
        size='lg'
        variant='light'
        total={totalPages || 1}
        initialPage={1}
        page={currentPage}
        onChange={(page) => onChangePage(page)}
        classNames={{
          wrapper: "gap-1",
          item: "bg-transparent border-none shadow-none text-gray-500 hover:bg-gray-100 font-medium",
          cursor: "bg-blue-600 text-white font-bold rounded-lg"
        }}
      />

      <button
        className='btn btn--outline btn--sm flex items-center gap-2'
        disabled={currentPage === totalPages || totalPages === 0}
        onClick={() => onChangePage(currentPage + 1)}
        type="button"
      >
        <span>Siguiente</span>
        <IconSelector name='right-arrow' width='w-4' />
      </button>
    </div>
  )
}

export default Pagination
