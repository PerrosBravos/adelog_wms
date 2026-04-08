import React, { useState } from 'react'
import Table from '../../Table'
import { useGetStockReceptionByIdQuery } from '@/graphql/graphql-types'
import { CircularProgressbar } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import Modal from '../../Modal'
import { Button } from '@heroui/react'
import BarcodesSummary from '@/components/warehouses/BarcodesSummary'

type TRegisterOutInvoceFormProps = {
  stockReceptionId: string
}

const ViewStockReceptionForm: React.FC<TRegisterOutInvoceFormProps> = ({ stockReceptionId }) => {
  const INITIAL_STATE_VIEW_BARCODES_MODAL = {
    show: false,
    barcodes: [],
    stockName: ''
  }
  const [viewBarcodesModal, setViewBarcodesModal] = useState(INITIAL_STATE_VIEW_BARCODES_MODAL)
  const { data: stockReceptionResponse, loading: loadingStockReception } = useGetStockReceptionByIdQuery({
    fetchPolicy: 'network-only',
    variables: {
      id: stockReceptionId!.toString()
    },
    onError (error) {
      console.log('🚀 ~ file: index.tsx:14 ~ onError ~ error:', error)
    }
  })
  return (
    <div className='w-full'>
      <div className='mt-4 mb-8'>
        <h3>Número: {stockReceptionResponse?.getStockReceptionById.data?.invoiceNumber}</h3>
        <p>Creación: {new Date(stockReceptionResponse?.getStockReceptionById.data?.createdAt).toLocaleString()}</p>
      </div>
      <Table
        tableName='Productos a descontar de stock'
        isLoading={loadingStockReception}
        enablePagination={false}
        titles={[
          { name: '#' },
          { name: 'Sku' },
          { name: 'Unidades' },
          { name: 'Códigos de barras' },
          { name: 'Estado' }
        ]}
        items={
          (stockReceptionResponse?.getStockReceptionById.data?.items || [])?.map((item, idx) => ({
            content: [
              <p key={idx} className='font-bold'>{idx + 1}</p>,
              <p key={idx} className='text-base font-bold'>{item.sku}</p>,
              <div key={idx} className='w-24 m-auto'>
                <CircularProgressbar value={item.stockBarcodes.length} maxValue={item.stockQty} text={`${item.stockBarcodes.length.toString()} Unid.`}/>
                <p className='mt-2'>Unid. Totales: {item.stockQty}</p>
              </div>,
              <div className='flex flex-col items-center gap-2' key={idx}>
                <BarcodesSummary onViewMore={() => setViewBarcodesModal({ show: true, barcodes: item.stockBarcodes as any || [], stockName: item.sku })} barcodes={item.stockBarcodes}/>
              </div>,
              <p key={idx} className={`${item.isReadyToAddedProcess ? 'bg-green-600' : 'bg-yellow-500'} text-white px-5 w-fit font-bold m-auto py-2 rounded-full`}>{item.isReadyToAddedProcess ? 'Completado' : 'Códigos faltantes'}</p>
            ]
          }))
        }
      />
      <Modal onCancel={() => setViewBarcodesModal(INITIAL_STATE_VIEW_BARCODES_MODAL)} onCloseIcon width='small' show={viewBarcodesModal.show}>
        <h5 className='text-xl font-bold text-center'>Códigos de barras de <span className='underline text-secondary'>{viewBarcodesModal.stockName}</span></h5>
        <p className='mb-5 ml-auto mr-0 mt-2 text-sm px-4 py-1 font-bold bg-green-200 text-green-600 rounded-full w-fit'>Total: {viewBarcodesModal.barcodes.length} Código de barras</p>
        <div className='space-y-2 max-h-[50vh] overflow-y-auto px-2'>
          {viewBarcodesModal.barcodes.map((barcode, idx) => (
            <div key={idx} className='w-full flex items-center gap-1'>
              <p className='mr-2 font-bold'>{idx + 1}.-</p>
              <div className='flex gap-1 items-center justify-center w-full p-2 border rounded-xl hover:bg-gray-200 transition-all'>
                <svg xmlns="http://www.w3.org/2000/svg" className='w-8 h-8 text-primary' xmlSpace="preserve" viewBox="0 0 122.88 97.04">
                  <path fill='#000' d="M2.38 0h18.33v4.76H4.76V17.2H0V2.38C0 1.07 1.07 0 2.38 0zm15.54 16.23h8.26v64.58h-8.26V16.23zm51.49 0h5.9v64.58h-5.9V16.23zm-11.43 0h4.42v64.58h-4.42V16.23zm-24.79 0h2.51v64.58h-2.51V16.23zm64.4 0h7.37v64.58h-7.37V16.23zm-15.27 0h8.26v64.58h-8.26V16.23zm-39.61 0h8.26v64.58h-8.26V16.23zM4.76 79.84v12.44h15.95v4.76H2.38A2.38 2.38 0 0 1 0 94.66V79.84h4.76zM103.4 0h17.1c1.31 0 2.38 1.07 2.38 2.38V17.2h-4.76V4.76H103.4V0zm19.48 79.84v14.82c0 1.31-1.07 2.38-2.38 2.38h-17.1v-4.76h14.72V79.84h4.76z" />
                </svg>
                <p className='w-fit text-black text-lg font-bold'>{barcode}</p>
              </div>
            </div>
          ))}
        </div>
        <Button onClick={() => setViewBarcodesModal(INITIAL_STATE_VIEW_BARCODES_MODAL)} fullWidth color='primary' className='mt-6'>
          <p className='text-lg font-bold'>Cerrar</p>
        </Button>
      </Modal>
    </div>
  )
}

export default ViewStockReceptionForm
