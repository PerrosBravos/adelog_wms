import React from 'react'
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@heroui/react'

interface ErpInPurchaseItem {
  sku: string
  description: string
  qty: number
  priceUnit?: number
  discount?: number
  total?: number
  unitMeasure?: string
  unitBusiness?: string
  discountPercentage?: number
}

interface ErpInPurchaseItemsModalProps {
  isOpen: boolean
  onClose: () => void
  items: ErpInPurchaseItem[]
  orderId: string
  socialReason: string
}

const ErpInPurchaseItemsModal: React.FC<ErpInPurchaseItemsModalProps> = ({
  isOpen,
  onClose,
  items,
  orderId,
  socialReason
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="5xl"
      scrollBehavior="inside"
    >
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold">Items de la Orden de Compra ERP</h3>
          <p className="text-sm text-gray-600">ID: {orderId}</p>
          <p className="text-sm text-gray-600">Proveedor: {socialReason}</p>
        </ModalHeader>
        <ModalBody>
          <div className="overflow-x-auto">
            <Table aria-label="Items table">
              <TableHeader>
                <TableColumn>SKU</TableColumn>
                <TableColumn>DESCRIPCIÓN</TableColumn>
                <TableColumn>CANTIDAD</TableColumn>
                <TableColumn>UNIDAD</TableColumn>
                <TableColumn>PRECIO UNIT.</TableColumn>
                <TableColumn>DESCUENTO</TableColumn>
                <TableColumn>TOTAL</TableColumn>
              </TableHeader>
              <TableBody>
                {items.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                        {item.sku}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <p className="text-sm font-medium">{item.description}</p>
                        {item.unitBusiness && (
                          <p className="text-xs text-gray-500">Unidad de negocio: {item.unitBusiness}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold">{item.qty}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{item.unitMeasure || 'N/A'}</span>
                    </TableCell>
                    <TableCell>
                      {item.priceUnit
                        ? (
                        <span className="text-sm">${item.priceUnit.toLocaleString()}</span>
                          )
                        : (
                        <span className="text-sm text-gray-400">N/A</span>
                          )}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {item.discountPercentage
                          ? (
                          <span className="text-orange-600">{item.discountPercentage}%</span>
                            )
                          : item.discount
                            ? (
                          <span className="text-orange-600">${item.discount.toLocaleString()}</span>
                              )
                            : (
                          <span className="text-gray-400">N/A</span>
                              )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {item.total
                        ? (
                        <span className="font-semibold text-green-600">
                          ${item.total.toLocaleString()}
                        </span>
                          )
                        : (
                        <span className="text-sm text-gray-400">N/A</span>
                          )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {items.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No hay items disponibles para esta orden.</p>
            </div>
          )}
        </ModalBody>
        <ModalFooter>
          <Button color="primary" variant="light" onPress={onClose}>
            Cerrar
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default ErpInPurchaseItemsModal
