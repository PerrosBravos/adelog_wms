import React, { ChangeEvent, useEffect, useRef, useState } from 'react'
import { Table, StatusBadge } from '@/components/molecules/Table'
import {
  GetStockByIdQuery, GetStockByIdQueryVariables, GetStocksByBarcodeQuery, StatusEnum, useAddItemsBarcodeOfStockReceptionMutation,
  useAddStockFromStockReceptionMutation, useGetStocksByBarcodeLazyQuery, useGetWarehousesQuery,
  useRemoveItemBarcodesOfStockReceptionMutation, useGetStockReceptionByIdQuery,
  GetStockReceptionByIdQuery, ProductTypeEnum,
  useRemoveBatchBarcodeOfStockReceptionMutation
} from '@/graphql/graphql-types'
import IconSelector from '@/components/molecules/IconSelector'
import client from '@/graphql/apollo-client'
import { GET_STOCK_BY_ID } from '@/utils/queries'
import Modal from '@/components/organisms/Modal'
import AddBatchDrawer from '@/components/organisms/AddBatchDrawer'
import BatchBarcodeDrawer from '@/components/organisms/BatchBarcodeDrawer'
import Input from '@/components/molecules/Input'

import { Button, IconButton } from '@/components/atoms/Button'
import Message from '@/lib/message'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { useRouter } from 'next/router'
import { STOCK_RECEPTIONS_ROUTE } from '@/utils/routes'
import { ArchiveBoxIcon, WrenchIcon, QrCodeIcon, CubeIcon, EyeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'
import { generateMultipleEAN13Async } from '@/utils/barcode-generator'
import { generateBarcodeGridPDF } from '@/utils/pdf-generator'

const LoadingSpinner = () => (
  <span className="btn__spinner" style={{ position: 'relative', width: '1.5em', height: '1.5em', display: 'inline-block' }}>
    <svg className="btn__spinner-icon" viewBox="0 0 24 24">
      <circle
        className="btn__spinner-circle"
        cx="12"
        cy="12"
        r="10"
        fill="none"
        strokeWidth="3"
        style={{ stroke: 'currentColor' }}
      />
    </svg>
  </span>
)

const ProgressCircle = ({ current, max, isComplete, showLabel = true, label }: { current: number, max: number, isComplete?: boolean, showLabel?: boolean, label?: string }) => {
  const percentage = max > 0 ? (current / max) * 100 : 0
  const radius = 20
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference
  const color = (isComplete ?? percentage >= 100) ? '#10b981' : '#3b82f6'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
      <div style={{ position: 'relative', width: '50px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <svg width="50" height="50" viewBox="0 0 50 50" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="25" cy="25" r={radius} stroke="#e5e7eb" strokeWidth="4" fill="none" />
          <circle
            cx="25" cy="25"
            r={radius}
            stroke={color}
            strokeWidth="4"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '10px', color: color }}>
          {Math.round(percentage)}%
        </div>
      </div>
      {showLabel && (
        <span style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: 500, whiteSpace: 'nowrap' }}>
          {label || `${current}/${max} unidades`}
        </span>
      )}
    </div>
  )
}

type TSkuStock = NonNullable<GetStockByIdQuery['getStockById']['data']>

type TSingleSku = NonNullable<GetStockReceptionByIdQuery['getStockReceptionById']['data']>['items'][0]

type TStockByBarcode = NonNullable<NonNullable<GetStocksByBarcodeQuery['getStocksByBarcode']>['data']>

type TUpdateInvoiceItem = {
  visible: boolean
  skuInfo: TSingleSku | null
  barcode: string | null
  isScanning: boolean
}

type TBarcodeModal = {
  visible: boolean
  barcodes: string[]
  item: TSingleSku | null
}

type TBatchBarcodeModal = {
  visible: boolean
  item: TSingleSku | null
  isScanning?: boolean
}

type TViewBatchBarcodeModal = {
  visible: boolean
  item: TSingleSku | null
}

type TGeneratedBarcodesModal = {
  visible: boolean
  item: TSingleSku | null
  barcodes: string[]
}

type TRegisterStockReceptionFormProps = {
  stockReceptionId: string
  isEditable?: boolean
}

