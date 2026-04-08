import { UpdateUserInput, useGetRolesQuery, useDeleteUserMutation, StatusEnum } from '@/graphql/graphql-types'
import React, { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Input, Select, FormSection, FormRow } from '@/components/molecules/Form'
import { Button } from '@/components/atoms/Button'
import { TrashIcon } from '@heroicons/react/24/outline'
import { ConfirmModal } from '@/components/molecules/Modal'
import Message from '@/lib/message'
import { USER_ROUTE } from '@/utils/routes'

type TEditUserFormProps = {
  onSubmit: (updateUserInput: UpdateUserInput) => void
  isSubmiting?: boolean
  defaultValues?: Partial<UpdateUserInput>
  userId: string
  userEmail?: string
  onDeleteSuccess?: () => void
}

const EditUserForm: React.FC<TEditUserFormProps> = ({
  onSubmit,
  isSubmiting,
  defaultValues,
  userId,
  userEmail,
  onDeleteSuccess
}) => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)

  const { data: rolesResponse } = useGetRolesQuery({
    fetchPolicy: 'network-only',
    variables: {
      paginationInput: {
        page: 1,
        rows: 100
      }
    }
  })

  const [deleteUser, { loading: deletingUser }] = useDeleteUserMutation({
    onCompleted(data) {
      if (data.deleteUser.status === StatusEnum.OK) {
        Message.okMessage(data.deleteUser.message)
        if (onDeleteSuccess) onDeleteSuccess()
      } else {
        Message.errorMessage(data.deleteUser.message)
      }
    },
    onError(error) {
      Message.errorMessage('Error al eliminar usuario')
      console.error(error)
    }
  })

  const { control, handleSubmit, reset, formState: { errors } } = useForm<UpdateUserInput>({
    defaultValues: {
      isRoot: false,
      status: true,
      ...defaultValues
    }
  })

  useEffect(() => {
    if (defaultValues) {
      reset({
        isRoot: false,
        status: true,
        ...defaultValues
      })
    }
  }, [defaultValues, reset])

  const roleOptions = (rolesResponse?.getRoles.data || []).map(role => ({
    value: role.id,
    label: role.name
  }))

  const handleFormSubmit = (data: UpdateUserInput) => {
    onSubmit({
      ...data,
      id: userId
    })
  }

  const handleDelete = () => {
    deleteUser({
      variables: {
        id: userId
      }
    })
  }

  return (
    <div style={{ padding: '24px' }}>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <FormSection
          title="1.- Información Personal"
          description="Datos básicos del usuario"
        >
          <FormRow columns={3}>
            <Controller
              name="name"
              control={control}
              rules={{ required: 'El nombre es requerido' }}
              render={({ field }) => (
                <Input
                  {...field}
                  value={field.value || ''}
                  label="Nombre"
                  placeholder="Ingrese el nombre"
                  isRequired
                  error={errors.name?.message}
                />
              )}
            />
            <Controller
              name="lastName"
              control={control}
              rules={{ required: 'El apellido es requerido' }}
              render={({ field }) => (
                <Input
                  {...field}
                  value={field.value || ''}
                  label="Apellido"
                  placeholder="Ingrese el apellido"
                  isRequired
                  error={errors.lastName?.message}
                />
              )}
            />
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  value={field.value || ''}
                  label="Teléfono"
                  placeholder="+56 9 1234 5678"
                  type="tel"
                />
              )}
            />
          </FormRow>
        </FormSection>

        <FormSection
          title="2.- Configuración de la Cuenta"
          description="Credenciales y permisos de acceso"
        >
          <FormRow columns={2}>
            <Controller
              name="password"
              control={control}
              rules={{
                minLength: {
                  value: 6,
                  message: 'La contraseña debe tener al menos 6 caracteres'
                }
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  value={field.value || ''}
                  label="Nueva Contraseña"
                  placeholder="Dejar en blanco para mantener la actual"
                  type="password"
                  error={errors.password?.message}
                  helperText="Solo completar si desea cambiar la contraseña"
                />
              )}
            />
            <Controller
              name="roleId"
              control={control}
              rules={{ required: 'Debe seleccionar un rol' }}
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value || ''}
                  label="Rol del Usuario"
                  placeholder="Seleccione un rol"
                  options={roleOptions}
                  isRequired
                  error={errors.roleId?.message}
                />
              )}
            />
          </FormRow>

          <FormRow columns={2}>
            <Controller
              name="status"
              control={control}
              render={({ field: { value, onChange } }) => (
                <div className="form-group">
                  <label className="form-label" style={{ marginBottom: '12px' }}>
                    Estado del Usuario
                  </label>
                  <div className="form-checkbox">
                    <input
                      type="checkbox"
                      id="status"
                      checked={value || false}
                      onChange={(e) => onChange(e.target.checked)}
                    />
                    <label htmlFor="status">
                      Usuario activo (puede iniciar sesión)
                    </label>
                  </div>
                </div>
              )}
            />
            <Controller
              name="isRoot"
              control={control}
              render={({ field: { value, onChange } }) => (
                <div className="form-group">
                  <label className="form-label" style={{ marginBottom: '12px' }}>
                    Permisos Especiales
                  </label>
                  <div className="form-checkbox">
                    <input
                      type="checkbox"
                      id="isRoot"
                      checked={value || false}
                      onChange={(e) => onChange(e.target.checked)}
                    />
                    <label htmlFor="isRoot">
                      Acceso de super administrador (permite acceso a todas las funciones)
                    </label>
                  </div>
                </div>
              )}
            />
          </FormRow>
        </FormSection>

        <div className="form-actions">
          <Button
            type="button"
            variant="danger"
            size="lg"
            icon={<TrashIcon style={{ width: '20px', height: '20px' }} />}
            onClick={() => setDeleteModalOpen(true)}
          >
            Eliminar Usuario
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSubmiting}
          >
            Guardar Cambios
          </Button>
        </div>
      </form>

      <ConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="Eliminar Usuario"
        message={`¿Está seguro que desea eliminar al usuario "${userEmail}"? Esta acción marcará al usuario como inactivo.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        variant="danger"
        isLoading={deletingUser}
      />
    </div>
  )
}

export default EditUserForm
