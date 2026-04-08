import { UpdateRoleInput, GetPagesQuery, ModuleEnum, PermissionEnum, useGetPagesQuery } from '@/graphql/graphql-types'
import React, { useEffect } from 'react'
import { useFieldArray, useForm, Controller } from 'react-hook-form'
import { Input, Select, FormSection, FormRow } from '@/components/molecules/Form'
import { Button } from '@/components/atoms/Button'
import { ArrowLeftIcon, UserGroupIcon } from '@heroicons/react/24/outline'
import { useRouter } from 'next/router'

type TEditRoleFormProps = {
  onSubmit: (updateRoleInput: UpdateRoleInput) => void
  isSubmiting?: boolean
  roleInformation: any
}

const EditRoleForm: React.FC<TEditRoleFormProps> = ({ onSubmit, isSubmiting, roleInformation }) => {
  const router = useRouter()
  const { data: pagesResponse } = useGetPagesQuery({
    fetchPolicy: 'network-only'
  })

  const { control, handleSubmit, getValues, watch, reset, formState: { errors } } = useForm<UpdateRoleInput>({
    defaultValues: {
      id: roleInformation?.id || '',
      name: roleInformation?.name || '',
      description: roleInformation?.description || '',
      status: roleInformation?.status !== undefined ? roleInformation.status : true,
      pages: roleInformation?.pages || [],
      modules: roleInformation?.modules || []
    }
  })

  useEffect(() => {
    if (roleInformation) {
      reset({
        id: roleInformation.id,
        name: roleInformation.name || '',
        description: roleInformation.description || '',
        status: roleInformation.status !== undefined ? roleInformation.status : true,
        pages: roleInformation.pages || [],
        modules: roleInformation.modules || []
      })
    }
  }, [roleInformation, reset])

  const { append: appendPages, remove: removePages } = useFieldArray({
    control,
    name: 'pages'
  })

  const { fields: modulesFields, append: appendModules, remove: removeModules } = useFieldArray({
    control,
    name: 'modules'
  })

  const pages = watch('pages') || []
  const modules = watch('modules') || []
  const status = watch('status')

  function getModule(module: ModuleEnum): string {
    switch (module) {
      case ModuleEnum.CONFIGURATION:
        return 'Configuración'
      case ModuleEnum.PRODUCT:
        return 'Productos'
      case ModuleEnum.USER:
        return 'Usuarios'
      case ModuleEnum.STOCK:
        return 'Stocks'
      case ModuleEnum.INVOICE:
        return 'Facturas'
      default:
        return module
    }
  }

  function getPermissions(): { label: string, value: any }[] {
    return [
      {
        label: 'Solo Lectura',
        value: PermissionEnum.R
      },
      {
        label: 'Lectura y Escritura',
        value: PermissionEnum.RW
      }
    ]
  }

  function getModuleIndex(module: ModuleEnum): number {
    return modulesFields.findIndex(itemModule => itemModule.module === module)
  }

  const onHandleAddPages = (isChecked: boolean, page: NonNullable<GetPagesQuery['getPages']>[0]) => {
    if (isChecked) {
      appendPages({
        page: page.page,
        url: page.url
      })
    } else {
      const pageIndex = pages.findIndex(pageItem => pageItem.page === page.page && pageItem.url === page.url)
      if (pageIndex !== -1) removePages(pageIndex)
    }
  }

  const onHandleSelectModule = (isChecked: boolean, module: ModuleEnum) => {
    if (isChecked) {
      appendModules({
        module,
        permission: PermissionEnum.RW
      })
    } else {
      const moduleIndex = getModuleIndex(module)
      if (moduleIndex !== -1) removeModules(moduleIndex)
    }
  }

  const isPageChecked = (page: NonNullable<GetPagesQuery['getPages']>[0]): boolean => {
    return pages.some(p => p.page === page.page && p.url === page.url)
  }

  const isModuleChecked = (module: ModuleEnum): boolean => {
    return getModuleIndex(module) !== -1
  }

  const handleFormSubmit = (data: UpdateRoleInput) => {
    onSubmit({
      ...data,
      id: roleInformation?.id
    })
  }

  const usersCount = roleInformation?.usersCount || 0

  return (
    <div style={{ padding: '32px', background: '#f9fafb', minHeight: '100vh' }}>
      {/* Header with back button and title */}
      <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          type="button"
          onClick={() => router.back()}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#f3f4f6'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'white'
          }}
        >
          <ArrowLeftIcon style={{ width: '20px', height: '20px', color: '#6b7280' }} />
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0, lineHeight: 1.2 }}>
            Editar Rol
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
            <span style={{ fontSize: '14px', color: '#6b7280' }}>
              Código: {roleInformation?.code || 'N/A'}
            </span>
            <span style={{ fontSize: '14px', color: '#d1d5db' }}>•</span>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 10px',
              borderRadius: '12px',
              background: usersCount > 0 ? '#dbeafe' : '#f3f4f6',
              fontSize: '13px',
              fontWeight: 600,
              color: usersCount > 0 ? '#1e40af' : '#6b7280'
            }}>
              <UserGroupIcon style={{ width: '14px', height: '14px' }} />
              {usersCount} {usersCount === 1 ? 'usuario' : 'usuarios'}
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <FormSection
          title="1.- Información Básica"
          description="Datos principales del rol"
        >
          <FormRow columns={1}>
            <Controller
              name="name"
              control={control}
              rules={{ required: 'El nombre es requerido' }}
              render={({ field }) => (
                <Input
                  {...field}
                  value={field.value || ''}
                  label="Nombre del Rol"
                  placeholder="Ej: Editor, Administrador..."
                  isRequired
                  error={errors.name?.message}
                />
              )}
            />
          </FormRow>
          <FormRow columns={1}>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  value={field.value || ''}
                  label="Descripción"
                  placeholder="Describe las responsabilidades de este rol..."
                  helperText="Opcional: Ayuda a otros a entender el propósito del rol"
                />
              )}
            />
          </FormRow>
        </FormSection>

        <FormSection
          title="2.- Permisos por Módulo"
          description="Define los niveles de acceso a cada módulo del sistema"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {Object.keys(ModuleEnum).map(key => ModuleEnum[key as keyof typeof ModuleEnum]).map((module, index) => {
              const moduleIndex = getModuleIndex(module)
              const isChecked = isModuleChecked(module)

              return (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: isChecked ? '#f0f9ff' : 'white',
                  border: `1px solid ${isChecked ? '#bae6fd' : '#e5e7eb'}`,
                  borderRadius: '8px',
                  transition: 'all 0.2s'
                }}>
                  <div className="form-checkbox" style={{ flex: 1 }}>
                    <input
                      type="checkbox"
                      id={`module-${module}`}
                      checked={isChecked}
                      onChange={(e) => onHandleSelectModule(e.target.checked, module)}
                    />
                    <label htmlFor={`module-${module}`} style={{ fontWeight: 500 }}>
                      {getModule(module)}
                    </label>
                  </div>
                  {moduleIndex !== -1 && (
                    <div style={{ width: '200px' }}>
                      <Controller
                        name={`modules.${moduleIndex}.permission`}
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            label=""
                            placeholder="Seleccionar permiso"
                            options={getPermissions()}
                          />
                        )}
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </FormSection>

        <FormSection
          title="3.- Acceso a Páginas"
          description="Selecciona las páginas a las que este rol puede acceder"
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '12px'
          }}>
            {(pagesResponse?.getPages || []).map((page, index) => (
              <div key={index} className="form-checkbox" style={{
                padding: '12px',
                background: isPageChecked(page) ? '#f0fdf4' : 'white',
                border: `1px solid ${isPageChecked(page) ? '#bbf7d0' : '#e5e7eb'}`,
                borderRadius: '8px',
                transition: 'all 0.2s'
              }}>
                <input
                  type="checkbox"
                  id={`page-${page.page}`}
                  checked={isPageChecked(page)}
                  onChange={(e) => onHandleAddPages(e.target.checked, page)}
                />
                <label htmlFor={`page-${page.page}`} style={{ fontWeight: 500 }}>
                  {page.name}
                  <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                    {page.url}
                  </div>
                </label>
              </div>
            ))}
          </div>
        </FormSection>

        <FormSection
          title="4.- Estado del Rol"
          description={
            usersCount > 0
              ? `Este rol está asignado a ${usersCount} ${usersCount === 1 ? 'usuario' : 'usuarios'}. Al desactivarlo, estos usuarios perderán sus permisos.`
              : "Define si el rol estará activo o inactivo"
          }
        >
          <Controller
            name="status"
            control={control}
            render={({ field: { value, onChange } }) => (
              <div>
                <div className="form-checkbox">
                  <input
                    type="checkbox"
                    id="status"
                    checked={value || false}
                    onChange={(e) => onChange(e.target.checked)}
                  />
                  <label htmlFor="status">
                    Rol activo (puede ser asignado a usuarios)
                  </label>
                </div>
                {usersCount > 0 && !value && (
                  <div style={{
                    marginTop: '12px',
                    padding: '12px 16px',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    borderRadius: '8px',
                    color: '#991b1b',
                    fontSize: '14px'
                  }}>
                    ⚠️ <strong>Atención:</strong> Al desactivar este rol, {usersCount} {usersCount === 1 ? 'usuario quedará' : 'usuarios quedarán'} sin permisos hasta que se les asigne otro rol.
                  </div>
                )}
              </div>
            )}
          />
        </FormSection>

        <div className="form-actions">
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
    </div>
  )
}

export default EditRoleForm
