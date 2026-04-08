import AdministrationLayout from '@/components/layouts'
import RegisterStockReceptionForm from '@/components/organisms/forms/stockReception'
import { authUserHeader } from '@/graphql/authSSR'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React from 'react'

const StockReception: NextPage<IPageBaseProps> = ({ user }) => {
  const router = useRouter()
  const { id } = router.query
  return (
    <AdministrationLayout pageTitle='Recepción de stock' user={user}>
      <RegisterStockReceptionForm isEditable stockReceptionId={id!.toString()} />
    </AdministrationLayout>
  )
}

export default StockReception

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
