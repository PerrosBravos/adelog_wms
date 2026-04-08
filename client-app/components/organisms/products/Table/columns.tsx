import React from 'react'
import { ArrowUpIcon, ArrowRightIcon, ArrowsPointingOutIcon, ScaleIcon, PencilSquareIcon, EyeIcon } from '@heroicons/react/24/outline'
import { SortOrderEnum, ProductTypeEnum, GetProductsQuery } from '@/graphql/graphql-types'
import { getRowNumber } from '@/helpers/index'
import { IconButton } from '@/components/atoms/Button'

type Product = NonNullable<NonNullable<GetProductsQuery['getProducts']>['data']>[0]

export const useProductTableColumns = (
    products: Product[],
    pagination: { currentPage: number, rows: number },
    onSort: (field: string, order: SortOrderEnum) => void,
    onEdit: (product: Product) => void,
    onView: (product: Product) => void,
    onToggleStatus: (product: Product) => void
) => {

    const titles = [
        { name: '#' },
        { name: 'SKU Interno', onUpClick: () => onSort('code', SortOrderEnum.ASC), onDownClick: () => onSort('code', SortOrderEnum.DESC) },
        { name: 'SKU Externo', onUpClick: () => onSort('externalVariantId', SortOrderEnum.ASC), onDownClick: () => onSort('externalVariantId', SortOrderEnum.DESC) },
        { name: 'Producto', onUpClick: () => onSort('productTitle', SortOrderEnum.ASC), onDownClick: () => onSort('productTitle', SortOrderEnum.DESC) },
        { name: 'Categoría', onUpClick: () => onSort('category', SortOrderEnum.ASC), onDownClick: () => onSort('category', SortOrderEnum.DESC) },
        { name: 'Tipo' },
        { name: 'Dimensiones' },
        { name: 'Estado' },
        { name: 'Acciones' }
    ]

    const items = products.map((product, idx) => ({
        content: [
            <span key={idx} className='table-cell__text table-cell__text--muted'>{getRowNumber(pagination.currentPage, pagination.rows, idx)}</span>,
            <span key={idx} className='table-cell__text table-cell__text--bold'>{product.code || '-'}</span>,
            <span key={idx} className='table-cell__text'>{product.externalVariantId || '-'}</span>,
            <span key={idx} className='table-cell__text table-cell__text--bold'>{product.productTitle}</span>,
            <div key={idx}>
                {product.category ? (
                    <span className="table-cell__badge table-cell__badge--info">{product.category}</span>
                ) : (
                    <span className='table-cell__text table-cell__text--muted'>-</span>
                )}
            </div>,
            <div key={idx}>
                {product.productType === ProductTypeEnum.BATCH ? (
                    <span title="Producto manejado por lotes" className="table-cell__badge table-cell__badge--warning">Lote</span>
                ) : (
                    <span className="table-cell__badge table-cell__badge--neutral">Unidad</span>
                )}
            </div>,
            <div key={idx} className="table-cell__dimensions-group">
                {/* Unit Dimensions */}
                {(product.height || product.width || product.length || product.weight) && (
                    <div className="table-cell__dimension-row" style={{ fontSize: '10px' }}>
                        <span className="table-cell__dimension-label" style={{ width: 'auto', marginRight: '4px' }}>UND</span>
                        <span title="HxWxL" className="table-cell__dimension-value">
                            {product.height || '-'}x{product.width || '-'}x{product.length || '-'}
                        </span>
                        {product.weight && (
                            <>
                                <span className="table-cell__dimension-separator">·</span>
                                <span title="Peso" className="table-cell__dimension-value">
                                    {product.weight}kg
                                </span>
                            </>
                        )}
                    </div>
                )}

                {/* Box/Batch Dimensions */}
                {(product.defaultBatchHeight || product.defaultBatchWidth || product.defaultBatchLength || product.defaultBatchWeight) && (
                    <div className="table-cell__dimension-row" style={{ fontSize: '10px' }}>
                        <span className="table-cell__dimension-label" style={{ width: 'auto', marginRight: '4px' }}>CAJA</span>
                        <span title="HxWxL (Caja)" className="table-cell__dimension-value">
                            {product.defaultBatchHeight || '-'}x{product.defaultBatchWidth || '-'}x{product.defaultBatchLength || '-'}
                        </span>
                        {product.defaultBatchWeight && (
                            <>
                                <span className="table-cell__dimension-separator">·</span>
                                <span title="Peso Caja" className="table-cell__dimension-value">
                                    {product.defaultBatchWeight}kg
                                </span>
                            </>
                        )}
                    </div>
                )}

                {/* Fallback if no dimensions */}
                {!(product.height || product.width || product.length || product.weight || product.defaultBatchHeight) && (
                    <span className="table-cell__text--muted">-</span>
                )}
            </div>,
            <div key={idx}>
                <button
                    onClick={(e) => {
                        e.stopPropagation()
                        onToggleStatus(product)
                    }}
                    className={`table-cell__badge table-cell__badge--${product.status ? 'success' : 'danger'} cursor-pointer hover:opacity-80 transition-opacity border-none bg-transparent p-0`}
                    title="Click para cambiar estado"
                    type="button"
                >
                    <span className={`table-cell__badge table-cell__badge--${product.status ? 'success' : 'danger'}`}>
                        {product.status ? 'Activo' : 'Inactivo'}
                    </span>
                </button>
            </div>,
            <div key={idx} className="table-cell__actions">
                <IconButton
                    variant="outline"
                    size="sm"
                    icon={<EyeIcon style={{ width: '16px', height: '16px' }} />}
                    onClick={() => onView(product)}
                    ariaLabel="Ver detalles"
                    style={{ marginRight: '8px' }}
                />
                <IconButton
                    variant="primary"
                    size="sm"
                    icon={<PencilSquareIcon style={{ width: '16px', height: '16px' }} />}
                    onClick={() => onEdit(product)}
                    ariaLabel="Editar"
                />
            </div>
        ]
    }))

    return { titles, items }
}
