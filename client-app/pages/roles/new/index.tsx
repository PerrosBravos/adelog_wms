import AdministrationLayout from '@/components/layouts'
import NewRoleForm from '@/components/organisms/forms/roles/NewRoleForm'
import { authUserHeader } from '@/graphql/authSSR'
import { CreateRoleInput, StatusEnum, useCreateRoleMutation } from '@/graphql/graphql-types'
import { IPageBaseProps } from '@/interfaces/global.interface'
import Message from '@/lib/message'
import { ROLES_ROUTE } from '@/utils/routes'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React from 'react'

const NewRolesPage: NextPage<IPageBaseProps> = ({ user }) => {
  const router = useRouter()
  const [createRole, { loading: isSubmtingCreateRole }] = useCreateRoleMutation({
    onError(error) {
      console.log('🚀 ~ file: index.tsx:12 ~ onError ~ error):', error)
      Message.errorMessage('No se pudo crear el rol, intentelo nuevamente')
    }
  })
  const onHandleCreateRole = (createRoleInput: CreateRoleInput) => {
    createRole({
      variables: {
        createRoleInput
      },
      onCompleted(data) {
        if (data.createRole.status !== StatusEnum.OK) {
          return Message.errorMessage(data.createRole.message)
        }
        Message.okMessage(data.createRole.message)
        router.push(ROLES_ROUTE.url)
      }
    })
  }
  return (
    <AdministrationLayout pageTitle='Nuevo Role' user={user}>
      <NewRoleForm onSubmit={onHandleCreateRole} isSubmiting={isSubmtingCreateRole} />
    </AdministrationLayout>
  )
}

export default NewRolesPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
