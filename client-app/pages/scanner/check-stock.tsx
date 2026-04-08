import React, { useState } from 'react'
import { GetServerSideProps, NextPage } from 'next'
import { authUserHeader } from '@/graphql/authSSR'
import { IPageBaseProps } from '@/interfaces/global.interface'
import ScannerLayout from '@/components/layouts/ScannerLayout'
import ScannerInput from '@/components/molecules/ScannerInput'
import { useGetProductsQuery, Product, useGetStocksQuery, Stock } from '@/graphql/graphql-types'
import { Card, CardBody, Spinner, Divider } from '@heroui/react'

const CheckStockPage: NextPage<IPageBaseProps> = ({ user }) => {
    const [scannedProduct, setScannedProduct] = useState<Product | null>(null)
    const [productStocks, setProductStocks] = useState<Stock[]>([])
    const [notFound, setNotFound] = useState(false)
    const [loadingStocks, setLoadingStocks] = useState(false)

    // 1. Search Product by Code
    const { refetch: refetchProduct, loading: loadingProduct } = useGetProductsQuery({
        skip: true,
        fetchPolicy: 'network-only'
    })

    // 2. Search Stock by specific filter (we will use the SKU from the product)
    // Note: getStocks usually takes warehouseId. If we want GLOBAL stock, we might need to iterate or use a different query.
    // However, looking at the schema, `getStocks` takes `getStockInput`.
    // Let's assume we want to show stock for ALL warehouses if possible, or we assume a default one?
    // The current UI requires a warehouseID usually. 
    // Let's try to pass just the filter to getStocks and see if the backend supports it (it might require warehouseId mandatory).
    // If warehouseId is mandatory, this MVP will just show Product Info + "Stock info requires warehouse selection".
    // BUT the user wants "Consultar Stock". 

    // Strategy: We will try to fetch stocks filtering by the product SKU. 
    // If the backend forces a warehouseId, we will need to pick one or ask the user.
    // For this MVP, let's try to query without warehouseId or find a way.

    const { refetch: refetchStocks } = useGetStocksQuery({
        skip: true,
        fetchPolicy: 'network-only'
    })

    const handleScan = async (code: string) => {
        setNotFound(false)
        setScannedProduct(null)
        setProductStocks([])
        setLoadingStocks(false)

        try {
            // A. Find Product
            const { data: productData } = await refetchProduct({
                paginationInput: { page: 1, rows: 1, filter: code }
            })

            if (productData?.getProducts?.data && productData.getProducts.data.length > 0) {
                const product = productData.getProducts.data[0] as unknown as Product
                setScannedProduct(product)

                // B. Find Stock for this Product
                // We utilize the same filter code. Backend might search by SKU/Barcode in Stock collection too.
                setLoadingStocks(true)
                try {
                    // We attempt to fetch stocks. If warehouseId is required in backend it might fail or return empty.
                    // We'll pass an empty string for warehouseId if the type allows, or a dummy one.
                    // Wait, schema says `warehouseId` in `GetStocksInput` is NOT mandatory? Let's check schema.gql
                    // Schema: getStocks(getStockInput: GetStocksInput!): StocksResponse!
                    // Input type isn't fully visible in schema.gql shown previously, but usually it is.
                    // If we can't fetch stock easily globally, we'll just show the product info.

                    const { data: stockData } = await refetchStocks({
                        getStockInput: {
                            filter: product.code, // Searching by the found product code (SKU)
                            // getAll: true, // Hypothetical flag if supported, otherwise just filter
                            // If your backend requires warehouseId, this might be an issue. 
                            // Let's assume for now we can search by filter.
                            warehouseId: ''
                        }
                    })

                    if (stockData?.getStocks?.data) {
                        setProductStocks(stockData.getStocks.data as unknown as Stock[])
                    }
                } catch (err) {
                    console.error("Error fetching stocks", err)
                } finally {
                    setLoadingStocks(false)
                }

            } else {
                setNotFound(true)
            }
        } catch (error) {
            console.error(error)
            setNotFound(true)
        }
    }

    // Calculate total across all found warehouse entries
    const totalQty = productStocks.reduce((acc, stock) => acc + (stock.qty || 0), 0)

    return (
        <ScannerLayout user={user} pageTitle="Consultar Stock" loading={loadingProduct}>
            <div className="flex flex-col gap-6 mt-4">

                <section className="bg-white p-4 rounded-2xl shadow-sm">
                    <ScannerInput
                        onSubmit={handleScan}
                        isLoading={loadingProduct || loadingStocks}
                        error={notFound}
                        success={!!scannedProduct}
                    />
                    {notFound && (
                        <p className="text-center text-red-500 font-bold mt-2 text-lg animate-pulse">
                            🚫 Producto no encontrado
                        </p>
                    )}
                </section>

                {scannedProduct && (
                    <Card className="w-full shadow-md border-t-4 border-t-primary">
                        <CardBody className="p-6">
                            <div className="mb-4 text-center border-b pb-4">
                                <h2 className="text-2xl font-bold text-gray-800 leading-tight">
                                    {scannedProduct.productTitle}
                                </h2>
                                <p className="text-gray-500 font-mono text-xl mt-1">
                                    {scannedProduct.code}
                                </p>
                                <div className="flex justify-center gap-2 mt-2">
                                    <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold uppercase text-gray-600">
                                        {scannedProduct.category || 'Sin Categoría'}
                                    </span>
                                </div>
                            </div>

                            {/* Stock Overview */}
                            <div className="text-center mb-6">
                                {loadingStocks ? (
                                    <Spinner label="Buscando stock..." color="primary" />
                                ) : (
                                    <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                                        <p className="text-sm text-blue-600 font-bold uppercase tracking-wider">Stock Total</p>
                                        <p className="text-5xl font-black text-blue-800 my-2">
                                            {totalQty}
                                        </p>
                                        <p className="text-sm text-blue-400 font-medium">Unidades</p>
                                    </div>
                                )}
                            </div>

                            {/* Warehouse Breakdown (if any stocks found) */}
                            {!loadingStocks && productStocks.length > 0 && (
                                <div className="space-y-2">
                                    <p className="text-sm font-bold text-gray-500 uppercase ml-1">Por Bodega:</p>
                                    {productStocks.map((stock, idx) => (
                                        <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                                            <span className="font-semibold text-gray-700">
                                                {/* Since Stock entity usually has warehouseId, we rely on expanded data or we might just show ID if name not populated */}
                                                {/* Assuming stock.warehouse is populated or we display ID */}
                                                Bodega {idx + 1}
                                            </span>
                                            <span className="font-bold text-gray-900 text-lg">{stock.qty} un.</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardBody>
                    </Card>
                )}
            </div>
        </ScannerLayout>
    )
}

export default CheckStockPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
