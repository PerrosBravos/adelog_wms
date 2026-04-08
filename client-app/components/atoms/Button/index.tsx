import React, { ButtonHTMLAttributes, ReactNode } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success'
    size?: 'sm' | 'md' | 'lg'
    fullWidth?: boolean
    isLoading?: boolean
    icon?: ReactNode
    iconPosition?: 'left' | 'right'
}

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    isLoading = false,
    disabled,
    icon,
    iconPosition = 'left',
    className = '',
    ...props
}) => {
    const getButtonClasses = () => {
        const classes = ['btn']

        // Variant
        classes.push(`btn--${variant}`)

        // Size
        classes.push(`btn--${size}`)

        // Full width
        if (fullWidth) classes.push('btn--full')

        // Loading
        if (isLoading) classes.push('btn--loading')

        // Custom classes
        if (className) classes.push(className)

        return classes.join(' ')
    }

    return (
        <button
            className={getButtonClasses()}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && (
                <span className="btn__spinner">
                    <svg className="btn__spinner-icon" viewBox="0 0 24 24">
                        <circle
                            className="btn__spinner-circle"
                            cx="12"
                            cy="12"
                            r="10"
                            fill="none"
                            strokeWidth="3"
                        />
                    </svg>
                </span>
            )}

            {!isLoading && icon && iconPosition === 'left' && (
                <span className="btn__icon btn__icon--left">{icon}</span>
            )}

            <span className={isLoading ? 'btn__text--hidden' : ''}>{children}</span>

            {!isLoading && icon && iconPosition === 'right' && (
                <span className="btn__icon btn__icon--right">{icon}</span>
            )}
        </button>
    )
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success'
    size?: 'sm' | 'md' | 'lg'
    icon: ReactNode
    ariaLabel: string
}

export const IconButton: React.FC<IconButtonProps> = ({
    variant = 'outline',
    size = 'md',
    icon,
    ariaLabel,
    className = '',
    ...props
}) => {
    const classes = ['btn', 'btn--icon', `btn--${variant}`, `btn--${size}`, className].join(' ')

    return (
        <button className={classes} aria-label={ariaLabel} {...props}>
            {icon}
        </button>
    )
}

interface ButtonGroupProps {
    children: ReactNode
    className?: string
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({ children, className = '' }) => {
    return <div className={`btn-group ${className}`}>{children}</div>
}
