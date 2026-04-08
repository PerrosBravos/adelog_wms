import React, { useState, useEffect } from 'react'
import { Table, StatusBadge } from '@/components/molecules/Table'
import {
  GetStockByIdQuery,
  GetStockByIdQueryVariables,
  StatusEnum,
  useAddItemsBarcodeOfOutInvoiceMutation,
  useDiscountStockFromOutInvoiceMutation,
  useGetOutInvoiceByIdQuery,
  useGetStocksByBarcodeLazyQuery,
  useRemoveItemBarcodesOfOutInvoiceMutation,
  useAddBatchOriginToOutInvoiceMutation,
  useRemoveBatchOriginFromOutInvoiceMutation,
  OutInvoiceMovementTypeEnum,
  ProductTypeEnum,
  Batch
} from '@/graphql/graphql-types'
// Removed HeroUI imports
import { Button } from '@/components/atoms/Button'
import { Modal, ConfirmModal } from '@/components/molecules/Modal'
import { Spinner } from '@/components/molecules/Spinner' // Assuming Spinner is exported from here now or I use inline
import Message from '@/lib/message'
import client from '@/graphql/apollo-client'
import { GET_STOCK_BY_ID } from '@/utils/queries'
import { useRouter } from 'next/router'
import { OUT_INVOICES_ROUTE } from '@/utils/routes'
import { TrashIcon, EyeIcon, ArrowLeftIcon, PlusIcon, QrCodeIcon, CubeIcon } from '@heroicons/react/24/outline'

// Drawers
import BarcodeSelectionDrawer from '@/components/organisms/BarcodeSelectionDrawer'
import BarcodeListDrawer from '@/components/organisms/BarcodeListDrawer'
import BatchBarcodeDrawer from '@/components/organisms/BatchBarcodeDrawer'

type TRegisterOutInvoceFormProps = {
  invoiceId: string
  isEditable?: boolean
}

type TSingleSku = any // Using 'any' for now

