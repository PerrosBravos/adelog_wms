import React, { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Button } from '@/components/atoms/Button'
import { WarehouseTypeEnum } from '@/graphql/graphql-types'
import { WarehouseFormInput } from '../types'
import { Switch } from '@heroui/react'

interface WarehouseFormProps {
    defaultValues?: Partial<WarehouseFormInput>
    onSubmit: (data: WarehouseFormInput) => void
    onCancel: () => void
    isLoading?: boolean
    isEdit?: boolean
}

const WarehouseForm: React.FC<WarehouseFormProps> = ({
    defaultValues,
    onSubmit,
    onCancel,
    isLoading = false,
    isEdit = false
}) => {
    const { control, handleSubmit, formState: { errors }, reset, watch } = useForm<WarehouseFormInput>({
        defaultValues: {
            warehouseType: WarehouseTypeEnum.SALES,
            status: true,
            ...defaultValues
        }
    })

    // Reset form when defaultValues change
    useEffect(() => {
        if (defaultValues) {
            reset({
                warehouseType: WarehouseTypeEnum.SALES,
                status: true,
                ...defaultValues
            })
        }
    }, [defaultValues, reset])

    const statusValue = watch('status')

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full" style={{ padding: '4px' }}>

            {/* Form Layout - Using grid via standard classes or Tailwind if avail, 
                but structure is: Name | Type 
                               Status (full width)
            */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8" style={{ display: 'grid', gap: '2rem' }}>

                {/* Name Field */}
                <div className="form-group w-full" style={{ marginBottom: 0 }}>
                    <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>
                        Nombre del Almacén <span className="text-red-500">*</span>
                    </label>
                    <div className={`form-input-wrapper ${errors.name ? 'form-input-wrapper--error' : ''}`}>
                        <Controller
                            control={control}
                            name="name"
                            rules={{ required: 'El nombre es requerido' }}
                            render={({ field }) => (
                                <input
                                    {...field}
                                    type="text"
                                    className="form-input"
                                    placeholder="Ej: Almacén Central"
                                    autoComplete="off"
                                />
                            )}
                        />
                    </div>
                    {errors.name && <span className="form-error" style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px' }}>{errors.name.message}</span>}
                </div>

                {/* Type Field */}
                <div className="form-group w-full" style={{ marginBottom: 0 }}>
                    <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>
                        Tipo de Almacén <span className="text-red-500">*</span>
                    </label>
                    <div className="form-input-wrapper">
                        <Controller
                            control={control}
                            name="warehouseType"
                            rules={{ required: 'El tipo de almacén es requerido' }}
                            render={({ field }) => (
                                <div style={{ position: 'relative' }}>
                                    <select {...field} className="form-select">
                                        <option value={WarehouseTypeEnum.SALES}>Ventas</option>
                                        <option value={WarehouseTypeEnum.RENT}>Renta</option>
                                        <option value={WarehouseTypeEnum.MAINTENANCE}>Mantenimiento</option>
                                    </select>
                                    <div className="form-select__icon" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '16px', height: '16px', color: '#6b7280' }}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    </div>
                                </div>
                            )}
                        />
                    </div>
                    {errors.warehouseType && <span className="form-error" style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px' }}>{errors.warehouseType.message}</span>}
                </div>

                {/* Status Toggle Block - Explicit Full Width */}
                <div className="col-span-full" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label mb-3 block" style={{ marginBottom: '0.75rem', display: 'block' }}>
                        Estado del Almacén
                    </label>
                    <div
                        className="flex items-center justify-between p-4 rounded-xl transition-colors"
                        style={{
                            background: '#f9fafb', // gray-50
                            border: '1px solid #e5e7eb', // gray-200
                            borderRadius: '12px',
                            padding: '16px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}
                    >
                        <div className="flex items-center gap-3" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            {/* Indicator dot */}
                            <div
                                style={{
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '50%',
                                    backgroundColor: statusValue ? '#22c55e' : '#ef4444', // green-500 : red-500
                                    boxShadow: statusValue ? '0 0 0 2px #bbf7d0' : '0 0 0 2px #fecaca' // ring effect
                                }}
                            />
                            <span style={{
                                fontSize: '14px',
                                fontWeight: 500,
                                color: statusValue ? '#111827' : '#6b7280' // gray-900 : gray-500
                            }}>
                                {statusValue ? 'Activo' : 'Inactivo'}
                            </span>
                        </div>
                        <Controller
                            control={control}
                            name="status"
                            render={({ field: { onChange, value } }) => (
                                <Switch
                                    isDisabled={false}
                                    size="md"
                                    color="success"
                                    isSelected={value}
                                    onValueChange={onChange}
                                    aria-label="Status"
                                    classNames={{
                                        wrapper: value ? "group-data-[selected=true]:bg-green-500" : "bg-gray-300",
                                    }}
                                />
                            )}
                        />
                    </div>
                </div>

            </div>

            {/* Footer Actions */}
            <div className="flex justify-end pt-6 border-t border-gray-100 mt-auto" style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    variant="primary"
                    type="submit"
                    isLoading={isLoading}
                    className="bg-[#0f172a] hover:bg-[#1e293b] text-white font-medium px-8 py-2.5 rounded-lg shadow-sm"
                    style={{ backgroundColor: '#0f172a', color: 'white', padding: '10px 32px', borderRadius: '8px' }}
                >
                    {isEdit ? 'Guardar Cambios' : 'Crear Almacén'}
                </Button>
            </div>

        </form>
    )
}

export default WarehouseForm
