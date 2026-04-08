// import AdministrationLayout from '@/components/layouts'
// import RegisterInInvoceForm from '@/components/organisms/forms/inInvoice'
// import { authUserHeader } from '@/graphql/authSSR'
// import { IPageBaseProps } from '@/interfaces/global.interface'
// import { GetServerSideProps, NextPage } from 'next'
// import { useRouter } from 'next/router'
// import React from 'react'

// const AddStockPage: NextPage<IPageBaseProps> = ({ user }) => {
//   const router = useRouter()
//   const { id } = router.query
//   return (
//     <AdministrationLayout backButton user={user}>
//       <RegisterInInvoceForm invoiceId={id!.toString()}/>
//     </AdministrationLayout>
//   )
// }

// export default AddStockPage

// export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)

import { authUserHeader } from '@/graphql/authSSR'
import { GetServerSideProps } from 'next'
import React from 'react'

const AddStockPage = () => {
  return (
    <div>AddStockPage</div>
  )
}

export default AddStockPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
