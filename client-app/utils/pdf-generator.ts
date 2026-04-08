import jsPDF from 'jspdf'
import JsBarcode from 'jsbarcode'

// Función para generar un PDF con códigos de barras EAN-13
export function generateBarcodePDF (barcodes: string[], filename: string = 'codigos-barras.pdf'): void {
  const pdf = new jsPDF()
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 10
  const barcodeWidth = 60
  const barcodeHeight = 30
  const textHeight = 10
  const spacing = 5

  let currentY = margin
  let currentX = margin

  barcodes.forEach((barcode, index) => {
    // Crear un canvas único para cada código de barras
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = barcodeWidth * 4 // Escalar para mejor calidad
    canvas.height = barcodeHeight * 4

    // Generar el código de barras en el canvas con números visibles
    JsBarcode(canvas, barcode, {
      format: 'EAN13',
      width: 2,
      height: 60,
      displayValue: true, // Mostrar los números debajo del código
      fontSize: 12,
      margin: 5,
      background: '#ffffff',
      lineColor: '#000000',
      textAlign: 'center' // Centrar los números
    })

    // Convertir el canvas a imagen
    const imgData = canvas.toDataURL('image/png')

    // Verificar si necesitamos una nueva página
    if (currentY + barcodeHeight + textHeight + spacing > pageHeight - margin) {
      pdf.addPage()
      currentY = margin
      currentX = margin
    }

    // Verificar si necesitamos una nueva fila
    if (currentX + barcodeWidth > pageWidth - margin) {
      currentX = margin
      currentY += barcodeHeight + textHeight + spacing

      // Verificar si necesitamos una nueva página después de cambiar de fila
      if (currentY + barcodeHeight + textHeight + spacing > pageHeight - margin) {
        pdf.addPage()
        currentY = margin
      }
    }

    // Agregar el código de barras al PDF
    pdf.addImage(imgData, 'PNG', currentX, currentY, barcodeWidth, barcodeHeight)

    // Agregar el número del código de barras
    pdf.setFontSize(8)
    pdf.text(`#${index + 1}: ${barcode}`, currentX, currentY + barcodeHeight + 5)

    currentX += barcodeWidth + spacing
  })

  // Descargar el PDF
  pdf.save(filename)
}

// Función para generar un PDF con códigos de barras organizados en una cuadrícula
export function generateBarcodeGridPDF (barcodes: string[], filename: string = 'codigos-barras-cuadricula.pdf'): void {
  const pdf = new jsPDF()
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 15
  const barcodeWidth = 50
  const barcodeHeight = 25
  const textHeight = 8
  const spacing = 10

  let currentY = margin
  let currentX = margin

  barcodes.forEach((barcode, index) => {
    // Crear un canvas único para cada código de barras
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = barcodeWidth * 4
    canvas.height = barcodeHeight * 4

    // Generar el código de barras con números visibles
    JsBarcode(canvas, barcode, {
      format: 'EAN13',
      width: 1.5,
      height: 40,
      displayValue: true, // Mostrar los números debajo del código
      fontSize: 10,
      margin: 2,
      background: '#ffffff',
      lineColor: '#000000',
      textAlign: 'center' // Centrar los números
    })

    const imgData = canvas.toDataURL('image/png')

    // Verificar si necesitamos una nueva página
    if (currentY + barcodeHeight + textHeight + spacing > pageHeight - margin) {
      pdf.addPage()
      currentY = margin
      currentX = margin
    }

    // Verificar si necesitamos una nueva fila
    if (currentX + barcodeWidth > pageWidth - margin) {
      currentX = margin
      currentY += barcodeHeight + textHeight + spacing

      if (currentY + barcodeHeight + textHeight + spacing > pageHeight - margin) {
        pdf.addPage()
        currentY = margin
      }
    }

    // Agregar el código de barras
    pdf.addImage(imgData, 'PNG', currentX, currentY, barcodeWidth, barcodeHeight)

    // Agregar el número y código
    pdf.setFontSize(7)
    pdf.text(`#${index + 1}`, currentX, currentY + barcodeHeight + 3)
    pdf.text(barcode, currentX, currentY + barcodeHeight + 8)

    currentX += barcodeWidth + spacing
  })

  pdf.save(filename)
}
