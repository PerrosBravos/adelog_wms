// Función para generar códigos de barras EAN-13 únicos
export function generateEAN13 (): string {
  // Generar un número aleatorio de 11 dígitos
  let code = ''

  // Generar los primeros 11 dígitos de forma aleatoria
  for (let i = 0; i < 11; i++) {
    code += Math.floor(Math.random() * 10).toString()
  }

  // Calcular el dígito de control (checksum) para EAN-13
  const checksum = calculateEAN13Checksum(code)

  return code + checksum
}

// Función para calcular el dígito de control EAN-13
function calculateEAN13Checksum (code: string): string {
  let sum = 0

  for (let i = 0; i < 11; i++) {
    const digit = parseInt(code[i])
    // Los dígitos en posiciones pares (0-indexed) se multiplican por 3
    if (i % 2 === 0) {
      sum += digit
    } else {
      sum += digit * 3
    }
  }

  const remainder = sum % 10
  const checksum = remainder === 0 ? 0 : 10 - remainder

  return checksum.toString()
}

// Función para generar múltiples códigos EAN-13 únicos
export function generateMultipleEAN13 (count: number): string[] {
  const codes: string[] = []
  const usedCodes = new Set<string>()

  while (codes.length < count) {
    const code = generateEAN13()

    // Verificar que el código no se haya generado antes
    if (!usedCodes.has(code)) {
      codes.push(code)
      usedCodes.add(code)
    }
  }

  return codes
}

// Función asíncrona para generar códigos sin bloquear la UI
export async function generateMultipleEAN13Async (count: number): Promise<string[]> {
  return new Promise((resolve) => {
    // Usar setTimeout para permitir que la UI se actualice
    setTimeout(() => {
      const codes = generateMultipleEAN13(count)
      resolve(codes)
    }, 0)
  })
}

// Función para generar un código EAN-13 con prefijo específico (opcional)
export function generateEAN13WithPrefix (prefix: string): string {
  // Asegurar que el prefijo no exceda 11 dígitos
  let code = prefix.substring(0, 11)

  // Rellenar con dígitos aleatorios si no alcanza 11 dígitos
  while (code.length < 11) {
    code += Math.floor(Math.random() * 10).toString()
  }

  // Calcular el dígito de control
  const checksum = calculateEAN13Checksum(code)

  return code + checksum
}
