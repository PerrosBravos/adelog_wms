// import React from 'react'
// import Table from '../../Table'
// import { useGetInInvoiceByIdQuery } from '@/graphql/graphql-types'
// import { CircularProgressbar } from 'react-circular-progressbar'
// import 'react-circular-progressbar/dist/styles.css'
// import IconSelector from '@/components/molecules/IconSelector'

// type TRegisterOutInvoceFormProps = {
//   inInvoiceId: string
// }

// const ViewInInvoceForm: React.FC<TRegisterOutInvoceFormProps> = ({ inInvoiceId }) => {
//   const { data: inInvoiceResponse, loading: loadingInvoiceQuery } = useGetInInvoiceByIdQuery({
//     fetchPolicy: 'network-only',
//     variables: {
//       id: inInvoiceId!.toString()
//     }
//   })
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
//         tableName='Productos a descontar de stock'
//         isLoading={loadingInvoiceQuery}
//         enablePagination={false}
//         titles={[
//           { name: '#' },
//           { name: 'Sku' },
//           { name: 'Unidades' },
//           { name: 'Códigos de barras' },
//           { name: 'Estado' }
//         ]}
//         items={
//           (inInvoiceResponse?.getInInvoiceById.data?.items || [])?.map((item, idx) => ({
//             content: [
//               <p key={idx} className='font-bold'>{idx + 1}</p>,
//               <p key={idx} className='text-base font-bold'>{item.sku}</p>,
//               <div key={idx} className='w-24 m-auto'>
//                 <CircularProgressbar value={item.barCodes.length} maxValue={item.qty} text={`${item.barCodes.length.toString()} Unid.`}/>
//                 <p className='mt-2'>Unid. Totales: {item.qty}</p>
//               </div>,
//               <div className='flex flex-col items-center gap-2' key={idx}>
//                 {item.barCodes.length === 0 && <p className='text-center'>No se tiene agregado ningún código</p>}
//                 {item.barCodes.map((barCode, index) => (
//                   <div key={index} className='outline-none px-4 py-2 flex items-center gap-2 bg-transparent text-primary border-2 rounded-full border-primary'>
//                     <p className='text-inherint font-bold'>{barCode}</p>
//                   </div>
//                 ))}
//               </div>,
//               <p key={idx} className={`${item.isReadyToAddedProcess ? 'bg-green-600' : 'bg-yellow-500'} text-white px-5 w-fit font-bold m-auto py-2 rounded-full`}>{item.isReadyToAddedProcess ? 'Completado' : 'Códigos faltantes'}</p>
//             ]
//           }))
//         }
//       />
//     </div>
//   )
// }

// export default ViewInInvoceForm

// import React from 'react'

const View = () => {
  return (
    <div>View</div>
  )
}

export default View
