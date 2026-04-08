import Papa from 'papaparse'
import * as XLSX from 'xlsx'

export interface ParsedFileData {
  kameIds: string[]
  fileName: string
  totalRows: number
}

export interface ValidationResult {
  isValid: boolean
  error?: string
  kameIdColumnIndex?: number
}

/**
 * Validates if the file has the required "kame id" column (case-insensitive)
 */
export function validateKameIdColumn(headers: string[]): ValidationResult {
  console.log("🚀 ~ validateKameIdColumn ~ headers:", headers)
  const kameIdColumnIndex = headers.findIndex(header => 
    header.toLowerCase().trim() === 'kameid'
  )
  
  if (kameIdColumnIndex === -1) {
    return {
      isValid: false,
      error: 'No se encontró la columna "kameid". Asegúrese de que el archivo tenga una columna con ese nombre.'
    }
  }
  
  return {
    isValid: true,
    kameIdColumnIndex
  }
}

/**
 * Parses a CSV file and extracts Kame IDs
 */
export function parseCSVFile(file: File): Promise<ParsedFileData> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const headers = results.meta.fields || []
          const validation = validateKameIdColumn(headers)
          
          if (!validation.isValid) {
            reject(new Error(validation.error))
            return
          }
          
          const kameIds = results.data
            .map((row: any) => row[headers[validation.kameIdColumnIndex!]])
            .filter((id: any) => id && id.toString().trim() !== '')
            .map((id: any) => id.toString().trim())
          
          resolve({
            kameIds,
            fileName: file.name,
            totalRows: kameIds.length
          })
        } catch (error) {
          reject(new Error('Error al procesar el archivo CSV'))
        }
      },
      error: (error) => {
        reject(new Error('Error al leer el archivo CSV'))
      }
    })
  })
}

/**
 * Parses an XLSX file and extracts Kame IDs
 */
export function parseXLSXFile(file: File): Promise<ParsedFileData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer)
        const workbook = XLSX.read(data, { type: 'array' })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })
        
        if (jsonData.length === 0) {
          reject(new Error('El archivo Excel está vacío'))
          return
        }
        
        const headers = jsonData[0] as string[]
        const validation = validateKameIdColumn(headers)
        
        if (!validation.isValid) {
          reject(new Error(validation.error))
          return
        }
        
        const kameIds = (jsonData as any[][])
          .slice(1) // Skip header row
          .map((row: any[]) => row[validation.kameIdColumnIndex!])
          .filter((id: any) => id && id.toString().trim() !== '')
          .map((id: any) => id.toString().trim())
        
        resolve({
          kameIds,
          fileName: file.name,
          totalRows: kameIds.length
        })
      } catch (error) {
        reject(new Error('Error al procesar el archivo Excel'))
      }
    }
    
    reader.onerror = () => {
      reject(new Error('Error al leer el archivo Excel'))
    }
    
    reader.readAsArrayBuffer(file)
  })
}

/**
 * Parses either CSV or XLSX file based on file extension
 */
export function parseFile(file: File): Promise<ParsedFileData> {
  const extension = file.name.toLowerCase().split('.').pop()
  
  if (extension === 'csv') {
    return parseCSVFile(file)
  } else if (extension === 'xlsx' || extension === 'xls') {
    return parseXLSXFile(file)
  } else {
    return Promise.reject(new Error('Formato de archivo no soportado. Use CSV o XLSX.'))
  }
}

/**
 * Generates and downloads a template CSV file
 */
export function downloadTemplateCSV(): void {
  const templateData = [
    ['kameid'],
    ['12345'],
    ['67890'],
    ['11111']
  ]
  
  const csvContent = templateData.map(row => row.join(',')).join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', 'plantilla_kame.csv')
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

/**
 * Exports results to CSV file
 */
export function exportResultsToCSV(results: Array<{kameId: string, status: string, message?: string}>): void {
  const headers = ['Kame ID', 'Estado', 'Mensaje']
  const csvData = [
    headers,
    ...results.map(result => [
      result.kameId,
      result.status,
      result.message || ''
    ])
  ]
  
  const csvContent = csvData.map(row => 
    row.map(field => `"${field.toString().replace(/"/g, '""')}"`).join(',')
  ).join('\n')
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `resultados_carga_masiva_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}
