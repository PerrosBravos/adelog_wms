import AdministrationLayout from '@/components/layouts'
import { GetServerSideProps, NextPage } from 'next'
import React, { useState } from 'react'
import { IPageBaseProps } from '../../../../interfaces'
import { authUserHeader } from '@/graphql/authSSR'
import { GetStocksQuery, ProductTypeEnum, SortOrderEnum, useGetStocksQuery, Batch, useGetWarehouseByIdQuery } from '@/graphql/graphql-types'
import { Button, IconButton } from '@/components/atoms/Button'
import { useRouter } from 'next/router'
import IconSelector from '@/components/molecules/IconSelector'
import Table from '@/components/organisms/Table'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { getRowNumber } from '@/helpers/index'
import { EyeIcon, QrCodeIcon, ArrowLeftIcon, CubeIcon } from '@heroicons/react/24/outline'
import { BarcodeModal, BatchModal } from '@/components/warehouses/StockModals'

type TStocksResponse = NonNullable<NonNullable<GetStocksQuery['getStocks']>['data']>

const StockPage: NextPage<IPageBaseProps> = ({ user }) => {
  const INITIAL_STATE_VIEW_BARCODES_MODAL = {
    show: false,
    stockId: '',
    stockName: ''
  }
  const INITIAL_STATE_VIEW_BATCHES_MODAL = {
    show: false,
    stockId: '',
    stockName: '',
    batches: [] as Batch[]
  }
  const [viewBarcodesModal, setViewBarcodesModal] = useState(INITIAL_STATE_VIEW_BARCODES_MODAL)
  const [viewBatchesModal, setViewBatchesModal] = useState(INITIAL_STATE_VIEW_BATCHES_MODAL)
  const [stocksDataTable, setstocksDataTable] = useState<TStocksResponse>([])
  const router = useRouter()
  const { warehouseId } = router.query
  const onDebounceFuntion = useDebounce
  const { data, loading, refetch, variables } = useGetStocksQuery({
    variables: {
      getStockInput: {
        warehouseId: warehouseId!.toString()
      }
    },
    onCompleted(data) {
      if (data.getStocks.data) setstocksDataTable(data.getStocks.data)
    },
    fetchPolicy: 'no-cache',
    notifyOnNetworkStatusChange: true
  })
  const { data: warehouseData } = useGetWarehouseByIdQuery({
    variables: {
      id: warehouseId!.toString()
    }
  })
  const onHandleChangeRows = (rows: number) => {
    refetch({
      getStockInput: {
        ...variables?.getStockInput,
        warehouseId: warehouseId!.toString(),
        rows,
        page: 1
      }
    })
  }
  const onHandleChangePage = (page: number) => {
    refetch({
      getStockInput: {
        ...variables?.getStockInput,
        warehouseId: warehouseId!.toString(),
        page
      }
    })
  }
  const onHandleSort = (sortBy: string, sortOrder: SortOrderEnum) => {
    refetch({
      getStockInput: {
        ...variables?.getStockInput,
        warehouseId: warehouseId!.toString(),
        sortBy,
        sortOrder
      }
    })
  }
  const onSearhUser = (filter: string) => {
    refetch({
      getStockInput: {
        ...variables?.getStockInput,
        warehouseId: warehouseId!.toString(),
        page: 1,
        filter
      }
    })
  }
  const onHandleSearchUser = onDebounceFuntion(onSearhUser)

  const detailedBarcodes = stocksDataTable.find(stockTable => stockTable.id === viewBarcodesModal?.stockId)?.stockBarCodes || []
  const detailedBatches = stocksDataTable.find(stockTable => stockTable.id === viewBatchesModal?.stockId)?.batches || []

  return (
    <AdministrationLayout pageTitle='Almacen' user={user}>
      <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          type="button"
          onClick={() => router.push('/warehouses')}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#f3f4f6'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'white'
          }}
        >
          <ArrowLeftIcon style={{ width: '20px', height: '20px', color: '#6b7280' }} />
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0, lineHeight: 1.2 }}>
            Almacén: {warehouseData?.getWarehouseById.data?.name}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
            {warehouseData?.getWarehouseById.data?.code && (
              <>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>
                  Código: {warehouseData?.getWarehouseById.data?.code}
                </span>
                <span style={{ fontSize: '14px', color: '#d1d5db' }}>•</span>
              </>
            )}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 10px',
              borderRadius: '12px',
              background: '#dbeafe',
              fontSize: '13px',
              fontWeight: 600,
              color: '#1e40af'
            }}>
              <CubeIcon style={{ width: '14px', height: '14px' }} />
              {warehouseData?.getWarehouseById.data?.productCount || 0} {warehouseData?.getWarehouseById.data?.productCount === 1 ? 'producto' : 'productos'}
            </div>
          </div>
        </div>
      </div>
      <Table
        tableName='Stock'
        isLoading={loading}
        onSearch={onHandleSearchUser}
        titles={[
          { name: '#' },
          { name: 'Sku', onUpClick: () => onHandleSort('sku', SortOrderEnum.ASC), onDownClick: () => onHandleSort('sku', SortOrderEnum.DESC) },
          { name: 'Tipo de producto' },
          { name: 'Stock', onUpClick: () => onHandleSort('qty', SortOrderEnum.ASC), onDownClick: () => onHandleSort('qty', SortOrderEnum.DESC) },
          { name: 'Acciones' }
        ]}
        items={
          stocksDataTable.map((stock, idx) => ({
            content: [
              <span key={idx} className='table-cell__text table-cell__text--muted'>{getRowNumber(data?.getStocks?.currentPage!, data?.getStocks.rows!, idx)}</span>,
              <div key={idx} style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="table-cell__text table-cell__text--bold">{stock.sku}</span>
                <span className="table-cell__text table-cell__text--muted">{stock.productInfo?.productTitle}</span>
              </div>,
              <div key={idx}>
                {stock.productType === ProductTypeEnum.BATCH
                  ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                      <span className="table-cell__text table-cell__text--bold">Lote</span>
                      <span className="table-cell__text table-cell__text--muted" style={{ fontSize: '11px' }}>{stock.barcodeMandatory ? '(Barcode obligatorio)' : '(Barcode opcional)'}</span>
                    </div>
                  )
                  : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                      <span className="table-cell__text table-cell__text--bold">Individual</span>
                      <span className="table-cell__text table-cell__text--muted" style={{ fontSize: '11px' }}>{stock.barcodeMandatory ? '(Barcode obligatorio)' : '(Barcode opcional)'}</span>
                    </div>
                  )}
              </div>,
              <p key={idx}>{stock.qty}</p>,
              <div key={idx} style={{ display: 'flex', justifyContent: 'center', gap: '8px' }} className="actions-column">
                {/* Barcode Button */}
                <IconButton
                  variant="outline"
                  size="sm"
                  icon={
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <QrCodeIcon style={{ width: '16px', height: '16px' }} />
                      <span style={{ fontSize: '12px', fontWeight: 600 }}>{stock.stockBarCodes?.length || 0}</span>
                    </div>
                  }
                  onClick={(e) => {
                    e.stopPropagation()
                    setViewBarcodesModal({ show: true, stockId: stock.id, stockName: stock.sku })
                  }}
                  ariaLabel="Ver códigos de barras"
                  disabled={!stock.stockBarCodes || stock.stockBarCodes.length === 0}
                />

                {/* Batch Button */}
                <IconButton
                  variant="outline"
                  size="sm"
                  icon={
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <CubeIcon style={{ width: '16px', height: '16px' }} />
                      <span style={{ fontSize: '12px', fontWeight: 600 }}>{stock.batches?.length || 0}</span>
                    </div>
                  }
                  onClick={(e) => {
                    e.stopPropagation()
                    setViewBatchesModal({
                      show: true,
                      stockId: stock.id,
                      stockName: stock.sku,
                      batches: stock.batches
                    })
                  }}
                  ariaLabel="Ver lotes"
                  disabled={!stock.batches || stock.batches.length === 0}
                />

                {/* History Button */}
                <IconButton
                  variant="outline"
                  size="sm"
                  icon={<EyeIcon style={{ width: '16px', height: '16px' }} />}
                  onClick={() => router.push(`/warehouses/${warehouseId}/stocks/${stock.id}`)}
                  ariaLabel="Ver Historial"
                />
              </div>
            ]
          }))
        }
        itemsPerPage={data?.getStocks?.rows || 0}
        currentPage={data?.getStocks?.currentPage || 0}
        totalPages={data?.getStocks?.totalPages || 0}
        onChangeRow={onHandleChangeRows}
        onChangePage={onHandleChangePage}
      />
      <BarcodeModal
        show={viewBarcodesModal.show}
        productName={viewBarcodesModal.stockName}
        barcodes={detailedBarcodes}
        onClose={() => setViewBarcodesModal(INITIAL_STATE_VIEW_BARCODES_MODAL)}
      />
      <BatchModal
        show={viewBatchesModal.show}
        productName={viewBatchesModal.stockName}
        batches={detailedBatches}
        onClose={() => setViewBatchesModal(INITIAL_STATE_VIEW_BATCHES_MODAL)}
      />
    </AdministrationLayout>
  )
}

export default StockPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
