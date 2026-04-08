import React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Button } from '@/components/atoms/Button'
import { ProductTypeEnum, CategoryEntity, GetAllCategoriesQuery } from '@/graphql/graphql-types'
import { ProductFormInput } from '../types'
import FormRow from '@/components/molecules/FormRow'

interface NewProductFormProps {
    categories: GetAllCategoriesQuery['getAllCategories']['data']
    onSubmit: (data: ProductFormInput) => void
    onCancel: () => void
    isLoading: boolean
}

const NewProductForm: React.FC<NewProductFormProps> = ({
    categories,
    onSubmit,
    onCancel,
    isLoading
}) => {
    const { control, handleSubmit, formState: { errors }, watch } = useForm<ProductFormInput>({
        defaultValues: {
            barcodeMandatory: false,
            productType: ProductTypeEnum.UNIT
        }
    })

    // Watch product type to conditionally show batch fields
    const productType = watch('productType')

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {/* Main Info Section */}
            <div className="form-section">
                <div className="form-section__header">
                    <h3 className="form-section__title">Información Principal</h3>
                    <p className="form-section__description">Detalles básicos del producto</p>
                </div>

                <div className="form-section__content">
                    <FormRow columns={2}>
                        <Controller
                            name="code"
                            control={control}
                            rules={{ required: 'El SKU es requerido' }}
                            render={({ field, fieldState: { error } }) => (
                                <div className="form-group">
                                    <label className="form-label">SKU / Código <span className="form-label__required">*</span></label>
                                    <input
                                        {...field}
                                        value={field.value ? field.value.toUpperCase() : ''}
                                        className={`form-input ${error ? 'form-input--error' : ''}`}
                                        placeholder="Ej: PROD-001"
                                        onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                                    />
                                    {error && <span className="form-error">{error.message}</span>}
                                </div>
                            )}
                        />
                        <Controller
                            name="productTitle"
                            control={control}
                            rules={{ required: 'El nombre es requerido' }}
                            render={({ field, fieldState: { error } }) => (
                                <div className="form-group">
                                    <label className="form-label">Nombre del Producto <span className="form-label__required">*</span></label>
                                    <input
                                        {...field}
                                        className={`form-input ${error ? 'form-input--error' : ''}`}
                                        placeholder="Ej: Botella de Agua 500ml"
                                    />
                                    {error && <span className="form-error">{error.message}</span>}
                                </div>
                            )}
                        />
                    </FormRow>

                    <FormRow columns={1}>
                        <Controller
                            name="description"
                            control={control}
                            render={({ field }) => (
                                <div className="form-group">
                                    <label className="form-label">Descripción</label>
                                    <input
                                        {...field}
                                        className="form-input"
                                        placeholder="Descripción detallada del producto..."
                                    />
                                </div>
                            )}
                        />
                    </FormRow>

                    <FormRow columns={3}>
                        <Controller
                            name="externalVariantId"
                            control={control}
                            render={({ field }) => (
                                <div className="form-group">
                                    <label className="form-label">SKU de Kame</label>
                                    <input
                                        {...field}
                                        className="form-input"
                                        placeholder="Identificador externo"
                                    />
                                </div>
                            )}
                        />

                        <Controller
                            name="category"
                            control={control}
                            render={({ field }) => (
                                <div className="form-group">
                                    <label className="form-label">Categoría</label>
                                    <select
                                        {...field}
                                        className="form-select"
                                        value={field.value || ''}
                                    >
                                        <option value="" disabled>Seleccione una categoría</option>
                                        {(categories || []).map((category: CategoryEntity) => (
                                            <option key={category.name} value={category.name}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        />

                        <Controller
                            name="productType"
                            control={control}
                            rules={{ required: 'El tipo es requerido' }}
                            render={({ field, fieldState: { error } }) => (
                                <div className="form-group">
                                    <label className="form-label">Tipo de Producto <span className="form-label__required">*</span></label>
                                    <select
                                        {...field}
                                        className={`form-select ${error ? 'form-input--error' : ''}`}
                                        value={field.value || ''}
                                    >
                                        <option value="" disabled>Seleccione tipo</option>
                                        <option value={ProductTypeEnum.BATCH}>Lote</option>
                                        <option value={ProductTypeEnum.UNIT}>Individual</option>
                                    </select>
                                    {error && <span className="form-error">{error.message}</span>}
                                </div>
                            )}
                        />
                    </FormRow>

                    <FormRow columns={1}>
                        <Controller
                            name="barcodeMandatory"
                            control={control}
                            render={({ field: { value, onChange } }) => (
                                <div className="form-checkbox">
                                    <input
                                        type="checkbox"
                                        id="barcodeMandatory"
                                        checked={value}
                                        onChange={(e) => onChange(e.target.checked)}
                                    />
                                    <label htmlFor="barcodeMandatory">El código de barras es obligatorio para este producto</label>
                                </div>
                            )}
                        />
                    </FormRow>
                </div>
            </div>

            {/* Dimensions Section */}
            <div className="form-section">
                <div className="form-section__header">
                    <h3 className="form-section__title">Dimensiones y Peso</h3>
                    <p className="form-section__description">Especificaciones de la unidad para cálculos logísticos</p>
                </div>

                <div className="form-section__content">
                    <FormRow columns={4}>
                        <Controller
                            name="height"
                            control={control}
                            render={({ field }) => (
                                <div className="form-group">
                                    <label className="form-label">Altura (mm)</label>
                                    <input
                                        {...field}
                                        type="number"
                                        className="form-input"
                                        placeholder="0"
                                        min={0}
                                        value={field.value?.toString() ?? ''}
                                        onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                    />
                                </div>
                            )}
                        />
                        <Controller
                            name="length"
                            control={control}
                            render={({ field }) => (
                                <div className="form-group">
                                    <label className="form-label">Longitud (mm)</label>
                                    <input
                                        {...field}
                                        type="number"
                                        className="form-input"
                                        placeholder="0"
                                        min={0}
                                        value={field.value?.toString() ?? ''}
                                        onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                    />
                                </div>
                            )}
                        />
                        <Controller
                            name="width"
                            control={control}
                            render={({ field }) => (
                                <div className="form-group">
                                    <label className="form-label">Ancho (mm)</label>
                                    <input
                                        {...field}
                                        type="number"
                                        className="form-input"
                                        placeholder="0"
                                        min={0}
                                        value={field.value?.toString() ?? ''}
                                        onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                    />
                                </div>
                            )}
                        />
                        <Controller
                            name="weight"
                            control={control}
                            render={({ field }) => (
                                <div className="form-group">
                                    <label className="form-label">Peso (kg)</label>
                                    <input
                                        {...field}
                                        type="number"
                                        className="form-input"
                                        placeholder="0"
                                        min={0}
                                        value={field.value?.toString() ?? ''}
                                        onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                    />
                                </div>
                            )}
                        />
                    </FormRow>
                </div>
            </div>

            {/* Batch Dimensions (Conditional) */}
            {productType === ProductTypeEnum.BATCH && (
                <div className="form-section">
                    <div className="form-section__header">
                        <h3 className="form-section__title">Dimensiones del Lote</h3>
                        <p className="form-section__description">Especificaciones por defecto para la caja o lote</p>
                    </div>

                    <div className="form-section__content">
                        <FormRow columns={4}>
                            <Controller
                                name="defaultBatchHeight"
                                control={control}
                                render={({ field }) => (
                                    <div className="form-group">
                                        <label className="form-label">Altura Lote (mm)</label>
                                        <input
                                            {...field}
                                            type="number"
                                            className="form-input"
                                            placeholder="0"
                                            min={0}
                                            value={field.value?.toString() ?? ''}
                                            onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                        />
                                    </div>
                                )}
                            />
                            <Controller
                                name="defaultBatchLength"
                                control={control}
                                render={({ field }) => (
                                    <div className="form-group">
                                        <label className="form-label">Longitud Lote (mm)</label>
                                        <input
                                            {...field}
                                            type="number"
                                            className="form-input"
                                            placeholder="0"
                                            min={0}
                                            value={field.value?.toString() ?? ''}
                                            onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                        />
                                    </div>
                                )}
                            />
                            <Controller
                                name="defaultBatchWidth"
                                control={control}
                                render={({ field }) => (
                                    <div className="form-group">
                                        <label className="form-label">Ancho Lote (mm)</label>
                                        <input
                                            {...field}
                                            type="number"
                                            className="form-input"
                                            placeholder="0"
                                            min={0}
                                            value={field.value?.toString() ?? ''}
                                            onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                        />
                                    </div>
                                )}
                            />
                            <Controller
                                name="defaultBatchWeight"
                                control={control}
                                render={({ field }) => (
                                    <div className="form-group">
                                        <label className="form-label">Peso Lote (kg)</label>
                                        <input
                                            {...field}
                                            type="number"
                                            className="form-input"
                                            placeholder="0"
                                            min={0}
                                            value={field.value?.toString() ?? ''}
                                            onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                        />
                                    </div>
                                )}
                            />
                        </FormRow>
                    </div>
                </div>
            )}

            <div className="form-actions">
                <Button type="button" variant="outline" onClick={onCancel}>
                    Cancelar
                </Button>
                <Button type="submit" variant="primary" isLoading={isLoading}>
                    Crear Producto
                </Button>
            </div>
        </form>
    )
}

export default NewProductForm
