import React, { useState } from 'react'
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input, Spinner } from '@heroui/react'
import { useGetKameSaleQuery, useCreateErpOutOrderMutation, StatusEnum } from '@/graphql/graphql-types'
import { convertDateToUserTimezone } from '@/helpers/index'
import Message from '@/lib/message'

interface CreateKameOrderModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

const CreateKameOrderModal: React.FC<CreateKameOrderModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [saleId, setSaleId] = useState('')
  const [searchExecuted, setSearchExecuted] = useState(false)

  const { data: kameSaleData, loading: loadingKameSale, refetch: refetchKameSale } = useGetKameSaleQuery({
    variables: { input: { idSale: saleId } },
    skip: !searchExecuted || !saleId,
    fetchPolicy: 'network-only',
    onError: (error) => {
      console.error('Error fetching Kame sale:', error)
      Message.errorMessage('Error de conexión al buscar la venta')
    }
  })

  const [createErpOutOrder, { loading: creatingOrder }] = useCreateErpOutOrderMutation({
    onCompleted: (data) => {
      if (data.createErpOutOrder.status === 'OK') {
        onSuccess()
        onClose()
        setSaleId('')
        setSearchExecuted(false)
      }
    },
    onError: (error) => {
      console.error('Error creating ERP out order:', error)
    }
  })

  const handleSearch = () => {
    if (saleId.trim()) {
      setSearchExecuted(true)
      refetchKameSale()
    }
  }

  const handleCreateOrder = () => {
    if (saleId.trim()) {
      createErpOutOrder({
        variables: { input: { idSale: saleId } }
      })
    }
  }

  const handleClose = () => {
    setSaleId('')
    setSearchExecuted(false)
    onClose()
  }

  const kameSale = kameSaleData?.getKameSale?.data

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="5xl" scrollBehavior="inside">
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold">Crear Orden ERP desde Kame</h3>
        </ModalHeader>

        <ModalBody>
          <div className="space-y-4">
            {/* Input para ID de venta */}
            <div className="flex gap-2">
              <Input
                label="Folio Kame ID"
                placeholder="Ingrese el Folio(generalmente es numerico)"
                value={saleId}
                onChange={(e) => setSaleId(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch()
                  }
                }}
                className="flex-1"
              />
              <Button
                color="primary"
                onPress={handleSearch}
                isLoading={loadingKameSale}
                isDisabled={!saleId.trim()}
              >
                Buscar
              </Button>
            </div>

            {/* Mostrar datos de la venta si se encontró */}
            {searchExecuted && !loadingKameSale && kameSaleData?.getKameSale?.status === StatusEnum.OK && kameSale && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Venta encontrada:</h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p><strong>ID Venta:</strong> {kameSale.IdVenta}</p>
                      <p><strong>Documento:</strong> {kameSale.Documento}</p>
                      <p><strong>Tipo Documento:</strong> {kameSale.TipoDocumento}</p>
                      <p><strong>Folio:</strong> {kameSale.Folio}</p>
                      <p><strong>RUT:</strong> {kameSale.Rut}</p>
                      <p><strong>Sucursal:</strong> {kameSale.Sucursal || 'N/A'}</p>
                    </div>

                    <div>
                      <p><strong>Razón Social:</strong> {kameSale.RznSocial}</p>
                      <p><strong>Fecha:</strong> {kameSale.Fecha ? convertDateToUserTimezone(new Date(kameSale.Fecha)) : 'N/A'}</p>
                      <p><strong>Total:</strong> ${kameSale.Total?.toLocaleString()}</p>
                      <p><strong>Vendedor:</strong> {kameSale.Vendedor || 'N/A'}</p>
                      <p><strong>Bodega:</strong> {kameSale.Bodega || 'N/A'}</p>
                      <p><strong>Forma Pago:</strong> {kameSale.FormaPago || 'N/A'}</p>
                    </div>
                  </div>

                  {/* Información adicional */}
                  {(kameSale.Giro || kameSale.Direccion || kameSale.Ciudad || kameSale.Comuna || kameSale.Telefono || kameSale.Email) && (
                    <div className="mt-4">
                      <h5 className="font-semibold mb-2">Información Adicional:</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        {kameSale.Giro && <p><strong>Giro:</strong> {kameSale.Giro}</p>}
                        {kameSale.Direccion && <p><strong>Dirección:</strong> {kameSale.Direccion}</p>}
                        {kameSale.Ciudad && <p><strong>Ciudad:</strong> {kameSale.Ciudad}</p>}
                        {kameSale.Comuna && <p><strong>Comuna:</strong> {kameSale.Comuna}</p>}
                        {kameSale.Telefono && <p><strong>Teléfono:</strong> {kameSale.Telefono}</p>}
                        {kameSale.Email && <p><strong>Email:</strong> {kameSale.Email}</p>}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mostrar error si no se encontró la venta o hay un error en la respuesta */}
            {searchExecuted && !loadingKameSale && (
              (kameSaleData?.getKameSale?.status === StatusEnum.ERROR || !kameSale)
            ) && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-800">
                  {kameSaleData?.getKameSale?.message || `No se encontró una venta con el ID: ${saleId}`}
                </p>
              </div>
            )}

            {/* Loading spinner */}
            {loadingKameSale && (
              <div className="flex justify-center py-4">
                <Spinner size="lg" />
              </div>
            )}
          </div>
        </ModalBody>

        <ModalFooter>
          <Button color="danger" variant="light" onPress={handleClose}>
            Cancelar
          </Button>
          {kameSaleData?.getKameSale?.status === StatusEnum.OK && kameSale && (
            <Button
              color="success"
              onPress={handleCreateOrder}
              isLoading={creatingOrder}
            >
              Crear Orden ERP
            </Button>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default CreateKameOrderModal
