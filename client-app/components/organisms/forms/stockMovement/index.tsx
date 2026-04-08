import React, { useEffect, useRef, useState } from 'react'
import Table from '../../Table'
import {
  GetStockByIdQuery, GetStockByIdQueryVariables,
  useGetStockMovementByIdQuery,
  GetStockMovementByIdQuery, ProductTypeEnum, MovementOperationEnum, useAddBatchOriginToStockMovementMutation, useRemoveBatchOriginFromStockMovementMutation,
  useAddCodebarStockMovementMutation, useRemoveCodebarFromStockMovementMutation, useAddStockFromStockMovementMutation, StatusEnum
} from '@/graphql/graphql-types'
import IconSelector from '@/components/molecules/IconSelector'
import client from '@/graphql/apollo-client'
import { GET_STOCK_BY_ID } from '@/utils/queries'
import Modal from '../../Modal'
import Input from '@/components/molecules/Input'
import { Button, CircularProgress } from '@heroui/react'
import Message from '@/lib/message'
import { useRouter } from 'next/router'
import { ArchiveBoxIcon, WrenchIcon } from '@heroicons/react/24/outline'

type TSkuStock = NonNullable<GetStockByIdQuery['getStockById']['data']>

type TSingleSku = NonNullable<GetStockMovementByIdQuery['getStockMovementById']['data']>['items'][0]

type TUpdateInvoiceItem = {
  visible: boolean
  skuInfo: TSingleSku | null
  isScanning: boolean
  barcodes: string[]
}

type TBarcodeModal = {
  visible: boolean
  barcodes: string[]
  item: TSingleSku | null
}

type TBatchOriginModal = {
  visible: boolean
  item: TSingleSku | null
  isScanning?: boolean
}

type TViewBatchOriginModal = {
  visible: boolean
  item: TSingleSku | null
}

type TRegisterStockMovementFormProps = {
  stockMovementId: string
  isEditable?: boolean
}

