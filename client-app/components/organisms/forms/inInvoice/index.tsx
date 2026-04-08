// import React, { useEffect, useRef, useState } from 'react'
// import Table from '../../Table'
// import { GetInInvoiceByIdQuery, GetStockByIdQuery, GetStockByIdQueryVariables, StatusEnum, useAddItemsBarcodeOfInInvoiceMutation, useAddStockFromInInvoiceMutation, useGetInInvoiceByIdQuery, useRemoveItemBarcodesOfInInvoiceMutation } from '@/graphql/graphql-types'
// import { CircularProgressbar } from 'react-circular-progressbar'
// import 'react-circular-progressbar/dist/styles.css'
// import IconSelector from '@/components/molecules/IconSelector'
// import client from '@/graphql/apollo-client'
// import { GET_STOCK_BY_ID } from '@/utils/queries'
// import Modal from '../../Modal'
// import Input from '@/components/molecules/Input'
// import { Button, Spinner } from '@heroui/react'
// import Message from '@/lib/message'
// import { useRouter } from 'next/router'
// import { IN_INVOICES_ROUTE } from '@/utils/routes'
// import { useForm } from 'react-hook-form'

// type TSkuStock = NonNullable<GetStockByIdQuery['getStockById']['data']>

// type TSingleSku = NonNullable<GetInInvoiceByIdQuery['getInInvoiceById']['data']>['items'][0]

// type TUpdateInvoiceItem = {
//   visible: boolean
//   skuInfo: TSingleSku | null
//   barcode: string | null
//   isScanning: boolean
// }

// type TRegisterOutInvoceFormProps = {
//   invoiceId: string
//   isEditable?: boolean
// }

// const RegisterInInvoceForm: React.FC<TRegisterOutInvoceFormProps> = ({ invoiceId, isEditable = true }) => {
//   const [loadingStocks, setLoadingStocks] = useState(false)
//   const [updateBarcodeModal, setUpdateBarcodeModal] = useState<TUpdateInvoiceItem>({
//     visible: false,
//     skuInfo: null,
//     barcode: null,
//     isScanning: false
//   })
//   const [skuStocks, setSkuStocks] = useState<TSkuStock[]>([])
//   const [removingBarcode, setRemovingBarcode] = useState<string | null>(null)
//   const [discountStockConfirmationModal, setDiscountStockConfirmationModal] = useState(false)
//   const { control, handleSubmit, watch, reset, setValue } = useForm<{ barcode: string }>()
//   const router = useRouter()
//   const barcodeInputRef = useRef<HTMLInputElement | null>(null)
//   let barcodeScan = ''
//   useEffect(() => {
//     reset({ barcode: undefined })
//     const handleKeyPress = (event: KeyboardEvent) => {
//       if (updateBarcodeModal.visible && event.code === 'Enter') {
//         setValue('barcode', barcodeScan)
//         // onHandleAddItemToBarcode({ barcode: barcodeScan })
//         return
//       }
//       if (event.keyCode === 16) return
//       barcodeScan += event.key

//       setTimeout(() => {
//         barcodeScan = ''
//       }, 100)
//     }

//     window.addEventListener('keydown', handleKeyPress)
//     barcodeInputRef.current?.focus()
//     return () => {
//       window.removeEventListener('keydown', handleKeyPress)
//     }
//   }, [updateBarcodeModal.visible])

