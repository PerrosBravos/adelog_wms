// import AdministrationLayout from '@/components/layouts'
// import IconSelector from '@/components/molecules/IconSelector'
// import Table from '@/components/organisms/Table'
// import { authUserHeader } from '@/graphql/authSSR'
// import { GetInInvoicesQuery, InInvoiceStatusEnum, useGetInInvoicesQuery } from '@/graphql/graphql-types'
// import { getRowNumber } from '@/helpers/common.helper'
// import { IPageBaseProps } from '@/interfaces/global.interface'
// import { useDebounce } from '@/lib/hooks/useDebounce'
// import { IN_INVOICES_ROUTE } from '@/utils/routes'
// import { Button, Checkbox, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@heroui/react'
// import { GetServerSideProps, NextPage } from 'next'
// import { useRouter } from 'next/router'
// import React, { useState } from 'react'

// const InInvoices: NextPage<IPageBaseProps> = ({ user }) => {
//   const onDebounceFuntion = useDebounce
//   const [statusInvoices, setStatusInvoices] = useState<InInvoiceStatusEnum[]>([])
//   const router = useRouter()
//   const { data, refetch, loading, variables } = useGetInInvoicesQuery({
//     fetchPolicy: 'network-only',
//     variables: {
//       getOutInvoicesInput: {
//         statusInvoices
//       }
//     }
//   })
//   const onHandleChangeRows = (rows: number) => {
//     refetch({
//       getOutInvoicesInput: {
//         ...variables?.getOutInvoicesInput,
//         statusInvoices,
//         rows,
//         page: 1
//       }
//     })
//   }
//   const onHandleChangePage = (page: number) => {
//     refetch({
//       getOutInvoicesInput: {
//         ...variables?.getOutInvoicesInput,
//         statusInvoices,
//         page
//       }
//     })
//   }
//   const onSearchInvoice = (filter: string) => {
//     refetch({
//       getOutInvoicesInput: {
//         ...variables?.getOutInvoicesInput,
//         statusInvoices,
//         page: 1,
//         filter
//       }
//     })
//   }
//   const onHandleSearchInvoice = onDebounceFuntion(onSearchInvoice)
//   function getInvoceStatus (invoice: NonNullable<NonNullable<GetInInvoicesQuery['getInInvoices']>['data']>[0]) {
//     if (invoice.isStockAdded) {
//       return {
//         title: 'Stock Agregado',
//         color: 'bg-green-500'
//       }
//     }
//     if (invoice.isReadyToAddToStockProcess) {
//       return {
//         title: 'Stock listo para agregar',
//         color: 'bg-blue-600'
//       }
//     }
//     if (invoice.isProcessStarted) {
//       return {
//         title: 'Proceso comenzado',
//         color: 'bg-yellow-600'
//       }
//     }
//     return {
//       title: 'Sin comenzar',
//       color: 'bg-red-600'
//     }
//   }
//   function getStatusInvoces (status: InInvoiceStatusEnum) {
//     switch (status) {
//       case InInvoiceStatusEnum.PROCESS_NOT_STARTED:
//         return 'Sin comenzar'
//       case InInvoiceStatusEnum.PROCESS_STARTED:
//         return 'En proceso'
//       case InInvoiceStatusEnum.NOT_READY_TO_ADD:
//         return 'No lista para agregar'
//       case InInvoiceStatusEnum.READY_TO_ADD:
//         return 'Listo para agregar'
//       case InInvoiceStatusEnum.STOCK_NOT_ADDED:
//         return 'Factura lista, pero no agregada a stock'
//       case InInvoiceStatusEnum.STOCK_ADDED:
//         return 'Factura agregada a stock'
//     }
//   }
//   const onHandleUpdateInvocesFilter = (status: InInvoiceStatusEnum) => {
//     const isAlredyAdd = statusInvoices.includes(status)
//     let updatedStatusInvoices: InInvoiceStatusEnum[] = []
//     if (isAlredyAdd) {
//       updatedStatusInvoices = statusInvoices.filter(invoiceStatus => invoiceStatus !== status)
//     } else {
//       updatedStatusInvoices = [...statusInvoices, status]
//     }
//     setStatusInvoices(updatedStatusInvoices)
//   }
//   return (
//     <AdministrationLayout pageTitle='Facturas Entrantes' user={user}>
//       <div className='w-full flex justify-between mb-7'>
//         <h2>Facturas Entrantes</h2>
//       </div>
//       <div className='w-full flex flex-col-reverse md:flex-row md:justify-end mb-4'>
//         <div className='md:mr-5 flex flex-row flex-wrap gap-1 items-center mt-4 md:mt-0'>
//           {statusInvoices.map((status, idx) => (
//             <div key={idx} className='bg-primary px-6 h-fit text-white font-bold py-2 rounded-full text-sm relative text-center'>
//               {getStatusInvoces(status)}
//               <button onClick={() => onHandleUpdateInvocesFilter(status)} type='button' className='absolute top-1 right-1 appearance-none outline-none'><IconSelector name='close' width='w-4' height='h-4'/></button>
//             </div>
//           ))}
//         </div>
//         <Dropdown placement="bottom-end">
//           <DropdownTrigger>
//             <button type='button' className='py-3 px-7 rounded-xl text-lg bg-white shadow-2xl flex gap-2 items-center w-fit'>
//               <IconSelector name='filter' width=''/>
//               <p>Filtrar</p>
//             </button>
//           </DropdownTrigger>
//           <DropdownMenu closeOnSelect={false} aria-label="Dynamic Actions">
//             <DropdownItem onClick={() => onHandleUpdateInvocesFilter(InInvoiceStatusEnum.PROCESS_STARTED)}>
//               <div className="w-full flex gap-2 items-center">
//                 <Checkbox onClick={() => onHandleUpdateInvocesFilter(InInvoiceStatusEnum.PROCESS_STARTED)} isSelected={statusInvoices.includes(InInvoiceStatusEnum.PROCESS_STARTED)} key={1} size='lg' name='page'>
//                   Proceso comenzado
//                 </Checkbox>
//               </div>
//             </DropdownItem>
//             <DropdownItem onClick={() => onHandleUpdateInvocesFilter(InInvoiceStatusEnum.READY_TO_ADD)}>
//               <div className="w-full flex gap-2 items-center">
//                 <Checkbox onClick={() => onHandleUpdateInvocesFilter(InInvoiceStatusEnum.READY_TO_ADD)} isSelected={statusInvoices.includes(InInvoiceStatusEnum.READY_TO_ADD)} key={1} size='lg' name='page'>
//                   listo para agregar
//                 </Checkbox>
//               </div>
//             </DropdownItem>
//             <DropdownItem onClick={() => onHandleUpdateInvocesFilter(InInvoiceStatusEnum.STOCK_ADDED)}>
//               <div className="w-full flex gap-2 items-center">
//                 <Checkbox onClick={() => onHandleUpdateInvocesFilter(InInvoiceStatusEnum.STOCK_ADDED)} isSelected={statusInvoices.includes(InInvoiceStatusEnum.STOCK_ADDED)} key={1} size='lg' name='page'>
//                   Agregadas
//                 </Checkbox>
//               </div>
//             </DropdownItem>
//           </DropdownMenu>
//         </Dropdown>
//       </div>
//       <Table
//         tableName='Facturas de entrada'
//         isLoading={loading}
//         onSearch={onHandleSearchInvoice}
//         titles={[
//           { name: '#' },
//           { name: 'Número de factura' },
//           { name: 'Tipo de factura' },
//           { name: 'Productos' },
//           { name: 'Cantidad de productos' },
//           { name: 'Fecha de creación' },
//           { name: 'Estado' },
//           { name: 'Acciones' }
//         ]}
//         items={
//           (data?.getInInvoices?.data || [])?.map((invoice, idx) => ({
//             content: [
//               <p key={idx} className='font-bold'>{getRowNumber(data?.getInInvoices?.currentPage!, data?.getInInvoices.rows!, idx)}</p>,
//               <div key={idx}>
//                 <p>{invoice.invoiceNumber}</p>
//                 <a href={invoice.urlPublicView} target='_blank' className='underline text-secondary mt-2'>Ver factura</a>
//               </div>,
//               <p key={idx}>{invoice.invoiceDocumentType}</p>,
//               <div key={idx} className='min-w-[400px] w-full'>
//                 {invoice.items.map((item, idx) => (
//                   <div key={idx}>
//                     <p className={'bg-blue-200 text-blue-600 font-semibold w-fit rounded-full px-5 py-2 m-auto my-1'}>{item.sku} - {item.qty} Unidades</p>
//                   </div>
//                 ))}
//               </div>,
//               <p key={idx} className='font-bold'>{invoice.items.length} {invoice.items.length > 1 ? 'Productos' : 'Producto'}</p>,
//               <p key={idx}>{new Date(invoice.createdAt).toLocaleDateString()}</p>,
//               <p key={idx} className={`${getInvoceStatus(invoice).color} text-white font-bold text-lg px-3 py-1 rounded-full w-fit m-auto`}>{getInvoceStatus(invoice).title}</p>,
//               <div key={idx} className='flex gap-2 justify-center'>
//                 {!invoice.isStockAdded &&
//                   <Button onClick={() => router.push(`${IN_INVOICES_ROUTE.url}/${invoice.id}`)} className='bg-green-600 hover:bg-green-500 text-white font-bold flex gap-2 items-center'>
//                     <IconSelector name='in-invoices' width='w-4'/>
//                     Agregar
//                   </Button>
//                 }
//                 <Button onClick={() => router.push(`${IN_INVOICES_ROUTE.url}/${invoice.id}/view`)} className='bg-blue-600 hover:bg-blue-500 text-white font-bold flex gap-2 items-center'>
//                   <IconSelector name='eye' width='w-4'/>
//                   Ver
//                 </Button>
//               </div>
//             ]
//           }))
//         }
//         itemsPerPage={data?.getInInvoices?.rows || 0}
//         currentPage={data?.getInInvoices?.currentPage || 0}
//         totalPages={data?.getInInvoices?.totalPages || 0}
//         onChangeRow={onHandleChangeRows}
//         onChangePage={onHandleChangePage}
//       />
//     </AdministrationLayout>
//   )
// }

// export default InInvoices

// export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)

import { authUserHeader } from '@/graphql/authSSR'
import { GetServerSideProps } from 'next'
import React from 'react'

const InInvoices = () => {
  return (
    <div>InInvoices</div>
  )
}

export default InInvoices
export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
