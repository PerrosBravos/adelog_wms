import React, { useState, useEffect, useMemo } from 'react'
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  Button,
  Select,
  SelectItem,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure
} from '@heroui/react'
import {
  useGetProductsQuery, useGetWarehousesQuery, useGetStocksLazyQuery, useUpdateProductMutation, useCreateOutInvoiceMutation,
  OutInvoiceMovementTypeEnum, Product, ErpOutOrderItem, useAssignOutInvoiceToErpOutOrderMutation
} from '@/graphql/graphql-types'
import Message from '@/lib/message'

interface AssignErpOutOrderDrawerProps {
  isOpen: boolean
  onClose: () => void
  erpOutOrder: {
    id: string
    externalId: string
    socialReason: string
    items: ErpOutOrderItem[]
  }
  onSuccess: () => void
}

interface MappedItem {
  erpItem: ErpOutOrderItem
  matchedProduct?: Product
  isMatched: boolean
  needsUpdate: boolean
}

const AssignErpOutOrderDrawer: React.FC<AssignErpOutOrderDrawerProps> = ({
  isOpen,
  onClose,
  erpOutOrder,
  onSuccess
}) => {
  const [selectedWarehouse, setSelectedWarehouse] = useState<string>('')
  const [mappedItems, setMappedItems] = useState<MappedItem[]>([])
  const [selectedProductForUpdate, setSelectedProductForUpdate] = useState<Product | null>(null)
  const [selectedErpItemForUpdate, setSelectedErpItemForUpdate] = useState<ErpOutOrderItem | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const { isOpen: isUpdateModalOpen, onOpen: onUpdateModalOpen, onClose: onUpdateModalClose } = useDisclosure()

  // GraphQL hooks
  const { data: warehousesData, loading: warehousesLoading } = useGetWarehousesQuery({
    variables: {
      paginationInput: {
        page: 1,
        rows: 100
      }
    }
  })

  const { data: productsData, refetch: refetchProducts } = useGetProductsQuery({
    variables: {
      paginationInput: {
        page: 1,
        rows: 1000
      }
    }
  })

  const [getStocks] = useGetStocksLazyQuery({
    fetchPolicy: 'network-only'
  })

  const [updateProduct] = useUpdateProductMutation()
  const [createOutInvoice] = useCreateOutInvoiceMutation()
  const [assignOutInvoiceToErpOutOrderMutation] = useAssignOutInvoiceToErpOutOrderMutation()
  // Mapear items del ERP con productos existentes
  const erpItems = useMemo(() => erpOutOrder?.items || [], [erpOutOrder?.items])
  const products = useMemo(() => productsData?.getProducts?.data || [], [productsData?.getProducts?.data])

  useEffect(() => {
    if (erpItems.length > 0 && products.length > 0) {
      const mapped = erpItems.map(erpItem => {
        // Buscar producto que coincida con el SKU en externalVariantId
        const matchedProduct = products.find(product =>
          product.externalVariantId === erpItem.sku
        )

        return {
          erpItem,
          matchedProduct,
          isMatched: !!matchedProduct,
          needsUpdate: false
        }
      })

      setMappedItems(mapped)
    }
  }, [erpItems, products])

  const handleProductSelect = (product: Product, erpItem: ErpOutOrderItem) => {
    setSelectedProductForUpdate(product)
    setSelectedErpItemForUpdate(erpItem)
    onUpdateModalOpen()
  }

  const handleUpdateProduct = async () => {
    if (!selectedProductForUpdate || !selectedErpItemForUpdate) return

    try {
      await updateProduct({
        variables: {
          id: selectedProductForUpdate.id,
          updateProductInput: {
            externalVariantId: selectedErpItemForUpdate.sku
          }
        }
      })

      // Actualizar el mapeo local
      setMappedItems(prev => prev.map(item =>
        item.erpItem.sku === selectedErpItemForUpdate.sku
          ? { ...item, matchedProduct: selectedProductForUpdate, isMatched: true, needsUpdate: false }
          : item
      ))

      // Refrescar productos
      await refetchProducts()

      onUpdateModalClose()
    } catch (error) {
      console.error('Error updating product:', error)
    }
  }

  const handleCreateOutInvoice = async () => {
    if (!selectedWarehouse) return

    const matchedItems = mappedItems.filter(item => item.isMatched)
    if (matchedItems.length === 0) {
      Message.errorMessage('Debe mapear al menos un item antes de crear la factura de salida')
      return
    }

    setIsCreating(true)

    try {
      // Obtener stocks para el warehouse seleccionado
      const stocksResult = await getStocks({
        variables: {
          getStockInput: {
            page: 1,
            rows: 1000,
            warehouseId: selectedWarehouse
          }
        }
      })

      if (!stocksResult.data?.getStocks?.data) {
        Message.errorMessage('No se pudieron obtener los stocks del almacén')
        return
      }

      const stocks = stocksResult.data.getStocks.data

      // Crear items para la factura de salida
      const outInvoiceItems = matchedItems.map(item => {
        // Buscar el stock correspondiente por SKU
        const stock = stocks.find(stock => stock.sku === item.matchedProduct!.code)

        if (!stock) {
          throw new Error(`No se encontró stock para el SKU: ${item.matchedProduct!.code}`)
        }

        const baseItem = {
          sku: item.matchedProduct!.code,
          stockId: stock.id, // Usar el ID del stock encontrado
          stockQty: item.erpItem.qty,
          stockBarcodes: [], // Se llenarán después
          barcodeMandatory: item.matchedProduct!.barcodeMandatory,
          productType: item.matchedProduct!.productType,
          movementType: OutInvoiceMovementTypeEnum.OUT_STOCK
        }

        // Solo agregar campos de batch si el productType es BATCH
        if (item.matchedProduct!.productType === 'BATCH') {
          return {
            ...baseItem,
            height: item.matchedProduct!.defaultBatchHeight,
            length: item.matchedProduct!.defaultBatchLength,
            width: item.matchedProduct!.defaultBatchWidth,
            weight: item.matchedProduct!.defaultBatchWeight
          }
        }

        return baseItem
      })

      const result = await createOutInvoice({
        variables: {
          createOutInvoiceInput: {
            warehouseId: selectedWarehouse,
            externalId: erpOutOrder?.externalId || '',
            items: outInvoiceItems
          }
        }
      })

      if (result.data?.createOutInvoice?.status === 'OK' && result.data?.createOutInvoice?.data) {
        await assignOutInvoiceToErpOutOrderMutation({
          fetchPolicy: 'network-only',
          onCompleted: (data) => {
            if (data.assignOutInvoiceToErpOutOrder.status === 'OK') {
              Message.okMessage('Factura de salida asignada correctamente')
              onSuccess()
              onClose()
            } else {
              Message.errorMessage(data.assignOutInvoiceToErpOutOrder.message)
            }
          },
          onError: (_) => {
            Message.errorMessage('Error al asignar la factura de salida')
          },
          variables: {
            input: {
              erpOutOrderId: erpOutOrder.id,
              outInvoiceId: result.data?.createOutInvoice?.data?.id
            }
          }
        })
      }
    } catch (error) {
      console.error('Error creating out invoice:', error)
    } finally {
      setIsCreating(false)
    }
  }

  const unmatchedItems = mappedItems.filter(item => !item.isMatched)
  const matchedItems = mappedItems.filter(item => item.isMatched)

  // No renderizar si no hay erpOutOrder
  if (!erpOutOrder) {
    return null
  }

  return (
    <>
      <Drawer isOpen={isOpen} onClose={onClose} size="5xl">
        <DrawerContent>
          <DrawerHeader>
            <div className="flex justify-between items-center w-full">
            <h3 className="text-lg font-semibold">Asignar a Salida de Stock</h3>
            <p className="text-sm text-gray-600 pr-7">
              Orden ERP: {erpOutOrder?.externalId} - {erpOutOrder?.socialReason}
            </p>
            </div>
          </DrawerHeader>

          <DrawerBody>
            {/* Selección de Almacén */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">
                Almacén de Destino *
              </label>
              <Select
                placeholder="Seleccione un almacén"
                aria-label="Seleccionar almacén de destino"
                selectedKeys={selectedWarehouse ? new Set([selectedWarehouse]) : new Set([])}
                onSelectionChange={(keys) => {
                  const selectedKey = Array.from(keys)[0] as string
                  setSelectedWarehouse(selectedKey)
                }}
                isLoading={warehousesLoading}
              >
                {warehousesData?.getWarehouses?.data?.map((warehouse) => (
                  <SelectItem key={warehouse.id}>
                    {warehouse.name}
                  </SelectItem>
                )) || []}
              </Select>
            </div>

            {/* Mostrar almacén seleccionado */}
            {selectedWarehouse && (
              <div className="mb-4">
                <Chip color="primary" variant="flat">
                  Almacén seleccionado: {warehousesData?.getWarehouses?.data?.find(w => w.id === selectedWarehouse)?.name}
                </Chip>
              </div>
            )}

            {/* Mensaje cuando no hay warehouse seleccionado */}
            {!selectedWarehouse && (
              <div className="text-center py-8">
                <p className="text-gray-500">
                  Seleccione un almacén para continuar con el mapeo de items
                </p>
              </div>
            )}

            {/* Solo mostrar el contenido si hay un warehouse seleccionado */}
            {selectedWarehouse && (
              <>
                {/* Resumen de Mapeo */}
                <div className="mb-6 flex gap-4">
                  <Chip color="success" variant="flat">
                    Mapeados: {matchedItems.length}
                  </Chip>
                  <Chip color="warning" variant="flat">
                    Sin mapear: {unmatchedItems.length}
                  </Chip>
                </div>

                {/* Items Mapeados */}
                {matchedItems.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-md font-semibold mb-3 text-green-600">
                      Items Mapeados ({matchedItems.length})
                    </h4>
                    <Table aria-label="Mapped items table">
                      <TableHeader>
                        <TableColumn>SKU EXTERNO</TableColumn>
                        <TableColumn>DESCRIPCIÓN</TableColumn>
                        <TableColumn>CANTIDAD</TableColumn>
                        <TableColumn>SKU - TITULO ADELOG</TableColumn>
                        <TableColumn>ESTADO</TableColumn>
                      </TableHeader>
                      <TableBody>
                        {matchedItems.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell>
                              <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                                {item.erpItem.sku}
                              </span>
                            </TableCell>
                            <TableCell>
                              <p className="text-sm">{item.erpItem.description}</p>
                            </TableCell>
                            <TableCell>
                              <span className="font-semibold">{item.erpItem.qty}</span>
                            </TableCell>
                            <TableCell>
                              <p className="text-sm"> {item.matchedProduct?.code} - {item.matchedProduct?.productTitle}</p>
                            </TableCell>
                            <TableCell>
                              <Chip color="success" size="sm">Mapeado</Chip>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}

                {/* Items Sin Mapear */}
                {unmatchedItems.length > 0 && (
                  <div className="overflow-visible">
                    <h4 className="text-md font-semibold mb-3 text-orange-600">
                      Items Sin Mapear ({unmatchedItems.length})
                    </h4>
                    <Table aria-label="Unmapped items table" className="overflow-visible">
                      <TableHeader>
                        <TableColumn>SKU</TableColumn>
                        <TableColumn>DESCRIPCIÓN</TableColumn>
                        <TableColumn>CANTIDAD</TableColumn>
                        <TableColumn>SKUS ADELOG</TableColumn>
                        <TableColumn>ACCIÓN</TableColumn>
                      </TableHeader>
                      <TableBody>
                        {unmatchedItems.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell>
                              <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                                {item.erpItem.sku}
                              </span>
                            </TableCell>
                            <TableCell>
                              <p className="text-sm">{item.erpItem.description}</p>
                            </TableCell>
                            <TableCell>
                              <span className="font-semibold">{item.erpItem.qty}</span>
                            </TableCell>
                            <TableCell>
                              <Select
                                placeholder="Seleccionar producto"
                                aria-label={`Seleccionar producto para SKU ${item.erpItem.sku}`}
                                size="sm"
                                onSelectionChange={(keys) => {
                                  const productId = Array.from(keys)[0] as string
                                  const product = productsData?.getProducts?.data?.find(p => p.id === productId)
                                  if (product) {
                                    handleProductSelect(product, item.erpItem)
                                  }
                                }}
                              >
                                {products.map((product) => (
                                  <SelectItem key={product.id}>
                                    {product.code} - {product.externalVariantId || 'Sin SKU externo'}
                                  </SelectItem>
                                ))}
                              </Select>
                            </TableCell>
                            <TableCell>
                              <Chip color="warning" size="sm">Sin mapear</Chip>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </>
            )}
          </DrawerBody>

          <DrawerFooter>
            <Button variant="light" onPress={onClose}>
              Cancelar
            </Button>
            <Button
              color="primary"
              onPress={handleCreateOutInvoice}
              isLoading={isCreating}
              isDisabled={!selectedWarehouse || matchedItems.length === 0}
            >
              Crear Factura de Salida
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      {/* Modal para actualizar producto */}
      <Modal isOpen={isUpdateModalOpen} onClose={onUpdateModalClose}>
        <ModalContent>
          <ModalHeader>
            <h3>Actualizar Producto</h3>
          </ModalHeader>
          <ModalBody>
            <p>
              ¿Está seguro de que desea actualizar el producto{' '}
              <strong>{selectedProductForUpdate?.productTitle || selectedProductForUpdate?.code}</strong>{' '}
              con el SKU <strong>{selectedErpItemForUpdate?.sku}</strong>?
            </p>
            <p className="text-sm text-gray-600">
              Esto actualizará el campo externalVariantId del producto.
            </p>
          </ModalBody>
          <ModalFooter>
            <Button variant="light" onPress={onUpdateModalClose}>
              Cancelar
            </Button>
            <Button color="primary" onPress={handleUpdateProduct}>
              Actualizar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  )
}

export default AssignErpOutOrderDrawer
