import React, { useState } from 'react'
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input, Spinner } from '@heroui/react'
import { useGetKamePurchaseQuery, useCreateErpInPurchaseMutation, StatusEnum } from '@/graphql/graphql-types'
import { convertDateToUserTimezone } from '@/helpers/index'
import Message from '@/lib/message'

interface CreateKamePurchaseModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

const CreateKamePurchaseModal: React.FC<CreateKamePurchaseModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [purchaseId, setPurchaseId] = useState('')
  const [searchExecuted, setSearchExecuted] = useState(false)

  const { data: kamePurchaseData, loading: loadingKamePurchase, refetch: refetchKamePurchase } = useGetKamePurchaseQuery({
    variables: { input: { idPurchase: purchaseId } },
    skip: !searchExecuted || !purchaseId,
    fetchPolicy: 'network-only',
    onError: (error) => {
      console.error('Error fetching Kame purchase:', error)
      Message.errorMessage('Error de conexión al buscar la compra')
    }
  })

  const [createErpInPurchase, { loading: creatingOrder }] = useCreateErpInPurchaseMutation({
    onCompleted: (data) => {
      if (data.createErpInPurchase.status === 'OK') {
        onSuccess()
        onClose()
        setPurchaseId('')
        setSearchExecuted(false)
      }
    },
    onError: (error) => {
      console.error('Error creating ERP in purchase:', error)
    }
  })

  const handleSearch = () => {
    if (purchaseId.trim()) {
      setSearchExecuted(true)
      refetchKamePurchase()
    }
  }

  const handleCreateOrder = () => {
    if (purchaseId.trim()) {
      createErpInPurchase({
        variables: { input: { idPurchase: purchaseId } }
      })
    }
  }

  const handleClose = () => {
    setPurchaseId('')
    setSearchExecuted(false)
    onClose()
  }

  const kamePurchase = kamePurchaseData?.getKamePurchase?.data

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="5xl" scrollBehavior="inside">
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold">Crear Orden de Compra ERP desde Kame</h3>
        </ModalHeader>

        <ModalBody>
          <div className="space-y-4">
            {/* Input para ID de compra */}
            <div className="flex gap-2">
              <Input
                label="Folio Kame ID"
                placeholder="Ingrese el Folio(generalmente es numerico)"
                value={purchaseId}
                onChange={(e) => setPurchaseId(e.target.value)}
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
                isLoading={loadingKamePurchase}
                isDisabled={!purchaseId.trim()}
              >
                Buscar
              </Button>
            </div>

            {/* Mostrar datos de la compra si se encontró */}
            {searchExecuted && !loadingKamePurchase && kamePurchaseData?.getKamePurchase?.status === StatusEnum.OK && kamePurchase && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Compra encontrada:</h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p><strong>ID Orden Compra:</strong> {kamePurchase.IdOrdenCompra}</p>
                      <p><strong>Documento:</strong> {kamePurchase.Documento}</p>
                      <p><strong>Tipo Documento:</strong> {kamePurchase.TipoDocumento}</p>
                      <p><strong>Folio:</strong> {kamePurchase.Folio}</p>
                      <p><strong>RUT:</strong> {kamePurchase.Rut}</p>
                      <p><strong>Sucursal:</strong> {kamePurchase.Sucursal || 'N/A'}</p>
                    </div>

                    <div>
                      <p><strong>Razón Social:</strong> {kamePurchase.RznSocial}</p>
                      <p><strong>Fecha:</strong> {kamePurchase.Fecha ? convertDateToUserTimezone(new Date(kamePurchase.Fecha)) : 'N/A'}</p>
                      <p><strong>Total:</strong> ${kamePurchase.Total?.toLocaleString()}</p>
                      <p><strong>Vendedor:</strong> {kamePurchase.Vendedor || 'N/A'}</p>
                      <p><strong>Bodega:</strong> {kamePurchase.Bodega || 'N/A'}</p>
                      <p><strong>Forma Pago:</strong> {kamePurchase.FormaPago || 'N/A'}</p>
                    </div>
                  </div>

                  {/* Información adicional */}
                  {(kamePurchase.Giro || kamePurchase.Direccion || kamePurchase.Ciudad || kamePurchase.Comuna || kamePurchase.Telefono || kamePurchase.Email) && (
                    <div className="mt-4">
                      <h5 className="font-semibold mb-2">Información Adicional:</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        {kamePurchase.Giro && <p><strong>Giro:</strong> {kamePurchase.Giro}</p>}
                        {kamePurchase.Direccion && <p><strong>Dirección:</strong> {kamePurchase.Direccion}</p>}
                        {kamePurchase.Ciudad && <p><strong>Ciudad:</strong> {kamePurchase.Ciudad}</p>}
                        {kamePurchase.Comuna && <p><strong>Comuna:</strong> {kamePurchase.Comuna}</p>}
                        {kamePurchase.Telefono && <p><strong>Teléfono:</strong> {kamePurchase.Telefono}</p>}
                        {kamePurchase.Email && <p><strong>Email:</strong> {kamePurchase.Email}</p>}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mostrar error si no se encontró la compra o hay un error en la respuesta */}
            {searchExecuted && !loadingKamePurchase && (
              (kamePurchaseData?.getKamePurchase?.status === StatusEnum.ERROR || !kamePurchase)
            ) && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-800">
                  {kamePurchaseData?.getKamePurchase?.message || `No se encontró una compra con el ID: ${purchaseId}`}
                </p>
              </div>
            )}

            {/* Loading spinner */}
            {loadingKamePurchase && (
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
          {kamePurchaseData?.getKamePurchase?.status === StatusEnum.OK && kamePurchase && (
            <Button
              color="success"
              onPress={handleCreateOrder}
              isLoading={creatingOrder}
            >
              Crear Orden de Compra ERP
            </Button>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default CreateKamePurchaseModal
