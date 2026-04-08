import React, { useState, ChangeEvent } from 'react'
import Papa from 'papaparse'
import { Button } from '@/components/atoms/Button'

export type ProcessedDataUploadedProducts = {
  sku: string;
  titulo: string;
  descripcion: string;
  ['sku kame']: string;
  categoria: string;
  ['tipo producto']: string;
  ['codigo de barras obligatorio']: string;
  ['lote altura']: number;
  ['lote longitud']: number;
  ['lote ancho']: number;
  ['lote peso']: number;
  altura: number;
  longitud: number;
  ancho: number;
  peso: number;
};

type CsvUploaderProps = {
  onDataProcessed: (data: ProcessedDataUploadedProducts[]) => void;
  isLoadingUpload: boolean;
};

const CsvProductUploader: React.FC<CsvUploaderProps> = ({ onDataProcessed, isLoadingUpload }) => {
  const [file, setFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [processedData, setProcessedData] = useState<ProcessedDataUploadedProducts[]>([])
  const validateRow = (row: Partial<ProcessedDataUploadedProducts>, index: number): string[] => {
    const rowErrors: string[] = []
    if (!row.sku || row.sku.trim() === '') {
      rowErrors.push(`Fila ${index + 1}: SKU es requerido`)
    }
    if (!row.titulo || row.titulo.trim() === '') {
      rowErrors.push(`Fila ${index + 1}: Título es requerido`)
    }
    if (
      !row['tipo producto'] ||
      row['tipo producto'].trim() === '' ||
      (row['tipo producto'].trim() !== 'lote' && row['tipo producto'].trim() !== 'unitario')
    ) {
      rowErrors.push(`Fila ${index + 1}: Tipo de producto es requerido y debe ser un valor válido (lote o unitario)`)
    }
    if (
      !row['codigo de barras obligatorio'] ||
      row['codigo de barras obligatorio'].trim() === '' ||
      (row['codigo de barras obligatorio'].trim() !== 'si' &&
        row['codigo de barras obligatorio'].trim() !== 'no')
    ) {
      rowErrors.push(`Fila ${index + 1}: Código de barras obligatorio es requerido y debe ser un valor válido (si o no)`)
    }
    return rowErrors
  }

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    const selectedFile = files[0]
    setFile(selectedFile)
    setIsLoading(true)
    setErrors([])
    setProcessedData([])
    Papa.parse<Record<string, unknown>>(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (results: Papa.ParseResult<Record<string, unknown>>) => {
        const processedData: ProcessedDataUploadedProducts[] = []
        const validationErrors: string[] = []

        results.data.forEach((row: Record<string, unknown>, index: number) => {
          const normalizedRow: Partial<ProcessedDataUploadedProducts> = {}

          Object.keys(row).forEach(key => {
            const lowerKey = key.toLowerCase()
            const value = String(row[key]) // Ensure we have a string

            if (lowerKey === 'sku') {
              normalizedRow.sku = value
            } else if (lowerKey === 'titulo' || lowerKey === 'título') {
              normalizedRow.titulo = value
            } else if (lowerKey === 'descripcion' || lowerKey === 'descripción') {
              normalizedRow.descripcion = value
            } else if (lowerKey === 'tipo producto') {
              normalizedRow['tipo producto'] = value
            } else if (lowerKey === 'codigo de barras obligatorio') {
              normalizedRow['codigo de barras obligatorio'] = value
            } else if (lowerKey === 'lote altura') {
              normalizedRow['lote altura'] = Number(value.trim())
            } else if (lowerKey === 'lote longitud') {
              normalizedRow['lote longitud'] = Number(value.trim())
            } else if (lowerKey === 'lote ancho') {
              normalizedRow['lote ancho'] = Number(value.trim())
            } else if (lowerKey === 'lote peso') {
              normalizedRow['lote peso'] = Number(value.trim())
            } else if (lowerKey === 'altura') {
              normalizedRow.altura = Number(value.trim())
            } else if (lowerKey === 'longitud') {
              normalizedRow.longitud = Number(value.trim())
            } else if (lowerKey === 'ancho') {
              normalizedRow.ancho = Number(value.trim())
            } else if (lowerKey === 'peso') {
              normalizedRow.peso = Number(value.trim())
            } else if (lowerKey === 'sku kame') {
              normalizedRow['sku kame'] = value
            } else if (lowerKey === 'categoria' || lowerKey === 'categoría') {
              normalizedRow.categoria = value
            }
          })

          const rowErrors = validateRow(normalizedRow, index)
          if (rowErrors.length > 0) {
            validationErrors.push(...rowErrors)
          } else {
            processedData.push({
              sku: normalizedRow.sku!.trim(),
              'sku kame': normalizedRow['sku kame']?.trim() || '',
              titulo: normalizedRow.titulo!.trim(),
              descripcion: normalizedRow.descripcion?.trim() || '',
              categoria: normalizedRow.categoria?.trim() || '',
              'tipo producto': normalizedRow['tipo producto']?.trim() || '',
              'codigo de barras obligatorio': normalizedRow['codigo de barras obligatorio']?.trim() || '',
              'lote altura': typeof normalizedRow['lote altura'] === 'number' ? normalizedRow['lote altura'] : 0,
              'lote longitud': typeof normalizedRow['lote longitud'] === 'number' ? normalizedRow['lote longitud'] : 0,
              'lote ancho': typeof normalizedRow['lote ancho'] === 'number' ? normalizedRow['lote ancho'] : 0,
              'lote peso': typeof normalizedRow['lote peso'] === 'number' ? normalizedRow['lote peso'] : 0,
              altura: typeof normalizedRow.altura === 'number' ? normalizedRow.altura : 0,
              longitud: typeof normalizedRow.longitud === 'number' ? normalizedRow.longitud : 0,
              ancho: typeof normalizedRow.ancho === 'number' ? normalizedRow.ancho : 0,
              peso: typeof normalizedRow.peso === 'number' ? normalizedRow.peso : 0
            })
          }
        })

        setErrors(validationErrors)
        setIsLoading(false)

        if (validationErrors.length === 0 && processedData.length > 0) {
          setProcessedData(processedData)
        }
      },
      error: (error: Error, file: File) => {
        setErrors([`Error al procesar el archivo: ${error.message}`])
        setIsLoading(false)
      }
    })
  }
  const onSubmit = () => {
    if (processedData.length > 0) {
      onDataProcessed(processedData)
    }
  }
  const downloadTemplate = () => {
    // Ruta al archivo en la carpeta public
    const fileUrl = '/demo-product.csv'

    // Crear enlace temporal
    const link = document.createElement('a')
    link.href = fileUrl
    link.setAttribute('download', 'demo-product.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
  return (
    <div className="product-upload">
      <div className="product-upload__download-link">
        <p>
          Puedes descargar el csv demo <button onClick={downloadTemplate}>aquí</button>.
        </p>
      </div>

      <div className={`product-upload__dropzone ${isLoading ? 'product-upload__dropzone--loading' : ''} ${file ? 'product-upload__dropzone--active' : ''}`}>
        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          disabled={isLoading}
          className="product-upload__input"
          id="csv-upload-input"
        />

        <svg className="product-upload__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>

        {isLoading ? (
          <p className="product-upload__text">Procesando archivo...</p>
        ) : file ? (
          // File info is shown below, so here just "Change File" prompt or name
          <p className="product-upload__text"><span>{file.name}</span> seleccionado</p>
        ) : (
          <>
            <p className="product-upload__text"><span>Selecciona un archivo</span> o arrástralo aquí</p>
            <p className="product-upload__subtext">Soporta solo archivos .csv</p>
          </>
        )}
      </div>

      {file && !isLoading && errors.length === 0 && (
        <div className="product-upload__file-info">
          <svg className="product-upload__file-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="product-upload__file-details">
            <span className="product-upload__file-name">Archivo listo para procesar</span>
            <span className="product-upload__file-stats">{processedData.length} productos detectados</span>
          </div>
        </div>
      )}

      {errors.length > 0 && (
        <div className="product-upload__errors">
          <h4 className="product-upload__error-title">Errores encontrados:</h4>
          <ul className="product-upload__error-list">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="product-upload__actions">
        <Button
          variant="primary"
          onClick={onSubmit}
          isLoading={isLoading || isLoadingUpload}
          disabled={isLoading || errors.length > 0 || processedData.length === 0 || isLoadingUpload}
          className="w-full"
        >
          Procesar Datos
        </Button>
      </div>
    </div>
  )
}

export default CsvProductUploader
