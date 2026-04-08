import AdministrationLayout from '@/components/layouts'
import RegisterStockMovementForm from '@/components/organisms/forms/stockMovement'
import { authUserHeader } from '@/graphql/authSSR'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React from 'react'

const SingleStockReception: NextPage<IPageBaseProps> = ({ user }) => {
  const router = useRouter()
  const { id } = router.query
  return (
    <AdministrationLayout pageTitle='Boleta de recepción' user={user} backButton>
      <RegisterStockMovementForm stockMovementId={id as string} isEditable={false} />
      </AdministrationLayout>
  )
}

export default SingleStockReception

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