//   const { data: inInvoiceResponse, loading: loadingInvoiceQuery, refetch: refetchOutInvoice } = useGetInInvoiceByIdQuery({
//     fetchPolicy: 'network-only',
//     variables: {
//       id: invoiceId!.toString()
//     },
//     async onCompleted (data) {
//       setLoadingStocks(true)
//       const stocks: TSkuStock[] = []
//       if (!data?.getInInvoiceById.data) return
//       const stocksIds: string[] = data?.getInInvoiceById.data?.items.map(item => (item.stockId))
//       setLoadingStocks(true)
//       await Promise.all(stocksIds.map(async stockId => {
//         try {
//           const { data } = await client.query<GetStockByIdQuery, GetStockByIdQueryVariables>({
//             query: GET_STOCK_BY_ID,
//             variables: {
//               getStockByIdId: stockId
//             }
//           })
//           if (data.getStockById.data) {
//             stocks.push(data.getStockById.data)
//           }
//         } catch (error) {
//           console.log('🚀 ~ file: index.tsx:49 ~ getStocks ~ error:', error)
//         }
//       }))
//       setSkuStocks(stocks)
//       setLoadingStocks(false)
//     },
//     onError (error) {
//       console.log('🚀 ~ file: index.tsx:14 ~ onError ~ error:', error)
//     }
//   })
//   useEffect(() => {
//     if (isEditable && inInvoiceResponse?.getInInvoiceById.data) {
//       if (inInvoiceResponse?.getInInvoiceById.data.isStockAdded) router.back()
//     }
//   }, [inInvoiceResponse?.getInInvoiceById.data])
//   const [addItemBarcode, { loading: loadingAddItemBarcode }] = useAddItemsBarcodeOfInInvoiceMutation({
//     onCompleted (data) {
//       if (data.addItemsBarcodeOfInInvoice.status !== StatusEnum.OK) {
//         return Message.errorMessage(data.addItemsBarcodeOfInInvoice.message)
//       }
//       refetchOutInvoice()
//       Message.okMessage('Código de barras agregado a la factura')
//       setUpdateBarcodeModal({
//         barcode: null,
//         skuInfo: null,
//         visible: false,
//         isScanning: false
//       })
//     },
//     onError (error) {
//       console.log('🚀 ~ file: index.tsx:82 ~ onError ~ error:', error)
//       Message.errorMessage('No se pudo agregar el código de barras')
//     }
//   })
//   const [removeItemBarcode, { loading: loadingRemoveItemBarcode }] = useRemoveItemBarcodesOfInInvoiceMutation({
//     onCompleted (data) {
//       if (data.removeItemBarcodesOfInInvoice.status !== StatusEnum.OK) {
//         return Message.errorMessage(data.removeItemBarcodesOfInInvoice.message)
//       }
//       refetchOutInvoice()
//       Message.okMessage(data.removeItemBarcodesOfInInvoice.message)
//       setUpdateBarcodeModal({
//         barcode: null,
//         skuInfo: null,
//         visible: false,
//         isScanning: false
//       })
//     },
//     onError (error) {
//       console.log('🚀 ~ file: index.tsx:82 ~ onError ~ error:', error)
//       Message.errorMessage('No se pudo agregar el código de barras')
//     }
//   })
//   const [addToStock, { loading: loadingDiscountStock }] = useAddStockFromInInvoiceMutation({
//     onError (error) {
//       console.log('🚀 ~ file: index.tsx:140 ~ onError ~ error:', error)
//       Message.errorMessage('Algo salio mal, no se pudo descontar el stock')
//     }
//   })
//   function getStockOfSku (stockId: string) {
//     return skuStocks.find(skuStock => skuStock.id === stockId)
//   }
//   useEffect(() => {
//     if (!inInvoiceResponse?.getInInvoiceById?.data) return
//     const stocksIds: string[] = inInvoiceResponse?.getInInvoiceById.data?.items.map(item => (item.stockId))
//     const getStocks = async (stocksIds: string[]) => {
//       const stocks: TSkuStock[] = []
//       setLoadingStocks(true)
//       await Promise.all(stocksIds.map(async stockId => {
//         try {
//           const { data } = await client.query<GetStockByIdQuery, GetStockByIdQueryVariables>({
//             query: GET_STOCK_BY_ID,
//             variables: {
//               getStockByIdId: stockId
//             }
//           })
//           if (data.getStockById.data) {
//             stocks.push(data.getStockById.data)
//           }
//         } catch (error) {
//           console.log('🚀 ~ file: index.tsx:49 ~ getStocks ~ error:', error)
//         }
//       }))
//       setSkuStocks(stocks)
//       setLoadingStocks(false)
//     }
//     getStocks(stocksIds)
//   }, [inInvoiceResponse])

