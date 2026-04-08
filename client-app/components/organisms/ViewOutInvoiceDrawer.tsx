import React, { useEffect, useState } from 'react'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody
} from '@/components/molecules/Drawer'
import { Button } from '@heroui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import client from '@/graphql/apollo-client'
import { GET_STOCK_BY_ID } from '@/utils/queries'
import { GetStockByIdQuery } from '@/graphql/graphql-types'

interface ActiveInvoice {
    invoiceNumber: string | null
    products: {
        sku: string
        qty: number
        stockId: string
    }[]
}

interface EnrichedProduct {
    sku: string
    qty: number
    productName: string
}

interface ViewOutInvoiceDrawerProps {
    isOpen: boolean
    onClose: () => void
    invoice: ActiveInvoice
}

const ViewOutInvoiceDrawer: React.FC<ViewOutInvoiceDrawerProps> = ({
    isOpen,
    onClose,
    invoice
}) => {
    const [loading, setLoading] = useState(false)
    const [products, setProducts] = useState<EnrichedProduct[]>([])

    useEffect(() => {
        const fetchProductNames = async () => {
            if (!isOpen || !invoice?.products) return

            setLoading(true)
            const enriched: EnrichedProduct[] = []

            try {
                await Promise.all(invoice.products.map(async (prod) => {
                    let productName = 'Cargando nombre...'
                    try {
                        const { data } = await client.query<GetStockByIdQuery>({
                            query: GET_STOCK_BY_ID,
                            variables: { getStockByIdId: prod.stockId },
                            fetchPolicy: 'cache-first'
                        })
                        if (data?.getStockById?.data?.productInfo?.productTitle) {
                            productName = data.getStockById.data.productInfo.productTitle
                        }
                    } catch (err) {
                        console.error('Error fetching stock info', err)
                        productName = 'Nombre no disponible'
                    }

                    enriched.push({
                        sku: prod.sku,
                        qty: prod.qty,
                        productName
                    })
                }))
                // Sort to maintain order if Promise.all messes it up (it preserves array order of results if mapped correctly, but here I pushed to array inside async callback which is racy? No, map returns promises. I should map to promises that RETURN data, then set state.)
                // Correct pattern:
                const results = await Promise.all(invoice.products.map(async (prod) => {
                    let productName = 'Nombre no disponible'
                    try {
                        const { data } = await client.query<GetStockByIdQuery>({
                            query: GET_STOCK_BY_ID,
                            variables: { getStockByIdId: prod.stockId },
                            fetchPolicy: 'cache-first'
                        })
                        if (data?.getStockById?.data?.productInfo?.productTitle) {
                            productName = data.getStockById.data.productInfo.productTitle
                        }
                    } catch (err) {
                        console.error('Error fetching name', err)
                    }
                    return {
                        sku: prod.sku,
                        qty: prod.qty,
                        productName
                    }
                }))
                setProducts(results)
            } catch (error) {
                console.error('Error in batch fetch', error)
            } finally {
                setLoading(false)
            }
        }

        fetchProductNames()
    }, [isOpen, invoice])

    const handleOpenChange = (open: boolean) => {
        if (!open) onClose()
    }

    return (
        <Drawer isOpen={isOpen} onOpenChange={handleOpenChange} size="md">
            <DrawerContent>
                <DrawerHeader style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Detalles de Salida</h3>
                        <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                            {invoice.invoiceNumber}
                        </p>
                    </div>
                    <Button
                        isIconOnly
                        variant="light"
                        onPress={onClose}
                        size="sm"
                        radius="full"
                    >
                        <XMarkIcon style={{ width: '20px', height: '20px', color: '#6b7280' }} />
                    </Button>
                </DrawerHeader>
                <DrawerBody>
                    <div style={{ padding: '1rem 0' }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            marginBottom: '1rem'
                        }}>
                            <span style={{
                                backgroundColor: '#dcfce7',
                                color: '#166534',
                                padding: '0.25rem 1rem',
                                borderRadius: '9999px',
                                fontSize: '0.875rem',
                                fontWeight: 600
                            }}>
                                Total: {invoice.products.length} {invoice.products.length > 1 ? 'Productos' : 'Producto'}
                            </span>
                        </div>

                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>Cargando información...</div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {products.map((product, idx) => (
                                    <div key={idx} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        padding: '1rem',
                                        backgroundColor: 'white',
                                        border: '1px solid #e5e7eb',
                                        borderRadius: '0.75rem'
                                    }}>
                                        <span style={{ fontWeight: 700, minWidth: '2rem' }}>{idx + 1}.</span>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontWeight: 600, fontSize: '1rem', color: '#111827' }}>{product.sku}</p>
                                            <p style={{ fontSize: '0.875rem', color: '#4b5563', marginTop: '2px' }}>{product.productName}</p>
                                            <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '4px' }}>Unidades: <span style={{ fontWeight: 600, color: '#374151' }}>{product.qty}</span></p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </DrawerBody>
            </DrawerContent>
        </Drawer>
    )
}

export default ViewOutInvoiceDrawer
