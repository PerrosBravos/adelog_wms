import { CreateUserInput, useGetRolesQuery } from '@/graphql/graphql-types'
import React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Input, Select, FormSection, FormRow } from '@/components/molecules/Form'
import { Button } from '@/components/atoms/Button'

type TNewUserFormProps = {
  onSubmit: (createUserInput: CreateUserInput) => void
  isSubmiting?: boolean
}

const NewUserForm: React.FC<TNewUserFormProps> = ({ onSubmit, isSubmiting }) => {
  const { data: rolesResponse } = useGetRolesQuery({
    fetchPolicy: 'network-only',
    variables: {
      paginationInput: {
        page: 1,
        rows: 100
      }
    }
  })

  const { control, handleSubmit, formState: { errors } } = useForm<CreateUserInput>({
    defaultValues: {
      isRoot: false,
      status: true
    }
  })

  const roleOptions = (rolesResponse?.getRoles.data || []).map(role => ({
    value: role.id,
    label: role.name
  }))

  return (
    <div style={{ padding: '24px' }}>
      <form onSubmit={handleSubmit(onSubmit)}>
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
              name="email"
              control={control}
              rules={{
                required: 'El correo es requerido',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Correo electrónico inválido'
                }
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  value={field.value || ''}
                  label="Correo Electrónico"
                  placeholder="usuario@ejemplo.com"
                  type="email"
                  isRequired
                  error={errors.email?.message}
                />
              )}
            />
            <Controller
              name="password"
              control={control}
              rules={{
                required: 'La contraseña es requerida',
                minLength: {
                  value: 6,
                  message: 'La contraseña debe tener al menos 6 caracteres'
                }
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  value={field.value || ''}
                  label="Contraseña"
                  placeholder="••••••••"
                  type="password"
                  isRequired
                  error={errors.password?.message}
                  helperText="Mínimo 6 caracteres"
                />
              )}
            />
          </FormRow>

          <FormRow columns={2}>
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
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSubmiting}
          >
            Crear Usuario
          </Button>
        </div>
      </form>
    </div>
  )
}

export default NewUserForm
