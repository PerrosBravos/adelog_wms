// import AdministrationLayout from '@/components/layouts'
// import ViewInInvoceForm from '@/components/organisms/forms/inInvoice/View'
// import { authUserHeader } from '@/graphql/authSSR'
// import { IPageBaseProps } from '@/interfaces/global.interface'
// import { GetServerSideProps, NextPage } from 'next'
// import { useRouter } from 'next/router'
// import React from 'react'

// const ViewInInvoicePage: NextPage<IPageBaseProps> = ({ user }) => {
//   const router = useRouter()
//   const { id } = router.query
//   return (
//     <AdministrationLayout backButton user={user}>
//       <ViewInInvoceForm inInvoiceId={id!.toString()}/>
//     </AdministrationLayout>
//   )
// }

// export default ViewInInvoicePage

// export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)

import { authUserHeader } from '@/graphql/authSSR'
import { GetServerSideProps } from 'next'
import React from 'react'

const ViewInInvoicePage = () => {
  return (
    <div>ViewInInvoicePage</div>
  )
}

export default ViewInInvoicePage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