const RegisterStockReceptionForm: React.FC<TRegisterStockReceptionFormProps> = ({ stockReceptionId, isEditable = true }) => {
  const [loadingStocks, setLoadingStocks] = useState(false)
  const [updateBarcodeModal, setUpdateBarcodeModal] = useState<TUpdateInvoiceItem>({
    visible: false,
    skuInfo: null,
    barcode: null,
    isScanning: false
  })
  const [barcodeModal, setBarcodeModal] = useState<TBarcodeModal>({
    visible: false,
    barcodes: [],
    item: null
  })
  const [batchBarcodeModal, setBatchBarcodeModal] = useState<TBatchBarcodeModal>({
    visible: false,
    item: null,
    isScanning: false
  })

  const [isBatchBarcodeDrawerOpen, setIsBatchBarcodeDrawerOpen] = useState(false)
  const [viewBatchBarcodeModal, setViewBatchBarcodeModal] = useState<TViewBatchBarcodeModal>({
    visible: false,
    item: null
  })
  const [generatedBarcodesModal, setGeneratedBarcodesModal] = useState<TGeneratedBarcodesModal>({
    visible: false,
    item: null,
    barcodes: []
  })
  const [isGeneratingBarcodes, setIsGeneratingBarcodes] = useState(false)
  const [skuStocks, setSkuStocks] = useState<TSkuStock[]>([])
  const [barcodesFinded, setBarcodesFinded] = useState<TStockByBarcode>([])
  const [discountStockConfirmationModal, setDiscountStockConfirmationModal] = useState(false)
  const router = useRouter()
  const barcodeInputRef = useRef<HTMLInputElement | null>(null)
  const debounce = useDebounce
  useEffect(() => {
    let barcodeScan = ''
    const handleKeyPress = (event: KeyboardEvent) => {
      console.log(`key: ${event.key}, code: ${event.code}, keyCode: ${event.keyCode}`)
      if (updateBarcodeModal.visible && event.code === 'Enter' && barcodeScan.length > 0) {
        setUpdateBarcodeModal(state => ({ ...state, barcode: barcodeScan }))
        barcodeInputRef.current!.value = barcodeScan
        onHandleAddItemToBarcode(barcodeScan)
        return
      }

      if (event.keyCode === 16) return
      // only allow numbers and letters
      // avoid Enter key
      if (event.key.length === 0 || event.key.length > 1) return
      barcodeScan += event.key

      setTimeout(() => {
        console.log('DELETED:')
        barcodeScan = ''
      }, 1000)
    }

    window.addEventListener('keydown', handleKeyPress)
    barcodeInputRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [updateBarcodeModal.visible, batchBarcodeModal.visible])

  const { data: warehousesResponse } = useGetWarehousesQuery({
    variables: {
      paginationInput: {
        page: 1
      }
    },
    onError(error) {
      console.log('🚀 ~ file: index.tsx:39 ~ onError ~ error:', error)
    }
  })
  const { data: stockReceptionResponse, loading: loadingInvoiceQuery, refetch: refetchOutInvoice } = useGetStockReceptionByIdQuery({
    fetchPolicy: 'network-only',
    variables: {
      id: stockReceptionId!.toString()
    },
    async onCompleted(data) {
      setLoadingStocks(true)
      const stocks: TSkuStock[] = []
      if (!data?.getStockReceptionById.data) return
      const stocksIds: string[] = data?.getStockReceptionById.data?.items.map(item => (item.stockId))
      setLoadingStocks(true)
      await Promise.all(stocksIds.map(async stockId => {
        try {
          const { data } = await client.query<GetStockByIdQuery, GetStockByIdQueryVariables>({
            query: GET_STOCK_BY_ID,
            variables: {
              getStockByIdId: stockId
            }
          })
          if (data.getStockById.data) {
            stocks.push(data.getStockById.data)
          }
        } catch (error) {
          console.log('🚀 ~ file: index.tsx:49 ~ getStocks ~ error:', error)
        }
      }))
      setSkuStocks(stocks)
      setLoadingStocks(false)
    },
    onError(error) {
      console.log('🚀 ~ file: index.tsx:14 ~ onError ~ error:', error)
    }
  })
  /* useEffect(() => {
    if (isEditable && stockReceptionResponse?.getStockReceptionById.data) {
      if (stockReceptionResponse?.getStockReceptionById.data.isStockAdded) router.back()
    }
  }, [stockReceptionResponse?.getStockReceptionById.data]) */

  const isFormEditable = isEditable && !stockReceptionResponse?.getStockReceptionById?.data?.isStockAdded
  const [getStockByBarcode, { loading: loadingGettingItemByBarcode }] = useGetStocksByBarcodeLazyQuery({
    fetchPolicy: 'network-only'
  })
  const [addItemBarcode, { loading: loadingAddItemBarcode }] = useAddItemsBarcodeOfStockReceptionMutation({
    onCompleted(data) {
      if (data.addItemsBarcodeOfStockReception.status !== StatusEnum.OK) {
        return Message.errorMessage(data.addItemsBarcodeOfStockReception.message)
      }
      barcodeInputRef.current!.value = ''
      refetchOutInvoice()
      Message.okMessage('Código de barras agregado a la recepción de stock')
      setUpdateBarcodeModal({
        barcode: null,
        skuInfo: null,
        visible: false,
        isScanning: false
      })
      setBarcodesFinded([])
    },
    onError(error) {
      console.log('🚀 ~ file: index.tsx:82 ~ onError ~ error:', error)
      Message.errorMessage('No se pudo agregar el código de barras')
    }
  })
  const [removeItemBarcode, { loading: loadingRemoveItemBarcode }] = useRemoveItemBarcodesOfStockReceptionMutation({
    onCompleted(data) {
      if (data.removeItemBarcodesOfStockReception.status !== StatusEnum.OK) {
        return Message.errorMessage(data.removeItemBarcodesOfStockReception.message)
      }
      refetchOutInvoice()
      Message.okMessage(data.removeItemBarcodesOfStockReception.message)
      setUpdateBarcodeModal({
        barcode: null,
        skuInfo: null,
        visible: false,
        isScanning: false
      })
      // Cerrar el modal de barcode cuando se elimina exitosamente
      setBarcodeModal({
        visible: false,
        barcodes: [],
        item: null
      })
    },
    onError(error) {
      console.log('🚀 ~ file: index.tsx:82 ~ onError ~ error:', error)
      Message.errorMessage('No se pudo eliminar el código de barras')
    }
  })
  const [addStockFromStockReception, { loading: loadingAddStockStockReception }] = useAddStockFromStockReceptionMutation({
    onError(error) {
      console.log('🚀 ~ file: index.tsx:140 ~ onError ~ error:', error)
      Message.errorMessage('Algo salio mal, no se pudo agregar el stock')
    }
  })



  const [removeBatchBarcode, { loading: loadingRemoveBatchBarcode }] = useRemoveBatchBarcodeOfStockReceptionMutation({
    onCompleted(data) {
      if (data.removeBatchBarcodeOfStockReception.status !== StatusEnum.OK) {
        return Message.errorMessage(data.removeBatchBarcodeOfStockReception.message)
      }
      refetchOutInvoice()
      Message.okMessage('Código de barras del lote eliminado exitosamente')
      setIsBatchBarcodeDrawerOpen(false)
      setViewBatchBarcodeModal({
        visible: false,
        item: null
      })
    },
    onError(error) {
      console.log('🚀 ~ file: index.tsx:140 ~ onError ~ error:', error)
      Message.errorMessage('No se pudo eliminar el código de barras del lote')
    }
  })
  function getStockOfSku(stockId: string) {
    return skuStocks.find(skuStock => skuStock.id === stockId)
  }
  function removeAggregatedBarcodes(barcode: string) {
    let isNotAdded = true
    const stockReceptionItems = stockReceptionResponse?.getStockReceptionById.data?.items || []
    stockReceptionItems.forEach(stockReceptionItem => {
      stockReceptionItem?.stockBarcodes.forEach(stockBarcode => {
        if (barcode === stockBarcode) isNotAdded = false
      })
    })
    return isNotAdded
  }
  useEffect(() => {
    if (!stockReceptionResponse?.getStockReceptionById?.data) return
    const stocksIds: string[] = stockReceptionResponse?.getStockReceptionById.data?.items.map(item => (item.stockId))
    const getStocks = async (stocksIds: string[]) => {
      const stocks: TSkuStock[] = []
      setLoadingStocks(true)
      await Promise.all(stocksIds.map(async stockId => {
        try {
          const { data } = await client.query<GetStockByIdQuery, GetStockByIdQueryVariables>({
            query: GET_STOCK_BY_ID,
            variables: {
              getStockByIdId: stockId
            }
          })
          if (data.getStockById.data) {
            stocks.push(data.getStockById.data)
          }
        } catch (error) {
          console.log('🚀 ~ file: index.tsx:49 ~ getStocks ~ error:', error)
        }
      }))
      setSkuStocks(stocks)
      setLoadingStocks(false)
    }
    getStocks(stocksIds)
  }, [stockReceptionResponse])

  const onHandleAddItemToBarcode = (barcode: string) => {
    getStockByBarcode({
      variables: {
        barcode
      },
      onCompleted(data) {
        if (Array.isArray(data.getStocksByBarcode.data) && data.getStocksByBarcode.data.length === 0) {
          addItemBarcode({
            variables: {
              stockReceptionInput: {
                id: stockReceptionId,
                items: [{
                  barCodes: [barcode],
                  stockId: updateBarcodeModal.skuInfo!.stockId,
                  id: updateBarcodeModal.skuInfo!.id
                }]
              }
            }
          })
        } else if (data.getStocksByBarcode.data) {
          setBarcodesFinded(data.getStocksByBarcode.data.map(itemOnStock => {
            return {
              ...itemOnStock,
              stockBarCodes: itemOnStock.stockBarCodes
                .filter(barcode => barcode.includes(barcodeInputRef.current?.value || ''))
                .filter(barcode => removeAggregatedBarcodes(barcode))
            }
          }).filter(item => item.stockBarCodes.length > 0))
        } else setBarcodesFinded([])
      }
    })
  }
  const onHandleChangeBarcode = (event: ChangeEvent<HTMLInputElement>) => {
    setUpdateBarcodeModal(state => ({ ...state, barcode: event.target.value }))
    if (event.target.value.length > 2 && warehousesResponse?.getWarehouses.data) {
      getStockByBarcode({
        variables: {
          barcode: event.target.value
        },
        onCompleted(data) {
          if (data.getStocksByBarcode.data) {
            setBarcodesFinded(data.getStocksByBarcode.data.map(itemOnStock => {
              return {
                ...itemOnStock,
                stockBarCodes: itemOnStock.stockBarCodes
                  .filter(barcode => barcode.includes(barcodeInputRef.current?.value || ''))
                  .filter(barcode => removeAggregatedBarcodes(barcode))
              }
            }).filter(item => item.stockBarCodes.length > 0))
          }
        }
      })
    } else setBarcodesFinded([])
  }
  const onHandleSearchBarcode = debounce(onHandleChangeBarcode)
  const onHandleCloseAddBarcodeModal = () => {
    setUpdateBarcodeModal({
      visible: false,
      barcode: null,
      skuInfo: null,
      isScanning: false
    })
    setBarcodesFinded([])
  }
  const onHandleClickRemoveItemBarcode = (barcode: string, stockId: string, id: string) => {
    removeItemBarcode({
      variables: {
        stockReceptionInput: {
          id: stockReceptionId,
          items: [{
            barCodes: [barcode],
            stockId,
            id
          }]
        }
      }
    })
  }

  const onHandleOpenBarcodeModal = (item: TSingleSku) => {
    setBarcodeModal({
      visible: true,
      barcodes: item.stockBarcodes,
      item
    })
  }

  const onHandleCloseBarcodeModal = () => {
    setBarcodeModal({
      visible: false,
      barcodes: [],
      item: null
    })
  }

  const onHandleCloseBatchBarcodeModal = () => {
    setBatchBarcodeModal({
      visible: false,
      item: null,
      isScanning: false
    })
    setBarcodesFinded([])
    if (barcodeInputRef.current) {
      barcodeInputRef.current.value = ''
    }
  }



  const onHandleRemoveBatchBarcode = () => {
    if (!viewBatchBarcodeModal.item || !viewBatchBarcodeModal.item.batchBarcode) return

    removeBatchBarcode({
      variables: {
        stockReceptionInput: {
          id: stockReceptionId,
          barcodes: [viewBatchBarcodeModal.item.batchBarcode]
        }
      }
    })
  }



  const onHandleOpenViewBatchBarcodeModal = (item: TSingleSku) => {
    setViewBatchBarcodeModal({ visible: true, item })
    setIsBatchBarcodeDrawerOpen(true)
  }

  const onHandleCloseViewBatchBarcodeModal = () => {
    setIsBatchBarcodeDrawerOpen(false)
    setViewBatchBarcodeModal({
      visible: false,
      item: null
    })
  }

  const onHandleGenerateBarcodes = async (item: TSingleSku) => {
    const requiredBarcodes = item.stockQty - item.stockBarcodes.length
    if (requiredBarcodes <= 0) {
      Message.errorMessage('Ya tienes todos los códigos de barras necesarios')
      return
    }

    setIsGeneratingBarcodes(true)
    try {
      const generatedBarcodes = await generateMultipleEAN13Async(requiredBarcodes)
      setGeneratedBarcodesModal({
        visible: true,
        item,
        barcodes: generatedBarcodes
      })
    } catch (error) {
      Message.errorMessage('Error al generar códigos de barras')
      console.error('Error generating barcodes:', error)
    } finally {
      setIsGeneratingBarcodes(false)
    }
  }

  const onHandleCloseGeneratedBarcodesModal = () => {
    setGeneratedBarcodesModal({
      visible: false,
      item: null,
      barcodes: []
    })
  }

  const onHandleDownloadBarcodesPDF = () => {
    if (generatedBarcodesModal.barcodes.length > 0) {
      const filename = `codigos-barras-${generatedBarcodesModal.item?.sku}-${new Date().toISOString().split('T')[0]}.pdf`
      generateBarcodeGridPDF(generatedBarcodesModal.barcodes, filename)
      Message.okMessage('PDF descargado exitosamente')
    }
  }

  const onHandleAddGeneratedBarcodes = () => {
    if (!generatedBarcodesModal.item || generatedBarcodesModal.barcodes.length === 0) return

    addItemBarcode({
      variables: {
        stockReceptionInput: {
          id: stockReceptionId,
          items: [{
            barCodes: generatedBarcodesModal.barcodes,
            stockId: generatedBarcodesModal.item.stockId,
            id: generatedBarcodesModal.item.id
          }]
        }
      },
      onCompleted: (data) => {
        if (data.addItemsBarcodeOfStockReception.status !== StatusEnum.OK) {
          return Message.errorMessage(data.addItemsBarcodeOfStockReception.message)
        }
        Message.okMessage('Códigos de barras agregados exitosamente')
        refetchOutInvoice()
        onHandleCloseGeneratedBarcodesModal()
      }
    })
  }

  const onHandleClickAddStock = () => {
    addStockFromStockReception({
      variables: {
        stockReceptionId
      },
      onCompleted(data) {
        if (data.addStockFromStockReception.status !== StatusEnum.OK) {
          return Message.errorMessage(data.addStockFromStockReception.message)
        }
        Message.okMessage(data.addStockFromStockReception.message)
        router.push(STOCK_RECEPTIONS_ROUTE.url)
      }
    })
  }
  return (
    <div style={{ width: '100%' }}>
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
            color: '#374151',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <ArrowLeftIcon style={{ width: '24px', height: '24px' }} />
        </button>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0, color: '#111827' }}>Recepción de Stock</h1>
          <div style={{ display: 'flex', gap: '1rem', color: '#6b7280', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            <span>{stockReceptionResponse?.getStockReceptionById.data?.invoiceNumber}</span>
            <span>•</span>
            <span>{stockReceptionResponse?.getStockReceptionById.data?.warehouse?.name}</span>
            <span>•</span>
            <span>
              {(() => {
                const dateVal = stockReceptionResponse?.getStockReceptionById.data?.createdAt
                if (!dateVal) return ''
                const d = new Date(dateVal)
                return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`
              })()}
            </span>
          </div>
        </div>
      </div>
      <Table
        columns={[
          {
            key: 'index',
            label: '#',
            width: '50px',
            render: (_: any, __: any, index: number) => <span style={{ fontWeight: 700 }}>{index + 1}</span>
          },
          {
            key: 'sku',
            label: 'Sku',
            render: (_: any, item: any) => (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: 700, fontSize: '1rem', color: '#111827' }}>
                  {item.sku}
                  <span style={{ marginLeft: '0.5rem', fontSize: '0.875rem', fontWeight: 400, color: '#6b7280' }}>
                    ({item.productType === ProductTypeEnum.UNIT ? 'Unidad' : 'Lote'})
                  </span>
                </span>
                <span style={{ fontSize: '0.75rem', marginTop: '0.25rem', fontWeight: 600, color: '#4b5563' }}>
                  {getStockOfSku(item.stockId)?.barcodeMandatory ? 'Código de barras obligatorio' : 'Código de barras opcional'}
                </span>
              </div>
            )
          },
          {
            key: 'stock',
            label: 'Stock',
            render: (_: any, item: any) => (
              <div style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', color: '#111827', fontWeight: 600 }}>
                {item.productType === ProductTypeEnum.UNIT ? (
                  <>
                    <WrenchIcon style={{ width: '20px', height: '20px' }} />
                    <p>Unidades: {item.stockQty}</p>
                  </>
                ) : (
                  <>
                    <ArchiveBoxIcon style={{ width: '20px', height: '20px' }} />
                    <p>Unidades en el lote: {item.stockQty}</p>
                  </>
                )}
              </div>
            )
          },
          {
            key: 'batches',
            label: 'Lotes',
            align: 'center',
            render: (_: any, item: any) => (
              <div style={{ width: '6rem', margin: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {item.productType === ProductTypeEnum.UNIT ? (
                  <p>N/A</p>
                ) : (
                  <ProgressCircle
                    current={item.batchBarcode ? 1 : 0}
                    max={1}
                    label={`${item.batchBarcode ? 1 : 0}/1`}
                  />
                )}
              </div>
            )
          },
          {
            key: 'units',
            label: 'Unidades',
            align: 'center',
            render: (_: any, item: any) => {
              const isMandatory = getStockOfSku(item.stockId)?.barcodeMandatory
              const current = !isMandatory ? item.stockQty : item.stockBarcodes.length
              return (
                <div style={{ width: '6rem', margin: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ProgressCircle
                    current={current}
                    max={item.stockQty}
                  />
                </div>
              )
            }
          },
          {
            key: 'barcodes',
            label: 'Códigos de barras',
            align: 'center',
            render: (_: any, item: any) => (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                {item.batchBarcode && (
                  <button
                    type="button"
                    onClick={() => onHandleOpenViewBatchBarcodeModal(item)}
                    style={{
                      outline: 'none', padding: '4px 12px', display: 'flex', alignItems: 'center', gap: '0.5rem',
                      backgroundColor: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', borderRadius: '9999px',
                      cursor: 'pointer', fontSize: '13px', fontWeight: 600
                    }}
                  >
                    <span>Lote: {item.batchBarcode}</span>
                    <EyeIcon style={{ width: '14px', height: '14px' }} />
                  </button>
                )}
                {item.stockBarcodes.length === 0 && !item.batchBarcode && (
                  <p style={{ textAlign: 'center', fontSize: '0.875rem', color: '#6b7280' }}>Ningún código agregado</p>
                )}
                {item.stockBarcodes.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onHandleOpenBarcodeModal(item)}
                    style={{
                      outline: 'none', padding: '4px 12px', display: 'flex', alignItems: 'center', gap: '0.5rem',
                      backgroundColor: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', borderRadius: '9999px',
                      cursor: 'pointer', fontSize: '13px', fontWeight: 600
                    }}
                  >
                    <span>{item.stockBarcodes.length} codigo(s)</span>
                    <EyeIcon style={{ width: '14px', height: '14px' }} />
                  </button>
                )}
              </div>
            )
          },
          {
            key: 'status',
            label: 'Estado',
            align: 'center',
            render: (_: any, item: any) => (
              <StatusBadge status={item.isReadyToAddedProcess ? 'success' : 'warning'}>
                {item.isReadyToAddedProcess ? 'Completado' : 'Códigos faltantes'}
              </StatusBadge>
            )
          },
          ...(isFormEditable ? [{
            key: 'actions',
            label: 'Agregar',
            align: 'center',
            render: (_: any, item: any) => {
              const disabledAddStock = item.isReadyToAddedProcess || !getStockOfSku(item.stockId)?.barcodeMandatory
              const disabledAutoGenerate = isGeneratingBarcodes
              const disabledAddStockBatch = !getStockOfSku(item.stockId)?.barcodeMandatory ? true : (item.stockBarcodes.length === item.stockQty)
              const disabledAddBatch = getStockOfSku(item.stockId)?.barcodeMandatory ? (!!item.batchBarcode) : item.isReadyToAddedProcess

              const getButtonStyle = (isDisabled: boolean, color: 'blue' | 'green' = 'blue') => {
                const bg = isDisabled ? '#f3f4f6' : (color === 'blue' ? '#eff6ff' : '#ecfdf5')
                const text = isDisabled ? '#9ca3af' : (color === 'blue' ? '#2563eb' : '#059669')
                const border = isDisabled ? '#e5e7eb' : (color === 'blue' ? '#bfdbfe' : '#a7f3d0')
                return {
                  backgroundColor: bg,
                  color: text,
                  borderColor: border,
                  fontWeight: 600,
                  borderRadius: '8px'
                }
              }

              return (
                <div className="flex items-center gap-2">
                  {item.productType === ProductTypeEnum.UNIT && (
                    <div className="flex flex-col gap-2">
                      <Button
                        disabled={disabledAddStock}
                        onClick={() => setUpdateBarcodeModal(state => ({ ...state, visible: true, isScanning: true, skuInfo: item, barcode: '' }))}
                        variant="outline"
                        size="sm"
                        icon={<QrCodeIcon style={{ width: '16px', height: '16px' }} />}
                        style={getButtonStyle(disabledAddStock)}
                      >
                        Agregar Stock
                      </Button>
                      {getStockOfSku(item.stockId)?.barcodeMandatory && item.stockBarcodes.length < item.stockQty && (
                        <Button
                          onClick={() => onHandleGenerateBarcodes(item)}
                          variant="outline"
                          size="sm"
                          isLoading={isGeneratingBarcodes}
                          disabled={disabledAutoGenerate}
                          style={getButtonStyle(disabledAutoGenerate, 'green')}
                        >
                          {isGeneratingBarcodes ? 'Generando...' : 'Auto generar stock'}
                        </Button>
                      )}
                    </div>
                  )}
                  {item.productType === ProductTypeEnum.BATCH && (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <Button
                          disabled={disabledAddStockBatch}
                          onClick={() => setUpdateBarcodeModal(state => ({ ...state, visible: true, isScanning: true, skuInfo: item, barcode: '' }))}
                          variant="outline"
                          size="sm"
                          icon={<QrCodeIcon style={{ width: '16px', height: '16px' }} />}
                          style={getButtonStyle(disabledAddStockBatch)}
                        >
                          Agregar Stock
                        </Button>
                        <Button
                          disabled={disabledAddBatch}
                          onClick={() => setBatchBarcodeModal({ visible: true, item })}
                          variant="outline"
                          size="sm"
                          icon={<CubeIcon style={{ width: '16px', height: '16px' }} />}
                          style={getButtonStyle(disabledAddBatch)}
                        >
                          Agregar Lote
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )
            }
          } as any] : [])
        ]}
        data={stockReceptionResponse?.getStockReceptionById.data?.items || []}
        loading={loadingInvoiceQuery || loadingStocks}
        emptyMessage="No hay productos a recibir"
      />
      {
        isFormEditable &&
        <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', marginTop: '32px' }}>
          <Button
            onClick={() => setDiscountStockConfirmationModal(true)}
            isLoading={loadingAddStockStockReception}
            variant='primary'
            size='lg'
            disabled={!stockReceptionResponse?.getStockReceptionById.data?.isReadyToAddToStockProcess || stockReceptionResponse?.getStockReceptionById.data?.isStockAdded}
          >
            Agregar Stock
          </Button>
        </div>
      }
      <Modal onCloseIcon onCancel={onHandleCloseAddBarcodeModal} width='large' show={updateBarcodeModal.visible}>
        <div id='add-barcode-form'>
          <h3 style={{ textAlign: 'center' }}>Registrar código de barras</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginTop: '16px' }}>
            <div style={{ width: '100%' }}>
              <p style={{ fontSize: '1.25rem', fontWeight: 600, margin: '16px 0' }}>Sku: {updateBarcodeModal.skuInfo?.sku}</p>
              <p style={{ fontWeight: 'bold' }}>Barcode</p>
              <Input refComponent={barcodeInputRef} onChange={onHandleSearchBarcode} style={{ fontSize: '20px', textAlign: 'center' }} name='barcode' placeholder='Ingrese un código de barras' required={true} />
              {updateBarcodeModal.isScanning && <p style={{ color: 'red', fontWeight: 'bold', textAlign: 'center', fontSize: '1.25rem', marginTop: '8px' }}>Por favor escanee el producto</p>}
            </div>
            <div style={{ width: '100%', backgroundColor: '#E5E7EB', height: 'fit-content', maxHeight: '60vh', padding: '16px', position: 'relative', overflowY: 'auto' }}>
              {(loadingAddItemBarcode || loadingGettingItemByBarcode) &&
                <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', backgroundColor: 'rgba(75, 85, 99, 0.25)', zIndex: 50, left: 0, top: 0 }}>
                  <span style={{ fontWeight: 600 }}>Cargando...</span>
                </div>
              }
              {barcodesFinded.length < 1 && <div>
                <p style={{ color: '#4B5563' }}>{barcodeInputRef.current?.value ? 'No se encontro ningún producto con ese barcode' : 'Ingresar código de barras'}</p>
                {
                  barcodeInputRef.current?.value && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', backgroundColor: 'white', gap: '8px', padding: '16px', borderRadius: '12px', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img style={{ display: 'block', width: '2.5rem', borderRadius: '4px' }} src='/default-product-image.png' />
                        <div>
                          <p style={{ fontWeight: 'bold', fontSize: '1rem' }}>Código de barras: {barcodeInputRef.current?.value}</p>
                        </div>
                        <Button disabled={!barcodeInputRef.current?.value || loadingAddItemBarcode || loadingGettingItemByBarcode} variant='primary' onClick={() => onHandleAddItemToBarcode(barcodeInputRef.current?.value as string)}>
                          Agregar
                        </Button>
                      </div>
                    </div>
                  )
                }
              </div>}
              {barcodesFinded?.map((stock, idx) => (
                <div key={idx}>
                  <h4 style={{ marginBottom: '12px' }}>Barcode ya existentes</h4>
                  {stock.stockBarCodes.map((barcode, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', backgroundColor: 'white', gap: '8px', padding: '16px', borderRadius: '12px', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img style={{ display: 'block', width: '2.5rem', borderRadius: '4px' }} src='/default-product-image.png' />
                        <div>
                          <p style={{ fontWeight: 'bold', color: stock.id !== updateBarcodeModal.skuInfo?.stockId ? 'red' : 'inherit' }}>Sku: {stock.sku}</p>
                          <p style={{ fontWeight: 'bold', fontSize: '1rem', color: stock.id !== updateBarcodeModal.skuInfo?.stockId ? 'red' : 'inherit' }}>Código de barras: {barcode}</p>
                          {stock.id !== updateBarcodeModal.skuInfo?.stockId && <p style={{ fontSize: '0.75rem', color: 'red' }}>Este código de barras pertenece ya esta en stock</p>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Modal>
      <Modal show={discountStockConfirmationModal} width='fit' paddingX='px-0' paddingY='py-0' onCloseIcon onCancel={() => setDiscountStockConfirmationModal(false)}>
        <div style={{ width: '100%', maxWidth: '400px', padding: '32px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            backgroundColor: '#FEF3C7',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px auto',
            color: '#D97706'
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '28px', height: '28px' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h2 style={{ textAlign: 'center', fontSize: '1.25rem', fontWeight: 600, color: '#111827', marginBottom: '8px' }}>Agregar Stock</h2>
          <p style={{ textAlign: 'center', color: '#6B7280', fontSize: '0.95rem', marginBottom: '24px' }}>
            ¿Estás seguro de que deseas agregar el stock a los almacenes? Esta acción no se puede deshacer.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Button
              onClick={() => setDiscountStockConfirmationModal(false)}
              fullWidth
              variant='outline'
              style={{ justifyContent: 'center' }}
            >
              Cancelar
            </Button>
            <Button
              onClick={onHandleClickAddStock}
              fullWidth
              variant='primary'
              style={{ justifyContent: 'center' }}
            >
              Confirmar
            </Button>
          </div>
        </div>
      </Modal>
      <Modal show={barcodeModal.visible} width='medium' onCloseIcon onCancel={loadingRemoveItemBarcode ? undefined : onHandleCloseBarcodeModal}>
        <div style={{ width: '100%' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '16px' }}>Códigos de Barras</h2>
          {barcodeModal.item && (
            <div style={{ marginBottom: '16px' }}>
              <p style={{ textAlign: 'center', color: '#4B5563' }}>SKU: {barcodeModal.item.sku}</p>
              <p style={{ textAlign: 'center', color: '#4B5563' }}>Total: {barcodeModal.barcodes.length} código{barcodeModal.barcodes.length > 1 ? 's' : ''}</p>
            </div>
          )}
          <div style={{ maxHeight: '24rem', overflowY: 'auto' }}>
            {barcodeModal.barcodes.length === 0
              ? (
                <p style={{ textAlign: 'center', color: '#6B7280' }}>No hay códigos de barras registrados</p>
              )
              : (
                <div style={{ display: 'grid', gap: '8px' }}>
                  {barcodeModal.barcodes.map((barCode, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: '#F9FAFB', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '0.875rem', color: '#6B7280' }}>#{index + 1}</span>
                        <p style={{ fontFamily: 'monospace', fontWeight: 'bold', fontSize: '1.125rem' }}>{barCode}</p>
                      </div>
                      {isEditable && (
                        <IconButton
                          type="button"
                          ariaLabel="Eliminar código"
                          variant="danger"
                          size="sm"
                          disabled={loadingRemoveItemBarcode}
                          onClick={() => {
                            if (barcodeModal.item) {
                              onHandleClickRemoveItemBarcode(barCode, barcodeModal.item.stockId, barcodeModal.item.id)
                            }
                          }}
                          icon={loadingRemoveItemBarcode ? <LoadingSpinner /> : <IconSelector name='delete' width='w-4' height='h-4' color='currentColor' />}
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
          </div>
        </div>
      </Modal>
      <AddBatchDrawer
        isOpen={batchBarcodeModal.visible}
        onClose={onHandleCloseBatchBarcodeModal}
        item={batchBarcodeModal.item}
        stockReceptionId={stockReceptionId}
        onSuccess={refetchOutInvoice}
      />
      <BatchBarcodeDrawer
        isOpen={isBatchBarcodeDrawerOpen}
        onClose={onHandleCloseViewBatchBarcodeModal}
        skuInfo={viewBatchBarcodeModal.item ? {
          sku: viewBatchBarcodeModal.item.sku,
          productTitle: getStockOfSku(viewBatchBarcodeModal.item.stockId)?.productInfo?.productTitle || '',
          productType: viewBatchBarcodeModal.item.productType
        } : null}
        batchBarcode={viewBatchBarcodeModal.item?.batchBarcode || null}
        isEditable={isFormEditable}
        onRemove={onHandleRemoveBatchBarcode}
      />
      <Modal show={generatedBarcodesModal.visible} width='large' onCloseIcon onCancel={onHandleCloseGeneratedBarcodesModal}>
        <div style={{ width: '100%' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '16px' }}>Códigos de Barras Generados</h2>
          {generatedBarcodesModal.item && (
            <div style={{ marginBottom: '16px', textAlign: 'center' }}>
              <p style={{ color: '#4B5563' }}>SKU: {generatedBarcodesModal.item.sku}</p>
              <p style={{ color: '#4B5563' }}>Cantidad generada: {generatedBarcodesModal.barcodes.length} códigos</p>
            </div>
          )}
          <div style={{ maxHeight: '24rem', overflowY: 'auto', marginBottom: '16px' }}>
            <div style={{ display: 'grid', gap: '8px' }}>
              {generatedBarcodesModal.barcodes.map((barcode, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: '#F9FAFB', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '0.875rem', color: '#6B7280' }}>#{index + 1}</span>
                    <p style={{ fontFamily: 'monospace', fontWeight: 'bold', fontSize: '1.125rem' }}>{barcode}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
            <Button
              onClick={onHandleDownloadBarcodesPDF}
              variant='secondary'
              icon={<svg xmlns="http://www.w3.org/2000/svg" className='w-4 h-4' fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>}
              style={{ backgroundColor: '#2563EB', color: 'white' }}
            >
              Descargar PDF
            </Button>
            <Button
              onClick={onHandleAddGeneratedBarcodes}
              variant='primary'
              isLoading={loadingAddItemBarcode}
              icon={<svg xmlns="http://www.w3.org/2000/svg" className='w-4 h-4' fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>}
            >
              Agregar a Recepción
            </Button>
          </div>
        </div>
      </Modal>
    </div >
  )
}

export default RegisterStockReceptionForm
