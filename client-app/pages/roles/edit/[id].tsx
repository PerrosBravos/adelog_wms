import AdministrationLayout from '@/components/layouts'
import UpdateRoleForm from '@/components/organisms/forms/roles/EditRoleForm'
import { authUserHeader } from '@/graphql/authSSR'
import { StatusEnum, UpdateRoleInput, useGetRoleByIdQuery, useUpdateRoleMutation } from '@/graphql/graphql-types'
import { IPageBaseProps } from '@/interfaces/global.interface'
import Message from '@/lib/message'
import { ROLES_ROUTE } from '@/utils/routes'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React from 'react'

const EditRolePage: NextPage<IPageBaseProps> = ({ user }) => {
  const router = useRouter()
  const { id } = router.query
  const { data: roleResponse, loading: loadingRole } = useGetRoleByIdQuery({
    fetchPolicy: 'network-only',
    variables: {
      id: id!.toString()
    }
  })
  const [updateRole, { loading: isSubmitingUpdateRole }] = useUpdateRoleMutation({
    onError(error) {
      console.log('🚀 ~ file: [id].tsx:21 ~ onError ~ error:', error)
      Message.errorMessage('No se pudo actualizar el rol, intentalo nuevamente')
    }
  })
  const onHandleUpdateRole = (updateRoleInput: UpdateRoleInput) => {
    updateRole({
      variables: {
        updateRoleInput
      },
      onCompleted(data) {
        if (data.updateRole.status !== StatusEnum.OK) {
          return Message.errorMessage(data.updateRole.message)
        }
        Message.okMessage(data.updateRole.message)
        router.push(ROLES_ROUTE.url)
      }
    })
  }
  return (
    <AdministrationLayout pageTitle='Editar Role' user={user} loading={loadingRole}>
      <UpdateRoleForm
        roleInformation={roleResponse?.getRoleById.data || null}
        onSubmit={onHandleUpdateRole}
        isSubmiting={isSubmitingUpdateRole}
      />
    </AdministrationLayout>
  )
}

export default EditRolePage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
