import React from 'react'
import { Button } from '@heroui/react'
import { PlusIcon, FolderIcon, DocumentArrowUpIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'

type ProductToolbarProps = {
    onSearch: (value: string) => void
    onOpenCreate: () => void
    onOpenCategories: () => void
    onOpenUpload: () => void
}

const ProductToolbar: React.FC<ProductToolbarProps> = ({
    onSearch,
    onOpenCreate,
    onOpenCategories,
    onOpenUpload
}) => {
    return (
        <div className="products-toolbar">
            <div className="products-toolbar__search">
                <div className="products-toolbar__search-wrapper">
                    <input
                        placeholder="Buscar por nombre, SKU o código..."
                        onChange={(e) => onSearch(e.target.value)}
                        className="form-input form-input--with-left-icon"
                    />
                    <div className="form-input__icon form-input__icon--left">
                        <MagnifyingGlassIcon style={{ width: '20px', height: '20px', color: '#9ca3af' }} />
                    </div>
                </div>
            </div>

            <div className="products-toolbar__actions">
                <Button
                    color="secondary"
                    variant="flat"
                    onPress={onOpenCategories}
                    startContent={<FolderIcon style={{ width: '20px', height: '20px' }} />}
                >
                    Categorías
                </Button>
                <Button
                    color="primary"
                    variant="flat"
                    onPress={onOpenUpload}
                    startContent={<DocumentArrowUpIcon style={{ width: '20px', height: '20px' }} />}
                >
                    Subir CSV
                </Button>
                <Button
                    color="primary"
                    variant="solid"
                    onPress={onOpenCreate}
                    startContent={<PlusIcon style={{ width: '20px', height: '20px' }} />}
                >
                    Nuevo Producto
                </Button>
            </div>
        </div>
    )
}

export default ProductToolbar
