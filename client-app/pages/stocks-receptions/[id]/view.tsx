import AdministrationLayout from '@/components/layouts'
import RegisterStockReceptionForm from '@/components/organisms/forms/stockReception'
import { authUserHeader } from '@/graphql/authSSR'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React from 'react'

const SingleStockReception: NextPage<IPageBaseProps> = ({ user }) => {
  const router = useRouter()
  const { id } = router.query
  return (
    <AdministrationLayout pageTitle='Boleta de recepción' user={user}>
      <RegisterStockReceptionForm isEditable={false} stockReceptionId={id!.toString()} />
    </AdministrationLayout>
  )
}

export default SingleStockReception

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
