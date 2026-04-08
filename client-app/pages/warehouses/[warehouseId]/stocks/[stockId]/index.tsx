import AdministrationLayout from '@/components/layouts'
import Table from '@/components/organisms/Table'
import { authUserHeader } from '@/graphql/authSSR'
import { ProductTypeEnum, SortOrderEnum, StockActionEnum, useGetStocksHistoryQuery, useGetStockByIdLazyQuery } from '@/graphql/graphql-types'
import { getRowNumber } from '@/helpers/common.helper'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React, { useState } from 'react'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import { BarcodeModal } from '@/components/warehouses/StockModals'

const StockHistoryPage: NextPage<IPageBaseProps> = ({ user }) => {
  const INITIAL_STATE_VIEW_BARCODES_MODAL = {
    show: false,
    barcodes: [],
    stockName: ''
  }
  const [getStockById, { data: stockData }] = useGetStockByIdLazyQuery()
  const [viewBarcodesModal, setViewBarcodesModal] = useState(INITIAL_STATE_VIEW_BARCODES_MODAL)
  const onDebounceFuntion = useDebounce
  const router = useRouter()
  const { stockId, warehouseId } = router.query
  const { loading, data: stocksHistoryResponse, refetch, variables } = useGetStocksHistoryQuery({
    fetchPolicy: 'network-only',
    variables: {
      getStocksHistoryInput: {
        stockId: stockId!.toString()
      }
    },
    notifyOnNetworkStatusChange: true,
    onCompleted: (data) => {
      if (data.getStocksHistory.data && data.getStocksHistory.data.length > 0) {
        getStockById({ variables: { getStockByIdId: stockId!.toString() } })
      }
    }
  })

  function getStockAction(action: StockActionEnum) {
    switch (action) {
      case StockActionEnum.IN:
        return {
          text: 'Entrada',
          styles: 'text-green-600 bg-green-200 font-bold'
        }
      case StockActionEnum.OUT:
        return {
          text: 'Salida',
          styles: 'text-red-600 bg-red-200 font-bold'
        }
    }
  }

  const onHandleChangeRows = (rows: number) => {
    refetch({
      getStocksHistoryInput: {
        ...variables?.getStocksHistoryInput,
        rows,
        page: 1
      }
    })
  }

  const onHandleChangePage = (page: number) => {
    refetch({
      getStocksHistoryInput: {
        ...variables?.getStocksHistoryInput,
        page
      }
    })
  }

  const onSearhProduct = (filter: string) => {
    refetch({
      getStocksHistoryInput: {
        ...variables?.getStocksHistoryInput,
        page: 1,
        filter
      }
    })
  }

  const onHandleSort = (sortBy: string, sortOrder: SortOrderEnum) => {
    if (!variables?.getStocksHistoryInput) return
    refetch({
      getStocksHistoryInput: {
        ...variables?.getStocksHistoryInput,
        sortBy,
        sortOrder
      }
    })
  }

  const onHandleSearchProduct = onDebounceFuntion(onSearhProduct)

  return (
    <AdministrationLayout user={user}>
      {/* Custom Header */}
      <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          type="button"
          onClick={() => router.push(`/warehouses/${warehouseId}/stocks`)}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            backgroundColor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            transition: 'all 0.15s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f9fafb'
            e.currentTarget.style.borderColor = '#d1d5db'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'white'
            e.currentTarget.style.borderColor = '#e5e7eb'
          }}
        >
          <ArrowLeftIcon style={{ width: '20px', height: '20px', color: '#374151' }} />
        </button>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', marginBottom: '4px' }}>
            Historial de Stock
          </h1>
          <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
            {stockData?.getStockById.data?.sku} - {stockData?.getStockById.data?.productInfo?.productTitle}
            {' '}
            <span style={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#6b7280',
              backgroundColor: '#f3f4f6',
              padding: '2px 8px',
              borderRadius: '9999px',
              marginLeft: '8px'
            }}>
              {stockData?.getStockById.data?.productType === ProductTypeEnum.UNIT ? 'Unidad' : 'Lote'}
            </span>
          </p>
        </div>
      </div>

      <Table
        tableName='Movimientos de Stock'
        isLoading={loading}
        onSearch={onHandleSearchProduct}
        titles={[
          { name: '#' },
          { name: 'Stock Antes', onUpClick: () => onHandleSort('qtyBefore', SortOrderEnum.ASC), onDownClick: () => onHandleSort('qtyBefore', SortOrderEnum.DESC) },
          { name: 'Stock Final', onUpClick: () => onHandleSort('qtyAfter', SortOrderEnum.ASC), onDownClick: () => onHandleSort('qtyAfter', SortOrderEnum.DESC) },
          { name: 'Unidades Movidas', onUpClick: () => onHandleSort('qtyMovment', SortOrderEnum.ASC), onDownClick: () => onHandleSort('qtyMovment', SortOrderEnum.DESC) },
          { name: 'Lotes Antes' },
          { name: 'Lotes Final' },
          { name: 'Tipo de movimiento', onUpClick: () => onHandleSort('action', SortOrderEnum.ASC), onDownClick: () => onHandleSort('action', SortOrderEnum.DESC) },
          { name: 'Fecha', onUpClick: () => onHandleSort('updatedAt', SortOrderEnum.ASC), onDownClick: () => onHandleSort('updatedAt', SortOrderEnum.DESC) }
        ]}
        items={
          (stocksHistoryResponse?.getStocksHistory.data || [])?.map((stock, idx) => ({
            content: [
              <span key={idx} className='table-cell__text table-cell__text--muted'>{getRowNumber(stocksHistoryResponse?.getStocksHistory?.currentPage!, stocksHistoryResponse?.getStocksHistory.rows!, idx)}</span>,

              <div key={`before-${idx}`} style={{ display: 'flex', justifyContent: 'center' }}>
                {stock.barCodesBefore && stock.barCodesBefore.length > 0 ? (
                  <a
                    onClick={(e) => {
                      e.preventDefault()
                      setViewBarcodesModal({
                        show: true,
                        barcodes: stock.barCodesBefore as any || [],
                        stockName: 'Stock Antes'
                      })
                    }}
                    className='table-cell__text table-cell__text--bold'
                    style={{
                      color: '#3b82f6',
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#2563eb'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#3b82f6'
                    }}
                  >
                    {stock.qtyBefore} unidades
                  </a>
                ) : (
                  <span className='table-cell__text table-cell__text--bold'>
                    {stock.qtyBefore} unidades
                  </span>
                )}
              </div>,

              <div key={`after-${idx}`} style={{ display: 'flex', justifyContent: 'center' }}>
                {stock.barCodesAfter && stock.barCodesAfter.length > 0 ? (
                  <a
                    onClick={(e) => {
                      e.preventDefault()
                      setViewBarcodesModal({
                        show: true,
                        barcodes: stock.barCodesAfter as any || [],
                        stockName: 'Stock Final'
                      })
                    }}
                    className='table-cell__text table-cell__text--bold'
                    style={{
                      color: '#3b82f6',
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#2563eb'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#3b82f6'
                    }}
                  >
                    {stock.qtyAfter} unidades
                  </a>
                ) : (
                  <span className='table-cell__text table-cell__text--bold'>
                    {stock.qtyAfter} unidades
                  </span>
                )}
              </div>,

              <div key={`moved-${idx}`} style={{ display: 'flex', justifyContent: 'center' }}>
                {stock.barCodes && stock.barCodes.length > 0 ? (
                  <a
                    onClick={(e) => {
                      e.preventDefault()
                      setViewBarcodesModal({
                        show: true,
                        barcodes: stock.barCodes as any || [],
                        stockName: 'Unidades Movidas'
                      })
                    }}
                    className='table-cell__text table-cell__text--bold'
                    style={{
                      color: '#3b82f6',
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#2563eb'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#3b82f6'
                    }}
                  >
                    {stock.qtyMovment} unidades
                  </a>
                ) : (
                  <span className='table-cell__text table-cell__text--bold'>
                    {stock.qtyMovment} unidades
                  </span>
                )}
              </div>,

              <div key={`batches-before-${idx}`} style={{ display: 'flex', justifyContent: 'center' }}>
                <span className='table-cell__text table-cell__text--bold'>
                  {stock.batchsBefore.length} Lotes
                </span>
              </div>,

              <div key={`batches-after-${idx}`} style={{ display: 'flex', justifyContent: 'center' }}>
                <span className='table-cell__text table-cell__text--bold'>
                  {stock.batchsAfter.length} Lotes
                </span>
              </div>,

              <span
                key={`action-${idx}`}
                className={`table-cell__badge table-cell__badge--${stock.action === StockActionEnum.IN ? 'success' : 'danger'}`}
                style={{ margin: 'auto', display: 'block', width: 'fit-content' }}
              >
                {getStockAction(stock.action)?.text ?? ''}
              </span>,

              <span key={`date-${idx}`} className='table-cell__text table-cell__text--muted'>
                {stock.updatedAt ? new Date(stock.updatedAt).toLocaleString() : ''}
              </span>
            ]
          }))
        }
        itemsPerPage={stocksHistoryResponse?.getStocksHistory?.rows || 0}
        currentPage={stocksHistoryResponse?.getStocksHistory?.currentPage || 0}
        totalPages={stocksHistoryResponse?.getStocksHistory?.totalPages || 0}
        onChangeRow={onHandleChangeRows}
        onChangePage={onHandleChangePage}
      />

      <BarcodeModal
        show={viewBarcodesModal.show}
        productName={viewBarcodesModal.stockName}
        barcodes={viewBarcodesModal.barcodes}
        onClose={() => setViewBarcodesModal(INITIAL_STATE_VIEW_BARCODES_MODAL)}
      />
    </AdministrationLayout>
  )
}

export default StockHistoryPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
