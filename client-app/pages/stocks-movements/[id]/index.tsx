import AdministrationLayout from '@/components/layouts'
import ExecuteStockMovementForm from '@/components/organisms/forms/stockMovement/ExecuteStockMovementForm'
import { authUserHeader } from '@/graphql/authSSR'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React from 'react'

const StockMovementExecutionPage: NextPage<IPageBaseProps> = ({ user }) => {
  const router = useRouter()
  const { id } = router.query
  // Ensure id is available
  if (!id) return null

  return (
    <AdministrationLayout pageTitle='Verificar Movimiento' user={user}>
      <ExecuteStockMovementForm stockMovementId={id.toString()} />
    </AdministrationLayout>
  )
}

export default StockMovementExecutionPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
