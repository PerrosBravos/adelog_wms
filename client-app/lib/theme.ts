/**
 * Theme Configuration
 * Centralized design system configuration for the application
 */

export const APP_CONFIG = {
    name: 'Zona Portátil',
    shortName: 'ZP',
    description: 'Sistema de Gestión de Inventario'
} as const

/**
 * Color mappings for semantic usage
 * Maps Tailwind color names to semantic purposes
 */
export const COLORS = {
    // Brand
    brandPrimary: 'brand-500',
    brandLight: 'brand-100',
    brandDark: 'brand-800',

    // UI States
    success: 'success',
    warning: 'warning',
    error: 'error',

    // Backgrounds
    bgPrimary: 'white',
    bgSecondary: 'neutral-50',
    bgTertiary: 'neutral-100',

    // Text
    textPrimary: 'neutral-900',
    textSecondary: 'neutral-600',
    textTertiary: 'neutral-400',

    // Borders
    borderLight: 'neutral-200',
    borderMedium: 'neutral-300',
    borderDark: 'neutral-400'
} as const

/**
 * Spacing scale (matches CSS custom properties)
 */
export const SPACING = {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem'
} as const

/**
 * Z-index scale for layering
 */
export const Z_INDEX = {
    base: 0,
    dropdown: 10,
    sticky: 20,
    fixed: 30,
    modalBackdrop: 40,
    modal: 50,
    popover: 60,
    tooltip: 70
} as const

/**
 * Breakpoints (matches Tailwind defaults)
 */
export const BREAKPOINTS = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
} as const

/**
 * Helper function to get Tailwind color class
 */
export const getColorClass = (
    colorKey: keyof typeof COLORS,
    type: 'bg' | 'text' | 'border' = 'bg'
): string => {
    const colorValue = COLORS[colorKey]
    return `${type}-${colorValue}`
}
