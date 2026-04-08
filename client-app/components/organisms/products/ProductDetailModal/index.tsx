import React from 'react'
import { Drawer, DrawerContent, DrawerHeader, DrawerBody } from '@/components/molecules/Drawer'
import { Button } from '@/components/atoms/Button'
import { PencilSquareIcon } from '@heroicons/react/24/outline'
import { ProductTypeEnum, GetProductsQuery } from '@/graphql/graphql-types'

type Product = NonNullable<NonNullable<GetProductsQuery['getProducts']>['data']>[0]

interface ProductDetailModalProps {
    isOpen: boolean
    onClose: () => void
    product: Product | null
    onEdit: (product: Product) => void
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
    isOpen,
    onClose,
    product,
    onEdit
}) => {
    if (!product) return null

    const handleEdit = () => {
        onEdit(product)
        onClose()
    }

    return (
        <Drawer isOpen={isOpen} onOpenChange={(open) => !open && onClose()} size="lg">
            <DrawerContent>
                {(onDrawerClose) => (
                    <>
                        <DrawerHeader>SKU: {product.code || 'Sin Código'}</DrawerHeader>
                        <DrawerBody>
                            <div className="product-detail">
                                {/* General Information */}
                                <div className="product-detail__section">
                                    <h3 className="product-detail__section-title">
                                        Información General
                                    </h3>
                                    <div className="product-detail__grid">
                                        <div className="product-detail__item">
                                            <span className="product-detail__label">Nombre del Producto</span>
                                            <span className="product-detail__value">{product.productTitle}</span>
                                        </div>
                                        <div className="product-detail__item">
                                            <span className="product-detail__label">SKU / Código Interno</span>
                                            <span className="product-detail__value product-detail__value--mono">{product.code || '-'}</span>
                                        </div>
                                        <div className="product-detail__item">
                                            <span className="product-detail__label">Categoría</span>
                                            <span className="product-detail__value">
                                                {product.category ? (
                                                    <span className="product-detail__badge product-detail__badge--blue">
                                                        {product.category}
                                                    </span>
                                                ) : (
                                                    '-'
                                                )}
                                            </span>
                                        </div>
                                        <div className="product-detail__item">
                                            <span className="product-detail__label">Tipo</span>
                                            <span className="product-detail__value">
                                                {product.productType === ProductTypeEnum.BATCH ? (
                                                    <span className="product-detail__badge product-detail__badge--amber">
                                                        Lote
                                                    </span>
                                                ) : (
                                                    <span className="product-detail__badge product-detail__badge--gray">
                                                        Unidad
                                                    </span>
                                                )}
                                            </span>
                                        </div>
                                        <div className="product-detail__item product-detail__item--full-width">
                                            <span className="product-detail__label">Descripción</span>
                                            <span className="product-detail__value">{product.description || 'Sin descripción detallada.'}</span>
                                        </div>
                                        <div className="product-detail__item">
                                            <span className="product-detail__label">SKU Externo (Kame)</span>
                                            <span className="product-detail__value product-detail__value--mono">{product.externalVariantId || '-'}</span>
                                        </div>
                                        <div className="product-detail__item">
                                            <span className="product-detail__label">Estado</span>
                                            <span className={`product-detail__value ${product.status ? 'product-detail__value--active' : 'product-detail__value--inactive'}`}>
                                                {product.status ? 'Activo' : 'Inactivo'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Dimensions Section */}
                                <div className="product-detail__section">
                                    <h3 className="product-detail__section-title">
                                        Dimensiones y Peso
                                    </h3>

                                    <div className="product-detail__grid">
                                        {/* Unit Dimensions */}
                                        <div className="product-detail__box product-detail__box--gray">
                                            <h4 className="product-detail__box-title product-detail__box-title--gray">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                </svg>
                                                Unidad
                                            </h4>
                                            <div className="product-detail__box-grid">
                                                <div className="product-detail__item">
                                                    <span className="product-detail__label">Alto</span>
                                                    <span className="product-detail__value">{product.height || 0} mm</span>
                                                </div>
                                                <div className="product-detail__item">
                                                    <span className="product-detail__label">Ancho</span>
                                                    <span className="product-detail__value">{product.width || 0} mm</span>
                                                </div>
                                                <div className="product-detail__item">
                                                    <span className="product-detail__label">Largo</span>
                                                    <span className="product-detail__value">{product.length || 0} mm</span>
                                                </div>
                                                <div className="product-detail__item">
                                                    <span className="product-detail__label">Peso</span>
                                                    <span className="product-detail__value">{product.weight || 0} kg</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Batch Dimensions (only if applicable or if data exists) */}
                                        {(product.productType === ProductTypeEnum.BATCH || product.defaultBatchHeight || product.defaultBatchWidth) && (
                                            <div className="product-detail__box product-detail__box--amber">
                                                <h4 className="product-detail__box-title product-detail__box-title--amber">
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                                    </svg>
                                                    Caja / Lote
                                                </h4>
                                                <div className="product-detail__box-grid">
                                                    <div className="product-detail__item">
                                                        <span className="product-detail__label">Alto Lote</span>
                                                        <span className="product-detail__value">{product.defaultBatchHeight || 0} mm</span>
                                                    </div>
                                                    <div className="product-detail__item">
                                                        <span className="product-detail__label">Ancho Lote</span>
                                                        <span className="product-detail__value">{product.defaultBatchWidth || 0} mm</span>
                                                    </div>
                                                    <div className="product-detail__item">
                                                        <span className="product-detail__label">Largo Lote</span>
                                                        <span className="product-detail__value">{product.defaultBatchLength || 0} mm</span>
                                                    </div>
                                                    <div className="product-detail__item">
                                                        <span className="product-detail__label">Peso Lote</span>
                                                        <span className="product-detail__value">{product.defaultBatchWeight || 0} kg</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Actions Footer */}
                                <div className="product-detail__footer">
                                    <Button
                                        variant="secondary"
                                        onClick={onDrawerClose}
                                    >
                                        Cerrar
                                    </Button>
                                    <Button
                                        variant="primary"
                                        onClick={handleEdit}
                                        icon={<PencilSquareIcon style={{ width: '20px', height: '20px' }} />}
                                    >
                                        Editar Producto
                                    </Button>
                                </div>
                            </div>
                        </DrawerBody>
                    </>
                )}
            </DrawerContent>
        </Drawer>
    )
}