const RegisterOutInvoceForm: React.FC<TRegisterOutInvoceFormProps> = ({ invoiceId, isEditable = true }) => {
  const router = useRouter()

  // State
  const [loadingStocks, setLoadingStocks] = useState(false)
  const [skuStocks, setSkuStocks] = useState<any[]>([])

  // Drawer States
  const [isSelectionDrawerOpen, setIsSelectionDrawerOpen] = useState(false)
  const [selectionState, setSelectionState] = useState<{
    skuInfo: TSingleSku | null,
    isBatchMode: boolean,
    isScanning: boolean
  }>({ skuInfo: null, isBatchMode: false, isScanning: false })

  const [isListDrawerOpen, setIsListDrawerOpen] = useState(false)
  const [listState, setListState] = useState<{
    skuInfo: TSingleSku | null,
    barcodes: string[]
  }>({ skuInfo: null, barcodes: [] })

  const [isBatchBarcodeDrawerOpen, setIsBatchBarcodeDrawerOpen] = useState(false)
  const [batchBarcodeDrawerState, setBatchBarcodeDrawerState] = useState<{
    skuInfo: TSingleSku | null,
    batchBarcode: string | null
  }>({ skuInfo: null, batchBarcode: null })

  // Modal States
  const [isStockValidationOpen, setIsStockValidationOpen] = useState(false)
  const [missingItems, setMissingItems] = useState<any[]>([])
  const [isConfirmDiscountOpen, setIsConfirmDiscountOpen] = useState(false)

  // Search State
  const [foundStocksByBarcode, setFoundStocksByBarcode] = useState<any[]>([])


  // Queries & Mutations
  const { data: outInvoiceResponse, loading: loadingInvoiceQuery, refetch: refetchOutInvoice } = useGetOutInvoiceByIdQuery({
    fetchPolicy: 'network-only',
    variables: { id: invoiceId },
    async onCompleted(data) {
      setLoadingStocks(true)
      const stocks: any[] = []
      if (!data?.getOutInvoiceById.data) return
      const stocksIds = data?.getOutInvoiceById.data?.items.map(item => item.stockId)

      await Promise.all(stocksIds.map(async stockId => {
        try {
          const { data } = await client.query<GetStockByIdQuery, GetStockByIdQueryVariables>({
            query: GET_STOCK_BY_ID,
            variables: { getStockByIdId: stockId }
          })
          if (data.getStockById.data) {
            stocks.push(data.getStockById.data)
          }
        } catch (error) {
          console.log('Error fetching stock:', error)
        }
      }))
      setSkuStocks(stocks)
      setLoadingStocks(false)
    }
  })

  // Redirect removed to allow viewing discounted invoices in read-only mode

  const invoiceNumber = outInvoiceResponse?.getOutInvoiceById.data?.externalId
    ? `kame-${outInvoiceResponse?.getOutInvoiceById.data?.externalId}`
    : `out-invoice-${outInvoiceResponse?.getOutInvoiceById.data?.id}`

  const warehouseName = outInvoiceResponse?.getOutInvoiceById.data?.warehouse?.name
  const isDiscounted = outInvoiceResponse?.getOutInvoiceById.data?.isStockDiscounted
  const isFormEditable = isEditable && !isDiscounted

  const [getStockByBarcode, { loading: loadingSearch }] = useGetStocksByBarcodeLazyQuery({ fetchPolicy: 'network-only' })

  const [addItemBarcode] = useAddItemsBarcodeOfOutInvoiceMutation({
    onCompleted(data) {
      if (data.addItemsBarcodeOfOutInvoice.status !== StatusEnum.OK) return Message.errorMessage(data.addItemsBarcodeOfOutInvoice.message)
      refetchOutInvoice()
      Message.okMessage('Código agregado')
    }
  })

  const [removeItemBarcode, { loading: loadingRemoveItem }] = useRemoveItemBarcodesOfOutInvoiceMutation({
    onCompleted(data) {
      if (data.removeItemBarcodesOfOutInvoice.status !== StatusEnum.OK) return Message.errorMessage(data.removeItemBarcodesOfOutInvoice.message)
      refetchOutInvoice()
      Message.okMessage('Código eliminado')
      setIsListDrawerOpen(false)
    }
  })

  const [addBatchOrigin] = useAddBatchOriginToOutInvoiceMutation({
    onCompleted(data) {
      if (data.addBatchOriginToOutInvoice.status !== StatusEnum.OK) return Message.errorMessage(data.addBatchOriginToOutInvoice.message)
      refetchOutInvoice()
      Message.okMessage('Lote agregado')
      setIsSelectionDrawerOpen(false)
    }
  })

  const [removeBatchOrigin, { loading: loadingRemoveBatch }] = useRemoveBatchOriginFromOutInvoiceMutation({
    onCompleted(data) {
      if (data.removeBatchOriginFromOutInvoice.status !== StatusEnum.OK) return Message.errorMessage(data.removeBatchOriginFromOutInvoice.message)
      refetchOutInvoice()
      Message.okMessage('Lote removido')
    }
  })

  const [discountStock, { loading: loadingDiscount }] = useDiscountStockFromOutInvoiceMutation({
    onCompleted(data) {
      if (data.discountStockFromOutInvoice.status !== StatusEnum.OK) return Message.errorMessage(data.discountStockFromOutInvoice.message)
      Message.okMessage(data.discountStockFromOutInvoice.message)
      router.push(OUT_INVOICES_ROUTE.url)
    },
    onError(error) {
      console.error('Discount Stock Mutation Error:', error)
      Message.errorMessage('Error al descontar stock: ' + error.message)
    }
  })

  // Helpers
  const getStockOfSku = (stockId: string) => skuStocks.find(s => s.id === stockId)

  const getBatchBarcode = (stockId: string, batchId: string) => {
    const stock = getStockOfSku(stockId)
    const batch = stock?.batches?.find((b: any) => b.id === batchId)
    return batch?.batchBarcode || batchId
  }

  const validateStockAvailability = () => {
    if (!outInvoiceResponse?.getOutInvoiceById.data?.items) return { isValid: true, missingItems: [] }
    const missing: any[] = []
    outInvoiceResponse.getOutInvoiceById.data.items.forEach(item => {
      const stock = getStockOfSku(item.stockId)
      const available = stock?.qty || 0
      if (available < item.stockQty) {
        missing.push({
          sku: item.sku,
          required: item.stockQty,
          available: available,
          missing: item.stockQty - available
        })
      }
    })
    return { isValid: missing.length === 0, missingItems: missing }
  }

  const removeAggregatedBarcodes = (barcode: string) => {
    let isNotAdded = true
    outInvoiceResponse?.getOutInvoiceById.data?.items.forEach(item => {
      if (item.stockBarcodes.includes(barcode)) isNotAdded = false
    })
    return isNotAdded
  }

  const checkAllItemsComplete = () => {
    const items = outInvoiceResponse?.getOutInvoiceById.data?.items || []
    if (items.length === 0) return false

    return items.every(item => {
      if (item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH) {
        return !!item.batchId
      } else if (item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH) {
        if (!item.barcodeMandatory) {
          return !!item.batchId
        } else {
          return !!item.batchId && (item.stockBarcodes?.length || 0) >= item.stockQty
        }
      } else {
        // OUT_STOCK
        if (!item.barcodeMandatory) {
          // Auto-complete if stock is sufficient
          const stock = getStockOfSku(item.stockId)
          const available = stock?.qty || 0
          return available >= item.stockQty
        }
        return (item.stockBarcodes?.length || 0) >= item.stockQty
      }
    })
  }

  // Handlers
  const handleOpenBarcodeSelection = (item: TSingleSku, isBatchMode: boolean) => {
    setSelectionState({
      skuInfo: item,
      isBatchMode,
      isScanning: !isBatchMode
    })
    setFoundStocksByBarcode([])
    setIsSelectionDrawerOpen(true)
  }

  const handleSearchStock = (barcode: string) => {
    getStockByBarcode({
      variables: {
        barcode,
        warehouseId: outInvoiceResponse?.getOutInvoiceById.data?.warehouseId || ''
      },
      onCompleted(data) {
        if (data.getStocksByBarcode.data) {
          const found = data.getStocksByBarcode.data.map(stock => ({
            ...stock,
            stockBarCodes: stock.stockBarCodes
              .filter(bc => bc.includes(barcode))
              .filter(bc => removeAggregatedBarcodes(bc))
          })).filter(stock => stock.stockBarCodes.length > 0)
          setFoundStocksByBarcode(found)
        }
      }
    })
  }

  const handleAddBarcode = (barcode: string) => {
    if (!selectionState.skuInfo) return
    addItemBarcode({
      variables: {
        outInvoiceInput: {
          id: invoiceId,
          items: [{
            id: selectionState.skuInfo.id,
            barCodes: [barcode],
            stockId: selectionState.skuInfo.stockId
          }]
        }
      }
    })
  }

  const handleAddBatch = (batch: Batch) => {
    if (!selectionState.skuInfo) return
    addBatchOrigin({
      variables: {
        addBatchOriginInput: {
          id: invoiceId,
          items: [{
            itemId: selectionState.skuInfo.id,
            stockId: selectionState.skuInfo.stockId,
            batchIdOrigin: batch.id,
            height: batch.height!,
            length: batch.length!,
            width: batch.width!,
            weight: batch.weight!,
            stockQty: batch.stockQty
          }]
        }
      }
    })
  }

  const handleOpenListDrawer = (item: TSingleSku) => {
    setListState({
      skuInfo: item,
      barcodes: item.stockBarcodes
    })
    setIsListDrawerOpen(true)
  }

  const handleOpenBatchBarcodeDrawer = (item: TSingleSku) => {
    setBatchBarcodeDrawerState({
      skuInfo: item,
      batchBarcode: getBatchBarcode(item.stockId, item.batchId)
    })
    setIsBatchBarcodeDrawerOpen(true)
  }

  const columns = [
    {
      key: 'index',
      label: '#',
      width: '50px',
      render: (_: any, __: any, index: number) => <span style={{ fontWeight: 700 }}>{index + 1}</span>
    },
    {
      key: 'sku',
      label: 'SKU',
      render: (_: any, item: any) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 700 }}>{item.sku}</span>
          <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
            {item.barcodeMandatory ? 'Barcode Obligatorio' : 'Barcode Opcional'}
          </span>
        </div>
      )
    },
    {
      key: 'type',
      label: 'Tipo',
      render: (_: any, item: any) => {
        let text = ''
        if (item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK) text = 'Sacar Stock'
        if (item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH) text = 'Sacar Lote'
        if (item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH) text = 'Sacar Stock de Lote'
        return (
          <div>
            <p style={{ fontWeight: 600 }}>{item.productType === ProductTypeEnum.UNIT ? 'Unidad' : 'Lote'}</p>
            <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>{text}</p>
          </div>
        )
      }
    },
    {
      key: 'stock',
      label: 'Stock Actual',
      align: 'center' as const,
      render: (_: any, item: any) => {
        const stock = getStockOfSku(item.stockId)
        const available = stock?.qty || 0
        const isShort = available < item.stockQty
        return (
          <div style={{ color: isShort ? '#dc2626' : '#16a34a', fontWeight: 600, textAlign: 'center' }}>
            <p>{available} Unidades</p>
            {isShort && <span style={{ fontSize: '0.75rem' }}>(Faltan {item.stockQty - available})</span>}
          </div>
        )
      }
    },
    {
      key: 'units',
      label: 'Progreso',
      align: 'center' as const,
      render: (_: any, item: any) => {
        // Calculate progress based on type
        let current = 0
        let max = item.stockQty

        if (item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH) {
          current = item.batchId ? item.stockQty : 0
          max = item.stockQty
        } else if (item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH && !item.barcodeMandatory) {
          current = item.batchId ? item.stockQty : 0
          max = item.stockQty
        } else {
          current = item.stockBarcodes?.length || 0
        }

        const percentage = max > 0 ? (current / max) * 100 : 0

        // Custom Circular Progress (SVG)
        const radius = 20
        const circumference = 2 * Math.PI * radius
        const offset = circumference - (percentage / 100) * circumference

        return (
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', width: '100%', gap: '8px' }}>
            <div style={{ position: 'relative', width: '50px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <svg width="50" height="50" viewBox="0 0 50 50" style={{ transform: 'rotate(-90deg)' }}>
                <circle
                  cx="25" cy="25" r={radius}
                  stroke="#e5e7eb" strokeWidth="4" fill="none"
                />
                <circle
                  cx="25" cy="25" r={radius}
                  stroke={percentage === 100 ? '#10b981' : '#3b82f6'}
                  strokeWidth="4" fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '10px', color: percentage === 100 ? '#10b981' : '#3b82f6' }}>
                {Math.round(percentage)}%
              </div>
            </div>
            <span style={{
              fontSize: '0.75rem',
              color: '#6b7280',
              fontWeight: 500,
              whiteSpace: 'nowrap'
            }}>
              {current}/{max} unidades
            </span>
          </div>
        )

      }
    },
    {
      key: 'assigned',
      label: 'Asignado',
      align: 'center' as const,
      render: (_: any, item: any) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
          {(item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH || item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH) && item.batchId && (
            <button
              type="button"
              onClick={() => handleOpenBatchBarcodeDrawer(item)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '4px 12px',
                backgroundColor: '#eff6ff',
                color: '#2563eb',
                borderRadius: '9999px',
                border: '1px solid #bfdbfe',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {getBatchBarcode(item.stockId, item.batchId)}
              <EyeIcon style={{ width: '14px', height: '14px' }} />
            </button>
          )}

          {(item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK || item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH) && item.stockBarcodes.length > 0 && (
            <button
              type="button"
              onClick={() => handleOpenListDrawer(item)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '4px 12px',
                backgroundColor: '#eff6ff',
                color: '#2563eb',
                borderRadius: '9999px',
                border: '1px solid #bfdbfe',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}>
              {item.stockBarcodes.length} códigos
              <EyeIcon style={{ width: '14px', height: '14px' }} />
            </button>
          )}
        </div>
      )
    },
    {
      key: 'status',
      label: 'Estado',
      align: 'center' as const,
      render: (_: any, item: any) => {
        let isComplete = false
        if (item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH) {
          isComplete = !!item.batchId
        } else if (item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH) {
          if (!item.barcodeMandatory) {
            isComplete = !!item.batchId
          } else {
            isComplete = !!item.batchId && (item.stockBarcodes?.length || 0) >= item.stockQty
          }
        } else {
          // OUT_STOCK
          if (!item.barcodeMandatory) {
            const stock = getStockOfSku(item.stockId)
            const available = stock?.qty || 0
            isComplete = available >= item.stockQty
          } else {
            isComplete = (item.stockBarcodes?.length || 0) >= item.stockQty
          }
        }

        return (
          <StatusBadge status={isComplete ? 'success' : 'warning'}>
            {isComplete ? 'Completado' : 'Pendiente'}
          </StatusBadge>
        )
      }
    },
    {
      key: 'actions',
      label: 'Acciones',
      align: 'center' as const,
      render: (_: any, item: any) => (
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
          {item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK && (
            <Button
              size="sm"
              variant="outline" // Changing to flat to match HeroUI style mapping if our custom button supports it, or keep secondary but override styles
              disabled={item.isReadyToDiscountProcess || isDiscounted}
              onClick={() => handleOpenBarcodeSelection(item, false)}
              icon={<QrCodeIcon style={{ width: '16px', height: '16px' }} />}
              style={{
                backgroundColor: (item.isReadyToDiscountProcess || isDiscounted) ? '#f3f4f6' : '#eff6ff',
                color: (item.isReadyToDiscountProcess || isDiscounted) ? '#9ca3af' : '#2563eb',
                borderColor: (item.isReadyToDiscountProcess || isDiscounted) ? '#e5e7eb' : '#bfdbfe',
                fontWeight: 600,
                borderRadius: '8px'
              }}
            >
              Código
            </Button>
          )}

          {item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH && (
            <Button
              size="sm"
              variant="outline"
              disabled={!!item.batchId || isDiscounted}
              onClick={() => handleOpenBarcodeSelection(item, true)}
              icon={<CubeIcon style={{ width: '16px', height: '16px' }} />}
              style={{
                background: (!!item.batchId || isDiscounted) ? '#f3f4f6' : '#eff6ff',
                color: (!!item.batchId || isDiscounted) ? '#9ca3af' : '#2563eb',
                borderColor: (!!item.batchId || isDiscounted) ? '#e5e7eb' : '#bfdbfe',
                fontWeight: 600,
                borderRadius: '8px'
              }}
            >
              Lote
            </Button>
          )}

          {item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH && (
            <>
              <Button
                size="sm"
                variant="outline"
                disabled={!!item.batchId || isDiscounted}
                onClick={() => handleOpenBarcodeSelection(item, true)}
                icon={<CubeIcon style={{ width: '16px', height: '16px' }} />}
                style={{
                  background: (!!item.batchId || isDiscounted) ? '#f3f4f6' : '#eff6ff',
                  color: (!!item.batchId || isDiscounted) ? '#9ca3af' : '#2563eb',
                  borderColor: (!!item.batchId || isDiscounted) ? '#e5e7eb' : '#bfdbfe',
                  fontWeight: 600,
                  borderRadius: '8px'
                }}
              >
                Lote
              </Button>
              <Button
                size="sm"
                variant="secondary"
                disabled={item.isReadyToDiscountProcess || !item.batchId || isDiscounted}
                onClick={() => handleOpenBarcodeSelection(item, false)}
                icon={<QrCodeIcon style={{ width: '16px', height: '16px' }} />}
                style={{
                  background: (item.isReadyToDiscountProcess || !item.batchId || isDiscounted) ? '#f3f4f6' : '#eff6ff',
                  color: (item.isReadyToDiscountProcess || !item.batchId || isDiscounted) ? '#9ca3af' : '#2563eb',
                  borderColor: (item.isReadyToDiscountProcess || !item.batchId || isDiscounted) ? '#e5e7eb' : '#bfdbfe',
                  fontWeight: 600,
                  borderRadius: '8px'
                }}
              >
                Código
              </Button>
            </>
          )}
        </div>
      )
    }
  ].filter(col => {
    if (col.key === 'actions') return isFormEditable
    return true
  })



  return (
    <div style={{ width: '100%', paddingBottom: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
        <button
          onClick={() => router.back()}
          type="button"
          style={{
            marginRight: '1rem',
            padding: '0.5rem',
            borderRadius: '9999px',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            color: '#374151'
          }}
          className="hover:bg-gray-100 transition-colors"
        >
          <ArrowLeftIcon style={{ width: '24px', height: '24px' }} />
        </button>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0, color: '#111827' }}>Stock de Salida</h1>
          <div style={{ display: 'flex', gap: '1rem', color: '#6b7280', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            <span>{invoiceNumber}</span>
            <span>•</span>
            <span>{warehouseName}</span>
            <span>•</span>
            <span>{(() => {
              const d = new Date(outInvoiceResponse?.getOutInvoiceById.data?.createdAt || Date.now())
              return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`
            })()}</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <Table
          columns={columns}
          data={outInvoiceResponse?.getOutInvoiceById.data?.items || []}
          loading={loadingInvoiceQuery || loadingStocks}
          striped
          hoverable
        />
      </div>

      {isFormEditable && (
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            size="lg"
            variant="primary"
            onClick={() => {
              console.log('Button Descontar Clicked')
              const validation = validateStockAvailability()
              console.log('Validation Result:', validation)
              if (!validation.isValid) {
                console.log('Validation Failed. Missing items:', validation.missingItems)
                setMissingItems(validation.missingItems)
                setIsStockValidationOpen(true)
              } else {
                console.log('Validation Passed. Opening Confirm Modal')
                setIsConfirmDiscountOpen(true)
              }
            }}
            disabled={!checkAllItemsComplete() || outInvoiceResponse?.getOutInvoiceById.data?.isStockDiscounted}
            isLoading={loadingDiscount}
          >
            Descontar Stock
          </Button>
        </div>
      )}

      {/* Drawers */}
      <BarcodeSelectionDrawer
        isOpen={isSelectionDrawerOpen}
        onClose={() => setIsSelectionDrawerOpen(false)}
        skuInfo={selectionState.skuInfo}
        isBatchMode={selectionState.isBatchMode}
        isScanning={selectionState.isScanning}
        stockData={getStockOfSku(selectionState.skuInfo?.stockId || '')}
        onAddBarcode={handleAddBarcode}
        onAddBatch={handleAddBatch}
        onSearchStockByBarcode={handleSearchStock}
        foundStocksByBarcode={foundStocksByBarcode}
        loadingSearch={loadingSearch}
      />

      <BarcodeListDrawer
        isOpen={isListDrawerOpen}
        onClose={() => setIsListDrawerOpen(false)}
        skuInfo={listState.skuInfo ? {
          sku: listState.skuInfo.sku,
          productTitle: getStockOfSku(listState.skuInfo.stockId)?.productInfo?.productTitle || '',
          productType: 'UNIT'
        } : null}
        barcodes={outInvoiceResponse?.getOutInvoiceById.data?.items.find(i => i.id === listState.skuInfo?.id)?.stockBarcodes || []}
        isEditable={isFormEditable}
        onRemoveBarcode={(barcode) => {
          if (listState.skuInfo) {
            removeItemBarcode({
              variables: {
                outInvoiceInput: {
                  id: invoiceId,
                  items: [{
                    id: listState.skuInfo.id,
                    barCodes: [barcode],
                    stockId: listState.skuInfo.stockId
                  }]
                }
              }
            })
          }
        }}
        loadingRemove={loadingRemoveItem}
      />

      <BatchBarcodeDrawer
        isOpen={isBatchBarcodeDrawerOpen}
        onClose={() => setIsBatchBarcodeDrawerOpen(false)}
        skuInfo={batchBarcodeDrawerState.skuInfo}
        batchBarcode={batchBarcodeDrawerState.batchBarcode}
        isEditable={isFormEditable}
        onRemove={() => {
          if (batchBarcodeDrawerState.skuInfo) {
            removeBatchOrigin({
              variables: {
                removeBatchOriginInput: {
                  id: invoiceId,
                  items: [{
                    itemId: batchBarcodeDrawerState.skuInfo.id,
                    stockId: batchBarcodeDrawerState.skuInfo.stockId
                  }]
                }
              }
            })
            setIsBatchBarcodeDrawerOpen(false)
          }
        }}
      />

      {/* Modals using Custom Components */}
      <Modal
        isOpen={isStockValidationOpen}
        onClose={() => setIsStockValidationOpen(false)}
        title="Stock Insuficiente"
        size="md"
      >
        <div className="flex flex-col gap-4">
          <p>No hay suficiente stock para completar la operación:</p>
          <div style={{ maxHeight: '300px', overflowY: 'auto', display: 'grid', gap: '0.5rem' }}>
            {missingItems.map((item, idx) => (
              <div key={idx} style={{ padding: '0.5rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.375rem' }}>
                <p style={{ fontWeight: 700 }}>SKU: {item.sku}</p>
                <p>Requerido: {item.required} | Disponible: {item.available}</p>
                <p style={{ color: '#dc2626', fontWeight: 600 }}>Faltante: {item.missing}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button onClick={() => setIsStockValidationOpen(false)}>Entendido</Button>
          </div>
        </div>
      </Modal>

      <ConfirmModal
        isOpen={isConfirmDiscountOpen}
        onClose={() => setIsConfirmDiscountOpen(false)}
        onConfirm={() => {
          console.log('Confirmar Descuento Clicked')
          discountStock({ variables: { outInvoiceId: invoiceId } }).catch(err => console.error('Mutation Call Error:', err))
        }}
        title="Confirmar Descuento"
        message="¿Está seguro que desea descontar el stock de esta factura? Esta acción no se puede deshacer."
        confirmText="Confirmar"
        cancelText="Cancelar"
        variant="primary" // Logic seems to imply primary action, but could be 'danger' if it's destructive. Original was primary logic but danger color? Original Confirm button: color="primary". Wait, Modal Content said "primary" for confirm.
        // Actually original ConfirmModal had cancel as danger/light and Confirm as primary.
        // My ConfirmModal uses variant for the Confirm button. I'll use primary.
        isLoading={loadingDiscount}
      />

    </div>
  )
}

export default RegisterOutInvoceForm
