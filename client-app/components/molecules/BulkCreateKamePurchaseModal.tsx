import React, { useState, useRef } from 'react'
import { 
  Modal, 
  ModalContent, 
  ModalHeader, 
  ModalBody, 
  ModalFooter, 
  Button, 
  Table, 
  TableHeader, 
  TableColumn, 
  TableBody, 
  TableRow, 
  TableCell,
  Progress,
  Chip,
  Spinner
} from '@heroui/react'
import { useGetKamePurchaseQuery, useCreateErpInPurchaseMutation, StatusEnum } from '@/graphql/graphql-types'
import { parseFile, downloadTemplateCSV, exportResultsToCSV, ParsedFileData } from '@/utils/file-parser'
import Message from '@/lib/message'

interface BulkCreateKamePurchaseModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

interface ProcessingResult {
  kameId: string
  status: 'Creado' | 'No encontrado' | 'Ya está creado' | 'Error'
  message?: string
}

const BulkCreateKamePurchaseModal: React.FC<BulkCreateKamePurchaseModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [file, setFile] = useState<File | null>(null)
  const [parsedData, setParsedData] = useState<ParsedFileData | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [results, setResults] = useState<ProcessingResult[]>([])
  const [isCompleted, setIsCompleted] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // GraphQL hooks
  const { refetch: getKamePurchase } = useGetKamePurchaseQuery({
    skip: true,
    fetchPolicy: 'network-only'
  })

  const [createErpInPurchase] = useCreateErpInPurchaseMutation({
    fetchPolicy: 'network-only'
  })

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (!selectedFile) return

    try {
      const data = await parseFile(selectedFile)
      setFile(selectedFile)
      setParsedData(data)
      setResults([])
      setIsCompleted(false)
      setCurrentIndex(0)
    } catch (error) {
      Message.errorMessage(error instanceof Error ? error.message : 'Error al procesar el archivo')
    }
  }

  const handleDownloadTemplate = () => {
    downloadTemplateCSV()
  }

  const processKameId = async (kameId: string): Promise<ProcessingResult> => {
    try {
      // First, check if the purchase exists in Kame
      const kameResult = await getKamePurchase({
        input: { idPurchase: kameId }
      })

      if (kameResult.data?.getKamePurchase?.status === StatusEnum.ERROR) {
        if (kameResult.data.getKamePurchase.message.includes('ya existe')) {
          return {
            kameId,
            status: 'Ya está creado',
            message: kameResult.data.getKamePurchase.message
          }
        } 
        return {
          kameId,
          status: 'No encontrado',
          message: kameResult.data.getKamePurchase.message
        }
      }

      if (kameResult.data?.getKamePurchase?.status === StatusEnum.OK) {
        // Try to create the ERP In Purchase
        const createResult = await createErpInPurchase({
          variables: { input: { idPurchase: kameId } }
        })

        if (createResult.data?.createErpInPurchase?.status === StatusEnum.OK) {
          return {
            kameId,
            status: 'Creado',
            message: 'compra creada exitosamente desde kame'
          }
        } else {
          const errorMessage = createResult.data?.createErpInPurchase?.message
          if (errorMessage?.includes('ya existe')) {
            return {
              kameId,
              status: 'Ya está creado',
              message: errorMessage
            }
          } else {
            return {
              kameId,
              status: 'Error',
              message: errorMessage || 'Error desconocido'
            }
          }
        }
      }

      return {
        kameId,
        status: 'Error',
        message: 'Error desconocido'
      }
    } catch (error) {
      return {
        kameId,
        status: 'Error',
        message: 'Error de conexión'
      }
    }
  }

  const handleStartProcessing = async () => {
    if (!parsedData) return

    setIsProcessing(true)
    setCurrentIndex(0)
    setResults([])
    setIsCompleted(false)

    const newResults: ProcessingResult[] = []

    for (let i = 0; i < parsedData.kameIds.length; i++) {
      setCurrentIndex(i + 1)
      const result = await processKameId(parsedData.kameIds[i])
      newResults.push(result)
      setResults([...newResults])
    }

    setIsProcessing(false)
    setIsCompleted(true)
  }

  const handleExportResults = () => {
    if (results.length > 0) {
      exportResultsToCSV(results)
    }
  }

  const handleClose = () => {
    setFile(null)
    setParsedData(null)
    setResults([])
    setIsProcessing(false)
    setIsCompleted(false)
    setCurrentIndex(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    onClose()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Creado':
        return 'success'
      case 'No encontrado':
        return 'warning'
      case 'Ya está creado':
        return 'default'
      case 'Error':
        return 'danger'
      default:
        return 'default'
    }
  }

  const progressPercentage = parsedData ? (currentIndex / parsedData.kameIds.length) * 100 : 0

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="5xl" scrollBehavior="inside">
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold">Carga Masiva de Órdenes de Compra</h3>
          <p className="text-sm text-gray-600">
            Suba un archivo CSV o XLSX con los IDs de Kame para crear órdenes de compra en lote
          </p>
        </ModalHeader>

        <ModalBody>
          <div className="space-y-6">
            {/* File Upload Section */}
            {!parsedData && (
              <div className="space-y-4">
                <div className="flex gap-4 items-center">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button
                    color="primary"
                    variant="bordered"
                    onPress={() => fileInputRef.current?.click()}
                  >
                    Seleccionar Archivo
                  </Button>
                  <Button
                    color="secondary"
                    variant="light"
                    onPress={handleDownloadTemplate}
                  >
                    Descargar Plantilla
                  </Button>
                </div>
                
                <div className="text-sm text-gray-600">
                  <p><strong>Formatos soportados:</strong> CSV, XLSX</p>
                  <p><strong>Columna requerida:</strong> "kameid"</p>
                </div>
              </div>
            )}

            {/* File Info Section */}
            {parsedData && !isProcessing && !isCompleted && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Archivo cargado:</h4>
                <p><strong>Nombre:</strong> {parsedData.fileName}</p>
                <p><strong>Total de IDs:</strong> {parsedData.totalRows}</p>
                <p><strong>IDs encontrados:</strong> {parsedData.kameIds.join(', ')}</p>
              </div>
            )}

            {/* Processing Section */}
            {isProcessing && (
              <div className="space-y-4">
                <div className="text-center">
                  <Spinner size="lg" />
                  <p className="mt-2 font-medium">Procesando órdenes de compra...</p>
                  <p className="text-sm text-gray-600">
                    {currentIndex} de {parsedData?.kameIds.length} completados
                  </p>
                </div>
                <Progress 
                  value={progressPercentage} 
                  className="w-full"
                  color="primary"
                />
              </div>
            )}

            {/* Results Section */}
            {isCompleted && results.length > 0 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-green-800">Procesamiento Completado</h4>
                  <Button
                    color="primary"
                    variant="light"
                    size="sm"
                    onPress={handleExportResults}
                  >
                    Exportar Resultados
                  </Button>
                </div>
                
                <div className="overflow-x-auto">
                  <Table aria-label="Results table">
                    <TableHeader>
                      <TableColumn>Kame ID</TableColumn>
                      <TableColumn>Estado</TableColumn>
                      <TableColumn>Mensaje</TableColumn>
                    </TableHeader>
                    <TableBody>
                      {results.map((result, index) => (
                        <TableRow key={index}>
                          <TableCell>
                            <span className="font-mono text-sm">{result.kameId}</span>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              color={getStatusColor(result.status) as any}
                              size="sm"
                              variant="flat"
                            >
                              {result.status}
                            </Chip>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{result.message || '-'}</span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">
                      {results.filter(r => r.status === 'Creado').length}
                    </p>
                    <p className="text-sm text-green-800">Creados</p>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <p className="text-2xl font-bold text-yellow-600">
                      {results.filter(r => r.status === 'No encontrado').length}
                    </p>
                    <p className="text-sm text-yellow-800">No encontrados</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-600">
                      {results.filter(r => r.status === 'Ya está creado').length}
                    </p>
                    <p className="text-sm text-gray-800">Ya existían</p>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <p className="text-2xl font-bold text-red-600">
                      {results.filter(r => r.status === 'Error').length}
                    </p>
                    <p className="text-sm text-red-800">Errores</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ModalBody>

        <ModalFooter>
          <Button color="danger" variant="light" onPress={handleClose}>
            {isCompleted ? 'Cerrar' : 'Cancelar'}
          </Button>
          {parsedData && !isProcessing && !isCompleted && (
            <Button
              color="success"
              onPress={handleStartProcessing}
            >
              Procesar {parsedData.totalRows} IDs
            </Button>
          )}
          {isCompleted && (
            <Button
              color="primary"
              onPress={() => {
                onSuccess()
                handleClose()
              }}
            >
              Finalizar
            </Button>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default BulkCreateKamePurchaseModal
