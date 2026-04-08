import AdministrationLayout from '@/components/layouts'
import RegisterOutInvoceForm from '@/components/organisms/forms/outInvoice'
import { authUserHeader } from '@/graphql/authSSR'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React from 'react'

const SingleInvoice: NextPage<IPageBaseProps> = ({ user }) => {
  const router = useRouter()
  const { id } = router.query
  return (
    <AdministrationLayout pageTitle='Factura saliente' user={user}>
      <RegisterOutInvoceForm isEditable={false} invoiceId={id!.toString()} />
    </AdministrationLayout>
  )
}

export default SingleInvoice

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
