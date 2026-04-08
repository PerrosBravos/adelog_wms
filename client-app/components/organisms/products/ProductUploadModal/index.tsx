import React from 'react'
import { Drawer, DrawerContent, DrawerHeader, DrawerBody } from '@/components/molecules/Drawer'
import { useCreateProductsBatchMutation, ProductTypeEnum } from '@/graphql/graphql-types'
import Message from '@/lib/message'
import CsvProductUploader, { ProcessedDataUploadedProducts } from '@/components/products/MassiveProductUploader'

interface ProductUploadModalProps {
    isOpen: boolean
    onClose: () => void
    onSuccess: () => void
}

const ProductUploadModal: React.FC<ProductUploadModalProps> = ({
    isOpen,
    onClose,
    onSuccess
}) => {

    const [createProductsMassive, { loading }] = useCreateProductsBatchMutation({
        onCompleted: (data) => {
            if (data.createProductsBatch.data) {
                Message.okMessage(data.createProductsBatch.message)
                onClose() // Close modal
                onSuccess() // Trigger refetch
            } else {
                Message.errorMessage(data.createProductsBatch.message || 'Error processing CSV')
            }
        },
        onError: (error) => {
            Message.errorMessage('Error processing CSV')
            console.error(error)
        }
    })

    const handleDataProcessed = (data: ProcessedDataUploadedProducts[]) => {
        createProductsMassive({
            variables: {
                createProductsBatchInput: {
                    products: data.map(csv => ({
                        code: csv.sku,
                        productTitle: csv.titulo,
                        description: csv.descripcion || null,
                        barcode: null,
                        barcodeMandatory: csv['codigo de barras obligatorio'] === 'si',
                        productType: csv['tipo producto'] === 'lote' ? ProductTypeEnum.BATCH : ProductTypeEnum.UNIT,
                        category: csv.categoria || null,
                        defaultBatchHeight: csv['lote altura'] || null,
                        defaultBatchLength: csv['lote longitud'] || null,
                        defaultBatchWidth: csv['lote ancho'] || null,
                        defaultBatchWeight: csv['lote peso'] || null,
                        height: csv.altura || null,
                        length: csv.longitud || null,
                        width: csv.ancho || null,
                        weight: csv.peso || null
                    }))
                }
            }
        })
    }

    return (
        <Drawer isOpen={isOpen} onOpenChange={(open) => !open && onClose()} size="xl">
            <DrawerContent>
                {(onDrawerClose) => (
                    <>
                        <DrawerHeader>Cargar Archivo CSV</DrawerHeader>
                        <DrawerBody>
                            <div style={{ padding: '16px' }}>
                                <CsvProductUploader
                                    onDataProcessed={handleDataProcessed}
                                    isLoadingUpload={loading}
                                />
                            </div>
                        </DrawerBody>
                    </>
                )}
            </DrawerContent>
        </Drawer>
    )
}

export default ProductUploadModal
