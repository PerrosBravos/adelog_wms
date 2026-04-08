import React, { ButtonHTMLAttributes } from 'react'

interface CustomButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean
    variant?: 'primary' | 'secondary' | 'outline'
    fullWidth?: boolean
}

export const CustomButton: React.FC<CustomButtonProps> = ({
    children,
    isLoading = false,
    variant = 'primary',
    fullWidth = false,
    className = '',
    disabled,
    ...props
}) => {
    const baseClass = 'custom-button'
    const variantClass = `${baseClass}--${variant}`
    const widthClass = fullWidth ? `${baseClass}--full` : ''
    const loadingClass = isLoading ? `${baseClass}--loading` : ''

    return (
        <button
            className={`${baseClass} ${variantClass} ${widthClass} ${loadingClass} ${className}`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && (
                <span className="custom-button__spinner">
                    <svg className="custom-button__spinner-icon" viewBox="0 0 24 24">
                        <circle
                            className="custom-button__spinner-circle"
                            cx="12"
                            cy="12"
                            r="10"
                            fill="none"
                            strokeWidth="3"
                        />
                    </svg>
                </span>
            )}
            <span className={isLoading ? 'custom-button__text--hidden' : ''}>{children}</span>
        </button>
    )
}