//   const onHandleAddItemToBarcode = (form: { barcode: string }) => {
//     console.log('🚀 ~ file: index.tsx:182 ~ onHandleAddItemToBarcode ~ form:', form)
//     if (!updateBarcodeModal.skuInfo) return
//     addItemBarcode({
//       variables: {
//         inInvoiceInput: {
//           id: invoiceId,
//           items: [{
//             barCodes: [form.barcode],
//             stockId: updateBarcodeModal.skuInfo!.stockId
//           }]
//         }
//       }
//     })
//   }
//   const onHandleCloseAddBarcodeModal = () => {
//     setUpdateBarcodeModal({
//       visible: false,
//       barcode: null,
//       skuInfo: null,
//       isScanning: false
//     })
//   }
//   const onHandleClickRemoveItemBarcode = (barcode: string, stockId: string) => {
//     setRemovingBarcode(barcode)
//     removeItemBarcode({
//       variables: {
//         inInvoiceInput: {
//           id: invoiceId,
//           items: [{
//             barCodes: [barcode],
//             stockId
//           }]
//         }
//       }
//     })
//   }
//   const onHandleClickDiscountStock = () => {
//     addToStock({
//       variables: {
//         inInvoiceId: invoiceId
//       },
//       onCompleted (data) {
//         if (data.addStockFromInInvoice.status !== StatusEnum.OK) {
//           return Message.errorMessage(data.addStockFromInInvoice.message)
//         }
//         Message.okMessage(data.addStockFromInInvoice.message)
//         router.push(IN_INVOICES_ROUTE.url)
//       }
//     })
//   }
//   return (
//     <div className='w-full'>
//       <div className=' flex flex-col md:flex-row justify-between mt-4 mb-8'>
//         <div>
//           <h3>Número: {inInvoiceResponse?.getInInvoiceById.data?.invoiceNumber}</h3>
//           <p>Creación: {new Date(inInvoiceResponse?.getInInvoiceById.data?.createdAt).toLocaleString()}</p>
//         </div>
//         <a href={inInvoiceResponse?.getInInvoiceById.data?.urlPublicView} target='_blank' className='appearance-none outline-none border-2 px-3 py-2 h-fit rounded-full flex text-secondary border-secondary items-center gap-2 hover:text-white hover:bg-secondary transition-all mt-4 md:mt-0 w-fit'>
//           <IconSelector color='text-inherint' width='w-5' height='h-5' name='link'/>
//           Ver Factura
//         </a>
//       </div>
//       <Table
//         tableName='Productos a agregar a stock'
//         isLoading={loadingInvoiceQuery || loadingStocks}
//         enablePagination={false}
//         titles={[
//           { name: '#' },
//           { name: 'Sku' },
//           { name: 'Stock Acutal' },
//           { name: 'Unidades' },
//           { name: 'Códigos de barras' },
//           { name: 'Estado' },
//           { name: 'Agregar' }
//         ].slice(0, isEditable ? 7 : 6)}
//         items={
//           (inInvoiceResponse?.getInInvoiceById.data?.items || [])?.map((item, idx) => ({
//             content: [
//               <p key={idx} className='font-bold'>{idx + 1}</p>,
//               <p key={idx} className='text-base font-bold'>{item.sku}</p>,
//               <div key={idx} className={`text-base font-bold ${(getStockOfSku(item.stockId)?.qty || 0) < item.qty ? 'text-red-500' : 'text-green-500'}`}>
//                 <p className='text-black'>{getStockOfSku(item.stockId)?.qty} Unidades en stock</p>
//               </div>,
//               <div key={idx} className='w-24 m-auto'>
//                 <CircularProgressbar value={item.barCodes.length} maxValue={item.qty} text={`${item.barCodes.length.toString()} Unid.`}/>
//                 <p className='mt-2'>Unid. Totales: {item.qty}</p>
//               </div>,
//               <div className='flex flex-col items-center gap-2' key={idx}>
//                 {item.barCodes.length === 0 && <p className='text-center'>No se tiene agregado ningún código</p>}
//                 {item.barCodes.map((barCode, index) => (
//                   <div key={index} className='outline-none px-4 py-2 flex items-center gap-2 bg-transparent text-primary border-2 rounded-full border-primary'>
//                     {(loadingRemoveItemBarcode && removingBarcode === barCode) && <Spinner/> }
//                     {isEditable &&
//                       <button type='button' disabled={loadingRemoveItemBarcode} onClick={() => onHandleClickRemoveItemBarcode(barCode, item.stockId)} className='outline-none appearance-none'>
//                         <IconSelector name='delete' width='w-4' height='h-4' color='text-inherint'/>
//                       </button>
//                     }
//                     <p className='text-inherint font-bold'>{barCode}</p>
//                   </div>
//                 ))}
//               </div>,
//               <p key={idx} className={`${item.isReadyToAddedProcess ? 'bg-green-600' : 'bg-yellow-500'} text-white px-5 w-fit font-bold m-auto py-2 rounded-full`}>{item.isReadyToAddedProcess ? 'Completado' : 'Códigos faltantes'}</p>,
//               <div key={idx}>
//                 <button disabled={item.isReadyToAddedProcess} onClick={() => setUpdateBarcodeModal(state => ({ ...state, visible: true, skuInfo: item }))} key={idx} type='button' className='w-fit p-2 rounded-lg bg-blue-600 m-auto text-white flex items-center space-x-2 mb-4 disabled:bg-blue-400'>
//                   <IconSelector name='add' width='w-5' height='h-5'/>
//                   <p className='font-bold'>Registar Manualmente</p>
//                 </button>
//                 <Button isDisabled={item.isReadyToAddedProcess} onClick={() => setUpdateBarcodeModal(state => ({ ...state, visible: true, isScanning: true, skuInfo: item }))} className='bg-secondary text-white'>
//                   <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6 text-white' xmlSpace="preserve" viewBox="0 0 122.88 97.04">
//                     <path fill='#FFF' d="M2.38 0h18.33v4.76H4.76V17.2H0V2.38C0 1.07 1.07 0 2.38 0zm15.54 16.23h8.26v64.58h-8.26V16.23zm51.49 0h5.9v64.58h-5.9V16.23zm-11.43 0h4.42v64.58h-4.42V16.23zm-24.79 0h2.51v64.58h-2.51V16.23zm64.4 0h7.37v64.58h-7.37V16.23zm-15.27 0h8.26v64.58h-8.26V16.23zm-39.61 0h8.26v64.58h-8.26V16.23zM4.76 79.84v12.44h15.95v4.76H2.38A2.38 2.38 0 0 1 0 94.66V79.84h4.76zM103.4 0h17.1c1.31 0 2.38 1.07 2.38 2.38V17.2h-4.76V4.76H103.4V0zm19.48 79.84v14.82c0 1.31-1.07 2.38-2.38 2.38h-17.1v-4.76h14.72V79.84h4.76z" />
//                   </svg>
//                   Scannear
//                 </Button>
//               </div>
//             ].slice(0, isEditable ? 7 : 6)
//           }))
//         }
//       />
//       {isEditable &&
//         <div className='w-full flex justify-end mt-8'>
//           <Button onClick={() => setDiscountStockConfirmationModal(true)} color='primary' isDisabled={!inInvoiceResponse?.getInInvoiceById.data?.isReadyToAddToStockProcess} className='!px-5 !py-2 !h-full'>
//             <p className='text-xl font-bold px-4 py-2'>Agregar Stock</p>
//           </Button>
//         </div>
//       }
//       <Modal onCloseIcon onCancel={onHandleCloseAddBarcodeModal} width='small' show={updateBarcodeModal.visible}>
//         <form onSubmit={handleSubmit(onHandleAddItemToBarcode)} id='add-barcode-form'>
//           <h3 className='text-center'>Registrar código de barras</h3>
//           <div className='mt-4'>
//             <div className='w-full'>
//               <p className='text-base font-semibold md:text-xl my-4'>Sku: {updateBarcodeModal.skuInfo?.sku}</p>
//               <p className='text-black font-bold'>Barcode</p>
//               <Input control={control} refComponent={barcodeInputRef} isDisabled={updateBarcodeModal.isScanning} style={{ fontSize: '20px', textAlign: 'center' }} name='barcode' placeholder='Ingrese un código de barras' required={true}/>
//               {updateBarcodeModal.isScanning && <p className='text-red-500 font-bold text-center text-xl mt-2'>Por favor escanee el producto</p>}
//             </div>
//           </div>
//           <Button isDisabled={(watch('barcode') || '')?.length <= 4} form='add-barcode-form' isLoading={loadingAddItemBarcode} size='lg' color='primary' className='text-xl font-bold mt-5' type='submit' fullWidth>
//             Registrar
//           </Button>
//         </form>
//       </Modal>
//       <Modal onCloseIcon show={discountStockConfirmationModal} width='small' onCancel={() => setDiscountStockConfirmationModal(false)}>
//         <div className='w-full'>
//           <h2 className='text-center'>Agregar Stock</h2>
//           <p className='text-center text-gray-600 my-2 text-base'>¿Esta seguró de agregar el stock de esta factura?</p>
//           <Button onClick={onHandleClickDiscountStock} isLoading={loadingDiscountStock} fullWidth className='!h-auto py-3' color='primary'>
//             <p className='text-lg font-bold'>Confirmar</p>
//           </Button>
//         </div>
//       </Modal>
//     </div>
//   )
// }

// export default RegisterInInvoceForm
import React from 'react'

const index = () => {
  return (
    <div>index</div>
  )
}

export default index