const RegisterStockMovementForm: React.FC<TRegisterStockMovementFormProps> = ({ stockMovementId, isEditable = true }) => {
  const [loadingStocks, setLoadingStocks] = useState(false)
  const [updateBarcodeModal, setUpdateBarcodeModal] = useState<TUpdateInvoiceItem>({
    visible: false,
    skuInfo: null,
    isScanning: false,
    barcodes: []
  })
  const [barcodeModal, setBarcodeModal] = useState<TBarcodeModal>({
    visible: false,
    barcodes: [],
    item: null
  })
  const [batchOriginModal, setBatchOriginModal] = useState<TBatchOriginModal>({
    visible: false,
    item: null,
    isScanning: false
  })
  const [viewBatchOriginModal, setViewBatchOriginModal] = useState<TViewBatchOriginModal>({
    visible: false,
    item: null
  })
  const [skuStocks, setSkuStocks] = useState<TSkuStock[]>([])
  const [filterBarcodes, setFilterBarcodes] = useState<{ search: string, barcodes: string[] }>({ search: '', barcodes: [] })
  const [availableBatches, setAvailableBatches] = useState<Array<{id: string, batchBarcode: string, stockQty: number}>>([])
  const router = useRouter()
  const barcodeInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    let barcodeScan = ''
    const handleKeyPress = (event: KeyboardEvent) => {
      console.log(`key: ${event.key}, code: ${event.code}, keyCode: ${event.keyCode}`)
      if (updateBarcodeModal.visible && event.code === 'Enter' && barcodeScan.length > 0) {
        barcodeInputRef.current!.value = barcodeScan
        onHandleSearchAddBarcode(barcodeScan)
        return
      }
      if (batchOriginModal.visible && event.code === 'Enter' && barcodeScan.length > 0) {
        barcodeInputRef.current!.value = barcodeScan
        onHandleAddBatchOrigin(barcodeScan)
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
  }, [updateBarcodeModal.visible, batchOriginModal.visible])

  const { data: stockMovementResponse, loading: loadingMovementQuery, refetch: refetchStockMovement } = useGetStockMovementByIdQuery({
    fetchPolicy: 'network-only',
    variables: {
      id: stockMovementId!.toString()
    },
    async onCompleted (data) {
      setLoadingStocks(true)
      const stocks: TSkuStock[] = []
      if (!data?.getStockMovementById.data) return
      const stocksIds: string[] = data?.getStockMovementById.data?.items.map(item => (item.stockId))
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
    onError (error) {
      console.log('🚀 ~ file: index.tsx:14 ~ onError ~ error:', error)
    }
  })

  useEffect(() => {
    if (isEditable && stockMovementResponse?.getStockMovementById.data) {
      if (stockMovementResponse?.getStockMovementById.data.isStockMoved) router.back()
    }
  }, [stockMovementResponse?.getStockMovementById.data])

  // Mutations for stock movement operations
  const [addCodebarStockMovement, { loading: loadingAddBarcode }] = useAddCodebarStockMovementMutation()
  const [removeCodebarFromStockMovement, { loading: loadingRemoveBarcode }] = useRemoveCodebarFromStockMovementMutation()
  const [addBatchOriginToStockMovement] = useAddBatchOriginToStockMovementMutation()
  const [removeBatchOriginFromStockMovement] = useRemoveBatchOriginFromStockMovementMutation()
  const [addStockFromStockMovement, { loading: loadingAddStockMovement }] = useAddStockFromStockMovementMutation()

  function getStockOfSku (stockId: string) {
    return skuStocks.find(skuStock => skuStock.id === stockId)
  }

  const onHandleAddItemToBarcode = async (barcode: string) => {
    if (!updateBarcodeModal.skuInfo) return
    if (barcode) {
      // Add barcode to stock movement
      try {
        await addCodebarStockMovement({
          variables: {
            addBarcodesInput: {
              id: stockMovementId,
              items: [{
                id: updateBarcodeModal.skuInfo!.id,
                stockId: updateBarcodeModal.skuInfo!.stockId,
                barCodes: [barcode]
              }]
            }
          },
          onCompleted (data) {
            if (data?.addCodebarStockMovement.status === StatusEnum.OK) {
              Message.okMessage(data?.addCodebarStockMovement.message || 'Código de barras agregado exitosamente')
              refetchStockMovement()
              onHandleCloseAddBarcodeModal()
            } else {
              Message.errorMessage(data?.addCodebarStockMovement.message || 'Error al agregar código de barras')
            }
          }
        })
        refetchStockMovement()
        onHandleCloseAddBarcodeModal()
      } catch (error) {
        console.error('Error adding barcode:', error)
        Message.errorMessage('Error al agregar código de barras')
      }
    }
  }

  const onHandleCloseAddBarcodeModal = () => {
    setFilterBarcodes({ search: '', barcodes: [] })
    setUpdateBarcodeModal({
      visible: false,
      skuInfo: null,
      isScanning: false,
      barcodes: []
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

  const onHandleCloseBatchOriginModal = () => {
    setBatchOriginModal({
      visible: false,
      item: null,
      isScanning: false
    })
    setAvailableBatches([])
    if (barcodeInputRef.current) {
      barcodeInputRef.current.value = ''
    }
  }

  const onHandleOpenBatchOriginModal = (item: TSingleSku) => {
    // Get the stock information to access available batches
    const stockInfo = getStockOfSku(item.stockId)
    if (stockInfo && stockInfo.batches) {
      setAvailableBatches(stockInfo.batches.map(batch => ({
        id: batch.id,
        batchBarcode: batch.batchBarcode,
        stockQty: batch.stockQty
      })))
    } else {
      setAvailableBatches([])
    }

    setBatchOriginModal({
      visible: true,
      item
    })
  }

  const onHandleAddBatchOrigin = async (batchOrigin: string) => {
    if (!batchOriginModal.item) return
    if (batchOrigin) {
      // Add batch origin to stock movement
      try {
        await addBatchOriginToStockMovement({
          variables: {
            addBatchOriginInput: {
              id: stockMovementId,
              items: [{
                itemId: batchOriginModal.item!.id,
                stockId: batchOriginModal.item!.stockId,
                batchIdOrigin: batchOrigin
              }]
            }
          }
        })
        Message.okMessage('Lote agregado exitosamente')
        refetchStockMovement()
        onHandleCloseBatchOriginModal()
      } catch (error) {
        console.error('Error adding batch origin:', error)
        Message.errorMessage('Error al agregar lote')
      }
    }
  }

  const onHandleOpenViewBatchOriginModal = (item: TSingleSku) => {
    setViewBatchOriginModal({
      visible: true,
      item
    })
  }

  const onHandleCloseViewBatchOriginModal = () => {
    setViewBatchOriginModal({
      visible: false,
      item: null
    })
  }

  const onHandleRemoveAllBarcodes = async (item: TSingleSku) => {
    try {
      await removeCodebarFromStockMovement({
        variables: {
          removeBarcodesInput: {
            id: stockMovementId,
            items: [{
              id: item.id,
              stockId: item.stockId,
              barCodes: item.stockBarcodes
            }]
          }
        }
      })
      Message.okMessage('Códigos de barras eliminados exitosamente')
      refetchStockMovement()
    } catch (error) {
      console.error('Error removing barcodes:', error)
      Message.errorMessage('Error al eliminar códigos de barras')
    }
  }

  const onHandleRemoveBatchOrigin = async (item: TSingleSku) => {
    try {
      await removeBatchOriginFromStockMovement({
        variables: {
          removeBatchOriginInput: {
            id: stockMovementId,
            items: [{
              itemId: item.id
            }]
          }
        }
      })
      Message.okMessage('Lote eliminado exitosamente')
      refetchStockMovement()
    } catch (error) {
      console.error('Error removing batch origin:', error)
      Message.errorMessage('Error al eliminar lote')
    }
  }

  const onHandleAddStockFromStockMovement = async () => {
    try {
      const { data } = await addStockFromStockMovement({
        variables: { stockMovementId }
      })
      const response = data?.addStockFromStockMovement
      if (response?.status === StatusEnum.OK) {
        Message.okMessage('Movimiento de stock agregado correctamente')
        await refetchStockMovement()
      } else {
        Message.errorMessage(response?.message || 'Error al agregar movimiento de stock')
      }
    } catch (error: any) {
      console.error('Error adding stock from stock movement:', error)
      Message.errorMessage(error?.message || 'Error al agregar movimiento de stock')
    }
  }

  const getMovementOperationLabel = (operation: MovementOperationEnum) => {
    switch (operation) {
      case MovementOperationEnum.MOVE_BATCH:
        return 'Mover Lote'
      case MovementOperationEnum.MOVE_STOCKS:
        return 'Mover Stock'
      case MovementOperationEnum.MOVE_STOCKS_BATCH:
        return 'Mover Stock + Lote'
      default:
        return 'Desconocido'
    }
  }
  const openBarcodeAddModal = (item: TSingleSku) => {
    setUpdateBarcodeModal(state => ({ ...state, visible: true, isScanning: true, skuInfo: item, barcodes: getStockOfSku(item.stockId)?.stockBarCodes?.filter(barcode => !item.stockBarcodes.includes(barcode)) || [] }))
    setFilterBarcodes({ search: '', barcodes: getStockOfSku(item.stockId)?.stockBarCodes?.filter(barcode => !item.stockBarcodes.includes(barcode)) || [] })
  }
  const onHandleSearchAddBarcode = (word: string) => {
    setFilterBarcodes({ search: word, barcodes: updateBarcodeModal.barcodes.filter(barcode => barcode.includes(word)) })
  }
  return (
    <div className='w-full'>
      <div className=' flex flex-col md:flex-row justify-between mt-4 mb-8'>
        <div>
          <h3>Número: {stockMovementResponse?.getStockMovementById.data?.id}</h3>
          <p className='font-bold'>Almacén Origen: {stockMovementResponse?.getStockMovementById.data?.warehouseOrigin?.name}</p>
          <p className='font-bold'>Almacén Destino: {stockMovementResponse?.getStockMovementById.data?.warehouseDestination?.name}</p>
          <p>Fecha Creación: {new Date(stockMovementResponse?.getStockMovementById.data?.createdAt).toLocaleString()}</p>
          <p>Notas: {stockMovementResponse?.getStockMovementById.data?.note}</p>
        </div>
      </div>
      <Table
        tableName='Productos a mover'
        isLoading={loadingMovementQuery || loadingStocks}
        enablePagination={false}
        titles={[
          { name: '#' },
          { name: 'Sku' },
          { name: 'Stock' },
          { name: 'Lotes' },
          { name: 'Unidades' },
          { name: 'Códigos de barras' },
          { name: 'Estado' },
          { name: 'Agregar' }
        ].slice(0, isEditable ? 8 : 7)}
        items={
          (stockMovementResponse?.getStockMovementById.data?.items || [])?.map((item, idx) => ({
            content: [
              <p key={idx} className='font-bold'>{idx + 1}</p>,
              <div key={idx} className="flex flex-col">
                <span className="text-base font-bold">
                  {item.sku}
                  <span className="ml-2 text-sm font-normal text-gray-500">
                    ({item.productType === ProductTypeEnum.UNIT ? 'Unidad' : 'Lote'})
                  </span>
                </span>
                <span className={'text-xs mt-1 font-semibold'}>
                  {getStockOfSku(item.stockId)?.barcodeMandatory ? 'Código de barras obligatorio' : 'Código de barras opcional'}
                </span>
                <span className={'text-xs mt-1 font-semibold text-blue-600'}>
                  {getMovementOperationLabel(item.movementOperation)}
                </span>
              </div>,
              <div key={idx} className={'text-base flex items-center justify-center'}>
                {item.productType === ProductTypeEnum.UNIT
                  ? (
                  <p className='text-black flex items-center gap-1 text-sm'>
                    <WrenchIcon className='w-5 min-w-5 h-5 min-h-5' color='text-black' />
                    Unidades: {item.stockQty}
                  </p>
                    )
                  : (
                  <p className='text-black flex items-center gap-1 text-sm'>
                    <ArchiveBoxIcon className='w-5 min-w-5 h-5 min-h-5' color='text-black' />
                    Unidades en el lote: {item.batchIdOrigin ? item.stockQty : 'N/A'}
                  </p>
                    )}
              </div>,
              <div key={idx} className='w-24 m-auto flex items-center justify-center'>
                {
                  item.productType === ProductTypeEnum.UNIT
                    ? (
                      <p>N/A</p>
                      )
                    : (
                       <CircularProgress
                        color={item.batchIdOrigin ? 'success' : 'warning'}
                        minValue={0}
                        maxValue={1}
                        label={`${item.batchIdOrigin ? 1 : 0}/1`}
                        showValueLabel={true}
                        size='lg'
                        value={item.batchIdOrigin ? 1 : 0}
                      />
                      )
                }
              </div>,
              <div key={idx} className='w-24 m-auto flex items-center justify-center'>
                                {
                  item.movementOperation === MovementOperationEnum.MOVE_BATCH && !item.batchIdOrigin
                    ? (
                      <p className='text-center text-red-600 font-bold text-sm'>Lote no definido</p>
                      )
                    : item.movementOperation === MovementOperationEnum.MOVE_BATCH && item.batchIdOrigin && getStockOfSku(item.stockId)?.barcodeMandatory
                      ? (
                        <CircularProgress
                          color="success"
                          minValue={0}
                          maxValue={item.stockQty}
                          label={`${item.stockQty}/${item.stockQty}`}
                          showValueLabel={true}
                          size='lg'
                          value={item.stockQty}
                        />
                        )
                      : !getStockOfSku(item.stockId)?.barcodeMandatory
                          ? (
                        <CircularProgress
                          color={'success'}
                          minValue={0}
                          maxValue={item.stockQty}
                          label={`${item.stockQty}/${item.stockQty}`}
                          showValueLabel={true}
                          size='lg'
                          value={item.stockQty}
                        />
                            )
                          : (
                        <CircularProgress
                          color={item.stockBarcodes.length === item.stockQty ? 'success' : 'warning'}
                          minValue={0}
                          maxValue={item.stockQty}
                          label={`${item.stockBarcodes.length}/${item.stockQty}`}
                          showValueLabel={true}
                          size='lg'
                          value={item.stockBarcodes.length}
                        />
                            )
                }
              </div>,
              <div className='flex flex-col items-center gap-2' key={idx}>
                {item.batchIdOrigin && (
                  <div className='flex flex-col gap-2'>
                    <button
                      type='button'
                      onClick={() => onHandleOpenViewBatchOriginModal(item)}
                      className='outline-none px-4 py-2 flex items-center gap-2 bg-gray-100 text-primary border-2 rounded-full border-primary hover:bg-primary hover:text-white transition-colors'
                    >
                      <span className='font-bold'>Lote:</span>
                      <span className='font-mono'>{item.batchIdOrigin}</span>
                      <IconSelector name='eye' width='w-4' height='h-4' color='text-inherint'/>
                    </button>
                    <button
                      type='button'
                      onClick={() => onHandleRemoveBatchOrigin(item)}
                      className='outline-none px-4 py-2 flex items-center gap-2 bg-red-500 text-white border-2 rounded-full border-red-500 hover:bg-red-600 transition-colors'
                    >
                      <IconSelector name='delete' width='w-4' height='h-4' color='text-white'/>
                      Eliminar lote
                    </button>
                  </div>
                )}
                {item.stockBarcodes.length === 0 && !item.batchIdOrigin && (
                  <p className='text-center'>Ningún código agregado</p>
                )}
                {item.stockBarcodes.length > 0 && (
                  <div className='flex flex-col gap-2'>
                    <button
                      type='button'
                      onClick={() => onHandleOpenBarcodeModal(item)}
                      className='outline-none px-4 py-2 flex items-center gap-2 bg-transparent text-primary border-2 rounded-full border-primary hover:bg-primary hover:text-white transition-colors'
                    >
                      <p className='text-inherint font-bold'>
                        {item.stockBarcodes.length} codigo(s)
                      </p>
                      <IconSelector name='eye' width='w-4' height='h-4' color='text-inherint'/>
                    </button>
                    <button
                      type='button'
                      disabled={!isEditable}
                      onClick={() => onHandleRemoveAllBarcodes(item)}
                      className='disabled:opacity-50 outline-none px-4 py-2 flex items-center gap-2 bg-red-500 text-white border-2 rounded-full border-red-500 hover:bg-red-600 transition-colors'
                    >
                      <IconSelector name='delete' width='w-4' height='h-4' color='text-white'/>
                      Eliminar todos
                    </button>
                  </div>
                )}
              </div>,
              <p key={idx} className={`${item.isReadyToMoveStockProcess ? 'bg-green-600' : 'bg-yellow-500'} text-white px-5 w-fit font-bold m-auto py-2 rounded-full`}>{item.isReadyToMoveStockProcess ? 'Completado' : 'Códigos faltantes'}</p>,
              <div key={idx} className='flex items-center gap-2'>
                {
                  item.movementOperation === MovementOperationEnum.MOVE_STOCKS && (
                    <div className='flex flex-col gap-2'>
                      <Button isDisabled={item.isReadyToMoveStockProcess || !getStockOfSku(item.stockId)?.barcodeMandatory} onPress={() => openBarcodeAddModal(item)} className='bg-secondary text-white'>
                        <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6 text-white' xmlSpace="preserve" viewBox="0 0 122.88 97.04">
                          <path fill='#FFF' d="M2.38 0h18.33v4.76H4.76V17.2H0V2.38C0 1.07 1.07 0 2.38 0zm15.54 16.23h8.26v64.58h-8.26V16.23zm51.49 0h5.9v64.58h-5.9V16.23zm-11.43 0h4.42v64.58h-4.42V16.23zm-24.79 0h2.51v64.58h-2.51V16.23zm64.4 0h7.37v64.58h-7.37V16.23zm-15.27 0h8.26v64.58h-8.26V16.23zm-39.61 0h8.26v64.58h-8.26V16.23zM4.76 79.84v12.44h15.95v4.76H2.38A2.38 2.38 0 0 1 0 94.66V79.84h4.76zM103.4 0h17.1c1.31 0 2.38 1.07 2.38 2.38V17.2h-4.76V4.76H103.4V0zm19.48 79.84v14.82c0 1.31-1.07 2.38-2.38 2.38h-17.1v-4.76h14.72V79.84h4.76z" />
                        </svg>
                        Agregar Stock
                      </Button>
                    </div>
                  )
                }
                {
                  item.movementOperation === MovementOperationEnum.MOVE_BATCH && (
                    <div className='flex flex-col gap-2'>
                    <Button isDisabled={!!item.batchIdOrigin} onPress={() => onHandleOpenBatchOriginModal(item)} className='bg-secondary text-white'>
                        <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6 text-white' xmlSpace="preserve" viewBox="0 0 122.88 97.04">
                          <path fill='#FFF' d="M2.38 0h18.33v4.76H4.76V17.2H0V2.38C0 1.07 1.07 0 2.38 0zm15.54 16.23h8.26v64.58h-8.26V16.23zm51.49 0h5.9v64.58h-5.9V16.23zm-11.43 0h4.42v64.58h-4.42V16.23zm-24.79 0h2.51v64.58h-2.51V16.23zm64.4 0h7.37v64.58h-7.37V16.23zm-15.27 0h8.26v64.58h-8.26V16.23zm-39.61 0h8.26v64.58h-8.26V16.23zM4.76 79.84v12.44h15.95v4.76H2.38A2.38 2.38 0 0 1 0 94.66V79.84h4.76zM103.4 0h17.1c1.31 0 2.38 1.07 2.38 2.38V17.2h-4.76V4.76H103.4V0zm19.48 79.84v14.82c0 1.31-1.07 2.38-2.38 2.38h-17.1v-4.76h14.72V79.84h4.76z" />
                        </svg>
                        Agregar Lote
                      </Button>
                    </div>
                  )
                }
              </div>
            ].slice(0, isEditable ? 8 : 7)
          }))
        }
      />
      {isEditable && (
          <div className='mt-4 md:mt-0 flex items-center justify-end'>
            <Button
              color='primary'
              className='text-white'
              isLoading={loadingAddStockMovement}
              isDisabled={
                !stockMovementResponse?.getStockMovementById.data?.isReadyToMoveStockProcess ||
                !!stockMovementResponse?.getStockMovementById.data?.isStockMoved ||
                loadingMovementQuery ||
                loadingStocks
              }
              onPress={onHandleAddStockFromStockMovement}
            >
              Agregar movimiento
            </Button>
          </div>
      )}
      <Modal onCloseIcon onCancel={onHandleCloseAddBarcodeModal} width='large' show={updateBarcodeModal.visible}>
        <div id='add-barcode-form'>
          <h3 className='text-center'>Registrar código de barras</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 mt-4'>
            <div className='w-full'>
              <p className='text-base font-semibold md:text-xl my-4'>Sku: {updateBarcodeModal.skuInfo?.sku}</p>
              <p className='text-black font-bold'>Barcode</p>
              <Input refComponent={barcodeInputRef} onChange={() => {}} style={{ fontSize: '20px', textAlign: 'center' }} name='barcode' placeholder='Ingrese un código de barras' required={true}/>
              {updateBarcodeModal.isScanning && <p className='text-red-500 font-bold text-center text-xl mt-2'>Por favor escanee el producto</p>}
            </div>
            <div className='w-full bg-gray-200 h-fit max-h-[60vh] p-4 relative mt-5 md:mt-0'>
            <Input className='mb-2' label="Búsqueda Manual" value={filterBarcodes.search} onChange={(e) => onHandleSearchAddBarcode(e.target.value)} style={{ fontSize: '20px', textAlign: 'center' }} name='barcode' placeholder={`${filterBarcodes.barcodes.length} códigos de barras disponibles`} required={true}/>
              {
                updateBarcodeModal.barcodes.length > 0
                  ? (
                  <div className='grid gap-2 max-h-40 overflow-y-auto'>
                    {filterBarcodes.barcodes.map((barcode, index) => (
                      <div key={index} className='flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors'>
                        <p className='font-mono font-bold text-base'>{barcode}</p>
                        <Button size='sm' isDisabled={!updateBarcodeModal.barcodes.includes(barcode)} isLoading={loadingAddBarcode} onPress={() => onHandleAddItemToBarcode(barcode)} className='bg-green-600 hover:bg-green-700'>Agregar</Button>
                      </div>
                    ))}
                  </div>
                    )
                  : (
                  <p className='text-center text-gray-500'>No hay códigos de barras registrados a este stock</p>
                    )
              }

            </div>
          </div>
        </div>
      </Modal>
      <Modal show={barcodeModal.visible} width='medium' onCloseIcon onCancel={onHandleCloseBarcodeModal}>
        <div className='w-full'>
          <h2 className='text-center mb-4'>Códigos de Barras</h2>
          {barcodeModal.item && (
            <div className='mb-4'>
              <p className='text-center text-gray-600'>SKU: {barcodeModal.item.sku}</p>
              <p className='text-center text-gray-600'>Total: {barcodeModal.barcodes.length} código{barcodeModal.barcodes.length > 1 ? 's' : ''}</p>
            </div>
          )}
          <div className='max-h-96 overflow-y-auto'>
            {barcodeModal.barcodes.length === 0
              ? (
              <p className='text-center text-gray-500'>No hay códigos de barras registrados</p>
                )
              : (
              <div className='grid gap-2'>
                {barcodeModal.barcodes.map((barCode, index) => (
                  <div key={index} className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'>
                    <div className='flex items-center gap-3 justify-between w-full'>
                      <div className='flex items-center gap-3'>
                      <span className='text-sm text-gray-500'>#{index + 1}</span>
                      <p className='font-mono font-bold text-lg'>{barCode}</p>
                      </div>
                      <Button
                        isDisabled={!isEditable}
                        isLoading={loadingRemoveBarcode}
                        onPress={() => {
                          if (!barcodeModal.item) return
                          // Lógica para eliminar un solo código de barras
                          removeCodebarFromStockMovement({
                            variables: {
                              removeBarcodesInput: {
                                id: stockMovementId,
                                items: [{
                                  id: barcodeModal.item.id,
                                  stockId: barcodeModal.item.stockId,
                                  barCodes: [barCode]
                                }]
                              }
                            }
                          })
                            .then(() => {
                              Message.okMessage('Código de barras eliminado exitosamente')
                              refetchStockMovement()
                              onHandleCloseBarcodeModal()
                            })
                            .catch((error) => {
                              console.error('Error removing barcode:', error)
                              Message.errorMessage('Error al eliminar código de barras')
                            })
                        }}
                        className='outline-none px-4 py-2 flex items-center gap-2 bg-red-500 text-white border-2 rounded-full border-red-500 hover:bg-red-600 transition-colors'
                      >
                        <IconSelector name='delete' width='w-4' height='h-4' color='text-white'/>
                        Eliminar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
                )}
          </div>
        </div>
      </Modal>
      <Modal show={batchOriginModal.visible} width='large' onCloseIcon onCancel={onHandleCloseBatchOriginModal}>
        <div id='add-batch-origin-form'>
          <h3 className='text-center'>Seleccionar Lote Disponible</h3>
          <div className='mt-4'>
            <div className='w-full'>
              <p className='text-base font-semibold md:text-xl my-4'>Sku: {batchOriginModal.item?.sku}</p>
              <p className='text-black font-bold mb-4'>Lotes disponibles en el stock:</p>

              {availableBatches.length === 0
                ? (
                  <div className='text-center py-8'>
                    <p className='text-gray-500 text-lg'>No hay lotes disponibles para este stock</p>
                  </div>
                  )
                : (
                  <div className='grid gap-3 max-h-[60vh] overflow-y-auto'>
                    {availableBatches.map((batch, index) => (
                      <div key={batch.id} className='flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors'>
                        <div className='flex items-center gap-4'>
                          <div className='flex-shrink-0'>
                            <div className='w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center'>
                              <span className='text-blue-600 font-bold text-lg'>{index + 1}</span>
                            </div>
                          </div>
                          <div className='flex-1'>
                            <p className='font-bold text-lg'>Lote #{batch.id}</p>
                            <p className='text-gray-600 font-mono text-sm'>Código: {batch.batchBarcode}</p>
                            <p className='text-gray-500 text-sm'>Cantidad: {batch.stockQty} unidades</p>
                          </div>
                        </div>
                        <Button
                          color='primary'
                          onPress={() => onHandleAddBatchOrigin(batch.id)}
                          className='bg-green-600 hover:bg-green-700'
                        >
                          Seleccionar
                        </Button>
                      </div>
                    ))}
                  </div>
                  )}
            </div>
          </div>
        </div>
      </Modal>
      <Modal show={viewBatchOriginModal.visible} width='medium' onCloseIcon onCancel={onHandleCloseViewBatchOriginModal}>
        <div className='w-full'>
          <h2 className='text-center mb-4'>Código de Barras del Lote</h2>
          {viewBatchOriginModal.item && (
            <div className='mb-4'>
              <p className='text-center text-gray-600'>SKU: {viewBatchOriginModal.item.sku}</p>
              <p className='text-center text-gray-600'>Tipo: Lote</p>
            </div>
          )}
          <div className='max-h-96 overflow-y-auto'>
            {viewBatchOriginModal.item?.batchIdOrigin
              ? (
                <div className='flex items-center justify-between p-4 bg-gray-50 rounded-lg'>
                  <div className='flex items-center gap-3'>
                    <span className='text-sm text-gray-500'>Batch Origin:</span>
                    <p className='font-mono font-bold text-lg'>{viewBatchOriginModal.item.batchIdOrigin}</p>
                  </div>
                </div>
                )
              : (
                <p className='text-center text-gray-500'>No hay código de barras del lote registrado</p>
                )}
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default RegisterStockMovementForm
