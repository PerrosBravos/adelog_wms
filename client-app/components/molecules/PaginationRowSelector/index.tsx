import React from 'react'

type TPaginationRowSelectorProps = {
  rows: number
  onChangeRows: (value: number) => void
}

const PaginationRowSelector: React.FC<TPaginationRowSelectorProps> = ({ rows, onChangeRows }) => {
  return (
    <div className="flex gap-3 items-center">
      <label htmlFor="rowsPagination" className='form-label' style={{ marginBottom: 0 }}>Registros Por Página</label>
      <select
        value={rows}
        id="rowsPagination"
        onChange={(event: React.ChangeEvent<HTMLSelectElement>) => onChangeRows(parseInt(event.target.value))}
        className="form-select"
        style={{ width: 'auto', minHeight: '40px', padding: '8px 32px 8px 12px' }}
      >
        <option value={5}>5</option>
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={30}>30</option>
        <option value={40}>40</option>
        <option value={50}>50</option>
        <option value={60}>60</option>
        <option value={70}>70</option>
        <option value={80}>80</option>
        <option value={90}>90</option>
        <option value={100}>100</option>
      </select>
    </div>
  )
}

export default PaginationRowSelector
