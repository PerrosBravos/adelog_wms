export const getRowNumber = (currentPage: number, rows: number, idx: number) => {
  if (!currentPage || !rows) return idx + 1
  if (currentPage > 1) return (currentPage - 1) * rows + idx + 1
  return idx + 1
}
